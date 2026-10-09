CREATE TABLE public.coin_rewards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_key text NOT NULL,
  reward_key text NOT NULL,
  amount integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_key, reward_key)
);
CREATE TABLE public.coin_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_key text NOT NULL,
  item text NOT NULL,
  cost integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_key, item)
);
GRANT ALL ON public.coin_rewards TO service_role;
GRANT ALL ON public.coin_redemptions TO service_role;
ALTER TABLE public.coin_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coin_redemptions ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.coin_balance(p_user text)
RETURNS integer LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE((SELECT SUM(amount) FROM coin_rewards WHERE user_key = lower(p_user)),0)::int
       - COALESCE((SELECT SUM(cost) FROM coin_redemptions WHERE user_key = lower(p_user)),0)::int
$$;

CREATE OR REPLACE FUNCTION public.award_coins(p_user text, p_reward text)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE amt integer;
BEGIN
  IF p_user IS NULL OR length(p_user) < 3 OR length(p_reward) > 200 THEN RAISE EXCEPTION 'invalid'; END IF;
  amt := CASE
    WHEN p_reward LIKE 'test:%' THEN 10
    WHEN p_reward LIKE 'daily:%' THEN 5
    WHEN p_reward LIKE 'grammar:%' THEN 5
    ELSE 0 END;
  IF amt = 0 THEN RAISE EXCEPTION 'unknown reward'; END IF;
  INSERT INTO coin_rewards(user_key, reward_key, amount) VALUES (lower(p_user), p_reward, amt)
  ON CONFLICT (user_key, reward_key) DO NOTHING;
  RETURN public.coin_balance(p_user);
END $$;

CREATE OR REPLACE FUNCTION public.redeem_reward(p_user text, p_item text)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c integer;
BEGIN
  IF p_item <> 'telegram_premium' THEN RAISE EXCEPTION 'unknown item'; END IF;
  c := 1000;
  PERFORM pg_advisory_xact_lock(hashtext(lower(p_user)));
  IF EXISTS (SELECT 1 FROM coin_redemptions WHERE user_key = lower(p_user) AND item = p_item) THEN RAISE EXCEPTION 'already redeemed'; END IF;
  IF public.coin_balance(p_user) < c THEN RAISE EXCEPTION 'not enough coins'; END IF;
  INSERT INTO coin_redemptions(user_key, item, cost) VALUES (lower(p_user), p_item, c);
  RETURN public.coin_balance(p_user);
END $$;

CREATE OR REPLACE FUNCTION public.has_redeemed(p_user text, p_item text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM coin_redemptions WHERE user_key = lower(p_user) AND item = p_item)
$$;

GRANT EXECUTE ON FUNCTION public.coin_balance(text), public.award_coins(text,text), public.redeem_reward(text,text), public.has_redeemed(text,text) TO anon, authenticated;