CREATE OR REPLACE FUNCTION public.award_coins(p_user text, p_reward text)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE amt integer;
BEGIN
  IF p_user IS NULL OR length(p_user) < 3 OR length(p_reward) > 200 THEN RAISE EXCEPTION 'invalid'; END IF;
  amt := CASE
    WHEN p_reward LIKE 'test:%' THEN 5
    WHEN p_reward LIKE 'daily:%' THEN 1
    WHEN p_reward LIKE 'grammar:%' THEN 1
    ELSE 0 END;
  IF amt = 0 THEN RAISE EXCEPTION 'unknown reward'; END IF;
  INSERT INTO coin_rewards(user_key, reward_key, amount) VALUES (lower(p_user), p_reward, amt)
  ON CONFLICT (user_key, reward_key) DO NOTHING;
  RETURN public.coin_balance(p_user);
END $$;