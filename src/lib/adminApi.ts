import { supabase } from "@/integrations/supabase/client";

import { SUPABASE_URL as ENV_URL } from "../generated/env";
const FN_URL = `${import.meta.env.VITE_SUPABASE_URL || ENV_URL}/functions/v1/admin-manage`;

export interface AdminUserRow {
  id: string;
  username: string;
  role: "user" | "admin";
  is_active: boolean;
  created_at: string;
}

const callAdmin = async (
  path: string,
  method: "GET" | "POST" | "PATCH" | "DELETE",
  body?: unknown,
) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return { error: "Not signed in" as const };

  const res = await fetch(`${FN_URL}/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) return { error: (json.error ?? `Request failed (${res.status})`) as string };
  return { data: json };
};

export const bootstrapAdmin = async (username: string, password: string) => {
  const res = await fetch(`${FN_URL}/bootstrap`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) return { error: (json.error ?? `Request failed (${res.status})`) as string };
  return { data: json };
};

export const listUsers = async () => {
  const res = await callAdmin("users", "GET");
  if (res.error) return { error: res.error };
  return { users: (res.data?.users ?? []) as AdminUserRow[] };
};

export const createUser = (username: string, password: string, role: "user" | "admin") =>
  callAdmin("users", "POST", { username, password, role });

export const updateUser = (
  id: string,
  updates: { username?: string; password?: string; role?: "user" | "admin"; is_active?: boolean },
) => callAdmin(`users/${id}`, "PATCH", updates);

export const deleteUser = (id: string) => callAdmin(`users/${id}`, "DELETE");
