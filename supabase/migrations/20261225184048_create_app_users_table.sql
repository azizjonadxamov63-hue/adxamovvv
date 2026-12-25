/*
# Create app_users table for admin-managed accounts

1. Plain-English explanation
- The website is moving to invite-only access: a Super Admin manually creates
  every account (username + password). Public sign-up is removed.
- This table stores one profile row per account: display username, role
  (user or admin), and an active/inactive flag the admin controls.

2. New Tables
- `app_users`
  - `id` (uuid, primary key, references auth.users - one row per auth account)
  - `username` (text, unique, not null) - the login name shown in the UI
  - `role` (text, not null, default 'user') - either 'user' or 'admin'
  - `is_active` (boolean, not null, default true) - deactivated accounts cannot sign in
  - `created_by` (uuid, nullable, references auth.users) - the admin who created the account
  - `created_at` (timestamptz, default now)

3. Security
- RLS enabled on `app_users`.
- Grant SELECT to `authenticated` so signed-in users can read their own profile
  (enforced by the policy below). No anon access: unauthenticated visitors get nothing.
- Policy: authenticated users can read ONLY their own profile row.
- Grant SELECT/INSERT/UPDATE/DELETE to `service_role` for the admin management
  edge function, which verifies admin rights server-side before any mutation.

4. Important notes
- Account creation/deletion happens through the admin edge function using the
  service role; the client never writes to this table directly.
- The first Super Admin account is created through a one-time bootstrap action
  that only works while zero admins exist.
*/

CREATE TABLE IF NOT EXISTS public.app_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  is_active boolean NOT NULL DEFAULT true,
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.app_users ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.app_users TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_users TO service_role;

DROP POLICY IF EXISTS "users_read_own_profile" ON public.app_users;
CREATE POLICY "users_read_own_profile"
ON public.app_users FOR SELECT
TO authenticated
USING (auth.uid() = id);
