/*
# Tighten privileges on app_users

1. Plain-English explanation
- The default platform grants gave broad table privileges to the anon and
  authenticated roles. Row Level Security still blocked every disallowed
  action, but privileges should match what the app actually uses.

2. Modified tables
- `app_users`: revoked INSERT/UPDATE/DELETE from anon and authenticated.
  Only SELECT remains for authenticated (own row, via policy). The admin
  management function uses the service role, which keeps its grants.

3. Security changes
- REVOKE all privileges from anon on app_users (unauthenticated visitors get nothing).
- REVOKE INSERT/UPDATE/DELETE from authenticated (the client never writes profiles;
  profile changes happen server-side with the service role).
*/

REVOKE INSERT, UPDATE, DELETE ON public.app_users FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.app_users FROM authenticated;
REVOKE ALL ON public.app_users FROM anon;
