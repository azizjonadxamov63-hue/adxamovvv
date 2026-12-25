# Project memory

## Product intent & audience

- IELTS preparation website with practice tests, materials, and per-user progress/score tracking.
- Currently in private "testing mode": access restricted to accounts created manually by the owner; public registration disabled entirely.
- Audience: invited/test users; a single Super Admin (the owner) controls the platform.

## Brand personality & voice

- Preserve the existing site's look and voice; auth changes were layered on without redesign.
- Locked-mode messaging uses an exact notice string: "Website is currently in testing mode. Access is temporarily restricted." with a sign-in button.

## Visual design & UX direction

- Existing pages, design, materials, and functionality must remain unchanged; new UI (login page, admin panel, setup page) matches the existing aesthetic.
- Access gate wraps every route; unauthorized visitors see the testing-mode notice instead of app content.
- Admin Panel appears in the navbar only for admin-role users; supports create (username + password), edit username, reset password, activate/deactivate, promote/demote, delete. Self-demote/deactivate/delete is blocked to prevent lockout.
- One-time `/setup` route creates the Super Admin and permanently closes after first admin exists.
- Note surfaced to users: progress is per-account and follows sign-in per device; pre-migration local progress stays on the original device.

## Decisions, constraints & rationale

- Auth: Supabase authentication with username + password (no email signup); passwords handled by Supabase, never exposed to browser. Credentials for admin accounts are user-provided and must never be stored in project memory or code.
- All account management flows through a server-side edge function that re-verifies admin role on every request; no trusted-client admin operations.
- RBAC: roles `user` and `admin`; initially only the owner is admin. Deactivated users are blocked at sign-in immediately.
- Database: dedicated accounts table via migration; generated types extended to include it. Row-level security verified; default-wide grants tightened to minimum permissions.
- Public registration removed (old sign-up form deleted); replaced prior browser-local login with real backend auth.
- Framework default: DEFAULT_TO_DEV. Verification routine used: typecheck, manual production build (sandbox pre-step tool missing — run steps manually), test suite (17 tests).

## Open questions & assumptions

- Assumed the owner creates the Super Admin via `/setup` using their own chosen credentials.
- Assumed existing users need accounts created for them by the admin; migration of pre-existing local progress happens only on the same device.
- Unresolved: eventual public launch plan (when to lift testing-mode lock, whether registration stays closed), email-based recovery/flows, and whether more admins will be added later.