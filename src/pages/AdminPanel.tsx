import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Users, UserPlus, Trash2, Ban, CheckCircle, Shield, ShieldCheck,
  KeyRound, Pencil, X, RefreshCw, Search, FileCode2,
} from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import {
  listUsers, createUser, updateUser, deleteUser, type AdminUserRow,
} from "@/lib/adminApi";
import ManagePracticeMaterials from "@/components/ManagePracticeMaterials";

const AdminPanel = () => {
  const { user: me } = useUser();
  const [tab, setTab] = useState<"users" | "materials">("users");
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [showCreate, setShowCreate] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState<"user" | "admin">("user");
  const [createError, setCreateError] = useState("");
  const [busy, setBusy] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editUsername, setEditUsername] = useState("");
  const [editPassword, setEditPassword] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    const res = await listUsers();
    if (res.error) setError(res.error);
    else setUsers(res.users ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError("");
    setBusy(true);
    const res = await createUser(newUsername.trim(), newPassword, newRole);
    setBusy(false);
    if (res.error) { setCreateError(res.error); return; }
    setShowCreate(false);
    setNewUsername(""); setNewPassword(""); setNewRole("user");
    refresh();
  };

  const toggleActive = async (u: AdminUserRow) => {
    setError("");
    const res = await updateUser(u.id, { is_active: !u.is_active });
    if (res.error) setError(res.error);
    refresh();
  };

  const toggleRole = async (u: AdminUserRow) => {
    setError("");
    const res = await updateUser(u.id, { role: u.role === "admin" ? "user" : "admin" });
    if (res.error) setError(res.error);
    refresh();
  };

  const handleDelete = async (u: AdminUserRow) => {
    if (!window.confirm(`Delete account "${u.username}"? This cannot be undone.`)) return;
    setError("");
    const res = await deleteUser(u.id);
    if (res.error) setError(res.error);
    refresh();
  };

  const saveEdit = async () => {
    if (!editingId) return;
    setError("");
    const updates: { username?: string; password?: string } = {};
    const original = users.find(u => u.id === editingId);
    if (editUsername.trim() && editUsername.trim() !== original?.username) {
      updates.username = editUsername.trim();
    }
    if (editPassword) updates.password = editPassword;
    const res = await updateUser(editingId, updates);
    if (res.error) { setError(res.error); return; }
    setEditingId(null); setEditUsername(""); setEditPassword("");
    refresh();
  };

  const filtered = users.filter(u =>
    !search || u.username.toLowerCase().includes(search.toLowerCase()),
  );
  const activeCount = users.filter(u => u.is_active).length;
  const adminCount = users.filter(u => u.role === "admin").length;

  const roleButton = (u: AdminUserRow) => {
    const isSelf = u.id === me?.id;
    if (u.role === "admin") {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
          <ShieldCheck className="w-3.5 h-3.5" /> Admin{isSelf ? " (you)" : ""}
        </span>
      );
    }
    return (
      <button
        onClick={() => toggleRole(u)}
        title="Promote to admin"
        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <Shield className="w-3.5 h-3.5" /> User
      </button>
    );
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto max-w-5xl px-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-heading font-bold text-3xl flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-primary" /> Admin Panel
              </h1>
              <p className="text-sm text-muted-foreground mt-1">Manage accounts and uploaded practice materials.</p>
            </div>
            {tab === "users" && (
              <div className="flex items-center gap-2">
                <button onClick={refresh} className="p-2.5 rounded-xl border border-border hover:bg-muted transition-colors" title="Refresh">
                  <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                </button>
                <button
                  onClick={() => { setShowCreate(!showCreate); setCreateError(""); }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  {showCreate ? <X className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                  {showCreate ? "Cancel" : "Create user"}
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-2 mb-6 border-b border-border pb-3">
            <button
              type="button"
              onClick={() => setTab("users")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                tab === "users"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              <Users className="w-4 h-4" /> Users
            </button>
            <button
              type="button"
              onClick={() => setTab("materials")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                tab === "materials"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileCode2 className="w-4 h-4" /> Manage Practice Materials
            </button>
          </div>

          {tab === "materials" ? (
            <ManagePracticeMaterials />
          ) : (
            <>

          {showCreate && (
            <form onSubmit={handleCreate} className="mb-6 p-6 rounded-2xl border border-border bg-card space-y-4">
              <h2 className="font-semibold flex items-center gap-2"><UserPlus className="w-4 h-4 text-primary" /> New account</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Username</label>
                  <input
                    type="text" value={newUsername} onChange={e => setNewUsername(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="e.g. student01"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Password</label>
                  <input
                    type="text" value={newPassword} onChange={e => setNewPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="At least 6 characters"
                  />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium">Role</label>
                <select
                  value={newRole} onChange={e => setNewRole(e.target.value as "user" | "admin")}
                  className="px-3 py-2 rounded-xl border border-border bg-background text-sm"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {createError && <p className="text-sm text-destructive font-medium">{createError}</p>}
              <button type="submit" disabled={busy} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60">
                {busy ? "Creating..." : "Create account"}
              </button>
            </form>
          )}

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="p-4 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium mb-1"><Users className="w-4 h-4" /> Total</div>
              <div className="font-heading font-bold text-2xl">{users.length}</div>
            </div>
            <div className="p-4 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium mb-1"><CheckCircle className="w-4 h-4 text-emerald-500" /> Active</div>
              <div className="font-heading font-bold text-2xl">{activeCount}</div>
            </div>
            <div className="p-4 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium mb-1"><ShieldCheck className="w-4 h-4 text-amber-500" /> Admins</div>
              <div className="font-heading font-bold text-2xl">{adminCount}</div>
            </div>
          </div>

          <div className="relative mb-4">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by username..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {error && <p className="text-sm text-destructive font-medium mb-4">{error}</p>}

          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            {loading && !users.length ? (
              <div className="p-10 text-center text-sm text-muted-foreground">Loading accounts...</div>
            ) : !filtered.length ? (
              <div className="p-10 text-center text-sm text-muted-foreground">No accounts found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground text-xs">
                      <th className="text-left px-5 py-3 font-medium">Username</th>
                      <th className="text-left px-5 py-3 font-medium">Role</th>
                      <th className="text-left px-5 py-3 font-medium">Status</th>
                      <th className="text-left px-5 py-3 font-medium">Created</th>
                      <th className="text-right px-5 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(u => {
                      const isSelf = u.id === me?.id;
                      const editing = editingId === u.id;
                      return (
                        <tr key={u.id} className="border-b border-border/60 last:border-0 hover:bg-muted/40 transition-colors">
                          <td className="px-5 py-3 font-medium">
                            {editing ? (
                              <input
                                type="text" value={editUsername} onChange={e => setEditUsername(e.target.value)}
                                className="px-3 py-1.5 rounded-lg border border-border bg-background text-sm w-40"
                              />
                            ) : (
                              u.username
                            )}
                            {isSelf && !editing && <span className="text-xs text-muted-foreground ml-2">(you)</span>}
                          </td>
                          <td className="px-5 py-3">{roleButton(u)}</td>
                          <td className="px-5 py-3">
                            {u.is_active ? (
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                <CheckCircle className="w-3.5 h-3.5" /> Active
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-destructive">
                                <Ban className="w-3.5 h-3.5" /> Deactivated
                              </span>
                            )}
                          </td>
                          <td className="px-5 py-3 text-muted-foreground text-xs">
                            {new Date(u.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-3">
                            <div className="flex items-center justify-end gap-1">
                              {editing ? (
                                <>
                                  <button onClick={saveEdit} title="Save" className="p-2 rounded-lg hover:bg-muted transition-colors text-emerald-600 dark:text-emerald-400">
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                  <button onClick={() => { setEditingId(null); setEditPassword(""); }} title="Cancel" className="p-2 rounded-lg hover:bg-muted transition-colors">
                                    <X className="w-4 h-4" />
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => { setEditingId(u.id); setEditUsername(u.username); setEditPassword(""); }}
                                    title="Edit username / password" className="p-2 rounded-lg hover:bg-muted transition-colors"
                                  >
                                    <Pencil className="w-4 h-4" />
                                  </button>
<button onClick={() => toggleActive(u)} disabled={isSelf} title={u.is_active ? "Deactivate" : "Activate"} className="p-2 rounded-lg hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
                                    {u.is_active ? <Ban className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                                  </button>
                                  <button onClick={() => handleDelete(u)} disabled={isSelf} title="Delete" className="p-2 rounded-lg hover:bg-muted transition-colors text-destructive disabled:opacity-30 disabled:cursor-not-allowed">
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {editingId && (
            <div className="mt-4 p-5 rounded-2xl border border-border bg-card">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2"><KeyRound className="w-4 h-4 text-primary" /> Reset password (optional)</h3>
              <div className="flex gap-2">
                <input
                  type="text" value={editPassword} onChange={e => setEditPassword(e.target.value)}
                  placeholder="New password (leave empty to keep current)"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button onClick={saveEdit} className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
                  Save changes
                </button>
              </div>
            </div>
          )}

          <p className="text-xs text-muted-foreground mt-6">
            Deactivated users cannot sign in. Deleted users lose access permanently. You cannot deactivate or delete your own account.
          </p>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminPanel;
