# Project memory

## Product intent & audience

- IELTS preparation website with practice tests, materials, and per-user progress/score tracking.
- Currently in private "testing mode": access restricted to accounts created manually by the owner; public registration disabled entirely.
- Audience: invited/test users; a single Super Admin (the owner) controls the platform.

## Brand personality & voice

- Preserve the existing site's look and voice; changes must be layered on without redesign.
- Locked-mode messaging uses an exact notice string: "Website is currently in testing mode. Access is temporarily restricted." with a sign-in button.

## Visual design & UX direction

- Existing pages, design, materials, and functionality must remain unchanged; new UI (login page, admin panel, setup page) matches the existing aesthetic.
- Access gate wraps every route; unauthorized visitors see the testing-mode notice instead of app content.
- Admin Panel appears in the navbar only for admin-role users; supports create, edit username, reset password, activate/deactivate, promote/demote, delete. Self-demote/deactivate/delete is blocked to prevent lockout.
- One-time `/setup` route creates the Super Admin and permanently closes after first admin exists.
- User-facing note: progress is per-account and follows sign-in per device; pre-migration local progress stays on the original device.

## Decisions, constraints & rationale

- Auth: Supabase authentication with username + password (no email signup); credentials handled by Supabase, never exposed or stored in memory/code.
- All account management flows through a server-side edge function that re-verifies admin role on every request.
- RBAC: roles `user` and `admin`; initially only the owner is admin. Deactivated users are blocked at sign-in immediately.
- Database: dedicated accounts table via migration; generated types extended; RLS verified; default-wide grants tightened.
- Public registration removed; replaced prior browser-local login with real backend auth.
- Build/dev scripts: pre-dev and build run a sitemap pre-step (~14-entry sitemap). Originally called `bunx` (not available), crashing the server before start; fixed by running the generator via the project's local `tsx` dependency.
- Blank-page incident root cause: Vite env plumbing failed to deliver `.env` values to the browser, crashing the app on startup. Fix: a pre-start script generates an env module from `.env` into source; client reads injected env first, falls back to generated module, and logs a clear console message instead of crashing if both are missing. Import path depth for the env module (relative to `src/lib/adminApi.ts` and `src/integrations/supabase/`) was a recurring pitfall — resolved at the root.
- Framework default: DEFAULT_TO_DEV. Verification: typecheck, manual production build (run pre-steps manually), test suite (17 tests), pre-dev sitemap step.
- Sandbox can't launch the live dev server or render Preview; rely on build/typecheck success and ask the user to confirm the page loads, using console output for diagnostics if not.

## Open questions & assumptions

- Assumed the owner creates the Super Admin via `/setup` with their own credentials.
- Assumed existing users need admin-created accounts; local progress migration happens only on the same device.
- Unresolved: eventual public launch plan (when to lift testing-mode lock, whether registration stays closed), email-based recovery flows, whether more admins will be added, and user confirmation that Preview loads after the env fallback fix.