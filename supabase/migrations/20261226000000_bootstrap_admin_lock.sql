/*
# Atomic bootstrap lock for first Super Admin creation

1. Plain-English explanation
- Prevents a race condition where two simultaneous POST /bootstrap requests
  could both observe zero admins and create multiple Super Admin accounts.
- Uses a single-row state table (public.app_bootstrap_state) plus a
  transaction-scoped PostgreSQL advisory lock inside claim_bootstrap_admin().

2. New Tables
- `app_bootstrap_state`
  - `id` (boolean, primary key, CHECK (id)) - enforces a single row
  - `completed` (boolean, not null, default false) - permanently true once bootstrapped
  - `admin_user_id` (uuid, nullable, references auth.users ON DELETE SET NULL)
  - `completed_at` (timestamptz, nullable)

3. New Functions
- `claim_bootstrap_admin(p_user_id uuid, p_username text) returns boolean`
  - Serializes concurrent calls with pg_advisory_xact_lock + FOR UPDATE.
  - Succeeds at most once; inserts the admin into app_users and marks
    app_bootstrap_state.completed = true atomically.
  - Returns false if bootstrap was already completed or any admin already exists.

4. Security
- RLS enabled on app_bootstrap_state.
- All privileges revoked from anon and authenticated on both the table and
  the RPC function. Only service_role can access them.
*/

CREATE TABLE IF NOT EXISTS public.app_bootstrap_state (
  id boolean PRIMARY KEY DEFAULT true CHECK (id),
  completed boolean NOT NULL DEFAULT false,
  admin_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  completed_at timestamptz
);

ALTER TABLE public.app_bootstrap_state ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.app_bootstrap_state FROM anon;
REVOKE ALL ON public.app_bootstrap_state FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_bootstrap_state TO service_role;

INSERT INTO public.app_bootstrap_state (id, completed)
VALUES (true, false)
ON CONFLICT (id) DO NOTHING;

CREATE OR REPLACE FUNCTION public.claim_bootstrap_admin(
  p_user_id uuid,
  p_username text
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_completed boolean;
BEGIN
  -- Serialize all concurrent bootstrap attempts in this transaction.
  PERFORM pg_catalog.pg_advisory_xact_lock(73933418, 1);

  -- Lock the singleton state row (create it first if missing).
  INSERT INTO public.app_bootstrap_state (id, completed)
  VALUES (true, false)
  ON CONFLICT (id) DO NOTHING;

  SELECT completed INTO v_completed
  FROM public.app_bootstrap_state
  WHERE id = true
  FOR UPDATE;

  IF v_completed OR EXISTS (SELECT 1 FROM public.app_users WHERE role = 'admin') THEN
    IF NOT v_completed THEN
      UPDATE public.app_bootstrap_state
      SET completed = true, completed_at = pg_catalog.now()
      WHERE id = true;
    END IF;
    RETURN false;
  END IF;

  INSERT INTO public.app_users (id, username, role, is_active)
  VALUES (p_user_id, p_username, 'admin', true);

  UPDATE public.app_bootstrap_state
  SET completed = true,
      admin_user_id = p_user_id,
      completed_at = pg_catalog.now()
  WHERE id = true;

  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.claim_bootstrap_admin(uuid, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.claim_bootstrap_admin(uuid, text) FROM anon;
REVOKE ALL ON FUNCTION public.claim_bootstrap_admin(uuid, text) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.claim_bootstrap_admin(uuid, text) TO service_role;
