import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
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
  if (!token) return { error: json(401, { error: "Not signed in" }) };

  const authClient = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: `Bearer ${token}` } } },
  );
  const { data: userData, error: userErr } = await authClient.auth.getUser();
  if (userErr || !userData.user) return { error: json(401, { error: "Invalid session" }) };

  const { data: profile } = await service
    .from("app_users")
    .select("id, username, role, is_active")
    .eq("id", userData.user.id)
    .maybeSingle();

  if (!profile || profile.role !== "admin" || !profile.is_active) {
    return { error: json(403, { error: "Admin access required" }) };
  }
  return { adminId: profile.id as string, admin: profile };
}

async function countAdmins(): Promise<number> {
  const { count } = await service
    .from("app_users")
    .select("id", { count: "exact", head: true })
    .eq("role", "admin");
  return count ?? 0;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });

  try {
    const url = new URL(req.url);
    const route = url.pathname.split("/").pop() ?? "";
    const targetId = url.pathname.split("/").slice(-2, -1)[0];

    // One-time bootstrap: create the first Super Admin. Only works while
    // zero admins exist, so it closes itself after the first use.
    if (route === "bootstrap") {
      if (req.method !== "POST") return json(405, { error: "Method not allowed" });
      if ((await countAdmins()) > 0) return json(403, { error: "Bootstrap already completed" });

      const { username, password } = await req.json();
      if (!USERNAME_RE.test(username ?? "")) {
        return json(400, { error: "Username must be 3-32 letters, numbers, dots, dashes or underscores" });
      }
      if (typeof password !== "string" || password.length < 8) {
        return json(400, { error: "Password must be at least 8 characters" });
      }

      const { data: created, error: createErr } = await service.auth.admin.createUser({
        email: emailFor(username),
        password,
        email_confirm: true,
      });
      if (createErr) {
        const conflict = createErr.message.includes("already") || createErr.message.includes("duplicate");
        return json(conflict ? 409 : 400, { error: conflict ? "That username is taken" : createErr.message });
      }

      const { error: profileErr } = await service.from("app_users").insert({
        id: created.user.id,
        username,
        role: "admin",
        is_active: true,
      });
      if (profileErr) {
        await service.auth.admin.deleteUser(created.user.id);
        return json(500, { error: profileErr.message });
      }
      return json(200, { ok: true });
    }

    const gate = await requireAdmin(req);
    if (gate.error) return gate.error;
    const adminId = gate.adminId!;

    // List every account
    if (route === "users" && req.method === "GET") {
      const { data, error } = await service
        .from("app_users")
        .select("id, username, role, is_active, created_at")
        .order("created_at", { ascending: true });
      if (error) return json(500, { error: error.message });
      return json(200, { users: data });
    }

    // Create a new account (username + password)
    if (route === "users" && req.method === "POST") {
      const { username, password, role } = await req.json();
      if (!USERNAME_RE.test(username ?? "")) {
        return json(400, { error: "Username must be 3-32 letters, numbers, dots, dashes or underscores" });
      }
      if (typeof password !== "string" || password.length < 6) {
        return json(400, { error: "Password must be at least 6 characters" });
      }
      if (role !== undefined && role !== "user" && role !== "admin") {
        return json(400, { error: "Invalid role" });
      }

      const { data: created, error: createErr } = await service.auth.admin.createUser({
        email: emailFor(username),
        password,
        email_confirm: true,
      });
      if (createErr) {
        const conflict = createErr.message.includes("already") || createErr.message.includes("duplicate");
        return json(conflict ? 409 : 400, { error: conflict ? "That username is taken" : createErr.message });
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
        return json(500, { error: profileErr.message });
      }
      return json(200, { ok: true });
    }

    // Update an account: username, password, active state, role
    if (route === "users" && req.method === "PATCH" && targetId) {
      const body = await req.json();
      const updates: Record<string, unknown> = {};

      if (body.username !== undefined) {
        if (!USERNAME_RE.test(body.username)) {
          return json(400, { error: "Username must be 3-32 letters, numbers, dots, dashes or underscores" });
        }
        updates.username = body.username;
      }
      if (body.is_active !== undefined) updates.is_active = !!body.is_active;
      if (body.role !== undefined) {
        if (body.role !== "user" && body.role !== "admin") return json(400, { error: "Invalid role" });
        if (targetId === adminId && body.role !== "admin") {
          return json(400, { error: "You cannot remove your own admin role" });
        }
        updates.role = body.role;
      }
      if (Object.keys(updates).length) {
        const { error } = await service.from("app_users").update(updates).eq("id", targetId);
        if (error) return json(500, { error: error.message });
      }

      if (body.password !== undefined) {
        if (typeof body.password !== "string" || body.password.length < 6) {
          return json(400, { error: "Password must be at least 6 characters" });
        }
        const { error } = await service.auth.admin.updateUserById(targetId, { password: body.password });
        if (error) return json(500, { error: error.message });
      }
      return json(200, { ok: true });
    }

    // Delete an account (auth user + profile, cascading)
    if (route === "users" && req.method === "DELETE" && targetId) {
      if (targetId === adminId) return json(400, { error: "You cannot delete your own account" });
      const { error } = await service.auth.admin.deleteUser(targetId);
      if (error && !error.message.includes("not found")) return json(500, { error: error.message });
      return json(200, { ok: true });
    }

    return json(404, { error: "Unknown route" });
  } catch (err) {
    return json(500, { error: err instanceof Error ? err.message : "Unexpected error" });
  }
});
