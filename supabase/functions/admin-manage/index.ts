import { createClient } from "npm:@supabase/supabase-js@2";

const DEFAULT_ALLOWED_ORIGINS = ["http://localhost:8080"];

const normalizeOrigin = (origin: string) => origin.trim().replace(/\/+$/, "");

const allowedOrigins = new Set<string>([
  ...DEFAULT_ALLOWED_ORIGINS,
  ...(Deno.env.get("ALLOWED_ORIGINS") ?? "")
    .split(",")
    .map(normalizeOrigin)
    .filter(Boolean),
]);

const corsHeadersFor = (req: Request): Record<string, string> => {
  const origin = req.headers.get("Origin");
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
    "Vary": "Origin",
  };
  if (origin && allowedOrigins.has(normalizeOrigin(origin))) {
    headers["Access-Control-Allow-Origin"] = normalizeOrigin(origin);
  }
  return headers;
};

const json = (req: Request, status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeadersFor(req), "Content-Type": "application/json" },
  });

const USERNAME_RE = /^[a-zA-Z0-9._-]{3,32}$/;
const emailFor = (username: string) =>
  `${username.toLowerCase()}@users.adxamov-ielts.app`;

const service = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

async function requireAdmin(req: Request) {
  const token = req.headers.get("Authorization")?.replace("Bearer ", "");
  if (!token) return { error: json(req, 401, { error: "Not signed in" }) };

  const authClient = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: `Bearer ${token}` } } },
  );
  const { data: userData, error: userErr } = await authClient.auth.getUser();
  if (userErr || !userData.user) return { error: json(req, 401, { error: "Invalid session" }) };

  const { data: profile } = await service
    .from("app_users")
    .select("id, username, role, is_active")
    .eq("id", userData.user.id)
    .maybeSingle();

  if (!profile || profile.role !== "admin" || !profile.is_active) {
    return { error: json(req, 403, { error: "Admin access required" }) };
  }
  return { adminId: profile.id as string, admin: profile };
}

async function isBootstrapCompleted(): Promise<boolean> {
  const { data: state } = await service
    .from("app_bootstrap_state")
    .select("completed")
    .eq("id", true)
    .maybeSingle();
  if (state?.completed) return true;

  const { count } = await service
    .from("app_users")
    .select("id", { count: "exact", head: true })
    .eq("role", "admin");
  return (count ?? 0) > 0;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    const origin = req.headers.get("Origin");
    if (origin && !allowedOrigins.has(normalizeOrigin(origin))) {
      return new Response(null, { status: 403, headers: corsHeadersFor(req) });
    }
    return new Response(null, { status: 200, headers: corsHeadersFor(req) });
  }

  try {
    const url = new URL(req.url);
    const segments = url.pathname.split("/").filter(Boolean);
    const last = segments[segments.length - 1] ?? "";
    const prev = segments[segments.length - 2] ?? "";
    const isUsersList = last === "users";
    const isUserById = prev === "users" && last !== "";
    const targetId = isUserById ? last : "";

    // One-time bootstrap: create the first Super Admin. Guarded by a database-level
    // atomic lock (claim_bootstrap_admin) so concurrent requests cannot create
    // more than one admin.
    if (last === "bootstrap") {
      if (req.method !== "POST") return json(req, 405, { error: "Method not allowed" });
      if (await isBootstrapCompleted()) {
        return json(req, 403, { error: "Bootstrap already completed" });
      }

      const { username, password } = await req.json();
      if (!USERNAME_RE.test(username ?? "")) {
        return json(req, 400, { error: "Username must be 3-32 letters, numbers, dots, dashes or underscores" });
      }
      if (typeof password !== "string" || password.length < 8) {
        return json(req, 400, { error: "Password must be at least 8 characters" });
      }

      const { data: created, error: createErr } = await service.auth.admin.createUser({
        email: emailFor(username),
        password,
        email_confirm: true,
      });
      if (createErr) {
        const conflict = createErr.message.includes("already") || createErr.message.includes("duplicate");
        return json(req, conflict ? 409 : 400, { error: conflict ? "That username is taken" : createErr.message });
      }

      const { data: claimed, error: claimErr } = await service.rpc("claim_bootstrap_admin", {
        p_user_id: created.user.id,
        p_username: username,
      });
      if (claimErr) {
        await service.auth.admin.deleteUser(created.user.id);
        return json(req, 500, { error: claimErr.message });
      }
      if (claimed !== true) {
        await service.auth.admin.deleteUser(created.user.id);
        return json(req, 403, { error: "Bootstrap already completed" });
      }
      return json(req, 200, { ok: true });
    }

    const gate = await requireAdmin(req);
    if (gate.error) return gate.error;
    const adminId = gate.adminId!;

    // List every account
    if (isUsersList && req.method === "GET") {
      const { data, error } = await service
        .from("app_users")
        .select("id, username, role, is_active, created_at")
        .order("created_at", { ascending: true });
      if (error) return json(req, 500, { error: error.message });
      return json(req, 200, { users: data });
    }

    // Create a new account (username + password)
    if (isUsersList && req.method === "POST") {
      const { username, password, role } = await req.json();
      if (!USERNAME_RE.test(username ?? "")) {
        return json(req, 400, { error: "Username must be 3-32 letters, numbers, dots, dashes or underscores" });
      }
      if (typeof password !== "string" || password.length < 6) {
        return json(req, 400, { error: "Password must be at least 6 characters" });
      }
      if (role !== undefined && role !== "user" && role !== "admin") {
        return json(req, 400, { error: "Invalid role" });
      }

      const { data: created, error: createErr } = await service.auth.admin.createUser({
        email: emailFor(username),
        password,
        email_confirm: true,
      });
      if (createErr) {
        const conflict = createErr.message.includes("already") || createErr.message.includes("duplicate");
        return json(req, conflict ? 409 : 400, { error: conflict ? "That username is taken" : createErr.message });
      }

      const { error: profileErr } = await service.from("app_users").insert({
        id: created.user.id,
        username,
        role: role ?? "user",
        is_active: true,
        created_by: adminId,
      });
      if (profileErr) {
        await service.auth.admin.deleteUser(created.user.id);
        return json(req, 500, { error: profileErr.message });
      }
      return json(req, 200, { ok: true });
    }

    // Update an account: username, password, active state, role
    if (isUserById && req.method === "PATCH" && targetId) {
      const body = await req.json();
      const updates: Record<string, unknown> = {};
      const authUpdates: { email?: string; password?: string } = {};

      if (body.username !== undefined) {
        if (!USERNAME_RE.test(body.username)) {
          return json(req, 400, { error: "Username must be 3-32 letters, numbers, dots, dashes or underscores" });
        }
        updates.username = body.username;
        authUpdates.email = emailFor(body.username);
      }
      if (body.is_active !== undefined) {
        const nextActive = !!body.is_active;
        if (targetId === adminId && !nextActive) {
          return json(req, 400, { error: "You cannot deactivate your own account" });
        }
        updates.is_active = nextActive;
      }
      if (body.role !== undefined) {
        if (body.role !== "user" && body.role !== "admin") return json(req, 400, { error: "Invalid role" });
        if (targetId === adminId && body.role !== "admin") {
          return json(req, 400, { error: "You cannot remove your own admin role" });
        }
        updates.role = body.role;
      }
      if (body.password !== undefined) {
        if (typeof body.password !== "string" || body.password.length < 6) {
          return json(req, 400, { error: "Password must be at least 6 characters" });
        }
        authUpdates.password = body.password;
      }

      if (Object.keys(authUpdates).length) {
        const { error } = await service.auth.admin.updateUserById(targetId, authUpdates);
        if (error) return json(req, 500, { error: error.message });
      }
      if (Object.keys(updates).length) {
        const { error } = await service.from("app_users").update(updates).eq("id", targetId);
        if (error) return json(req, 500, { error: error.message });
      }
      return json(req, 200, { ok: true });
    }

    // Delete an account (auth user + profile, cascading)
    if (isUserById && req.method === "DELETE" && targetId) {
      if (targetId === adminId) return json(req, 400, { error: "You cannot delete your own account" });
      const { error } = await service.auth.admin.deleteUser(targetId);
      if (error && !error.message.includes("not found")) return json(req, 500, { error: error.message });
      return json(req, 200, { ok: true });
    }

    return json(req, 404, { error: "Unknown route" });
  } catch (err) {
    return json(req, 500, { error: err instanceof Error ? err.message : "Unexpected error" });
  }
});
