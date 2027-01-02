import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Upload, FileCode2, Trash2, Pencil, CheckCircle, X, RefreshCw,
  ExternalLink, Replace, AlertCircle, Headphones, BookOpen, Pen, MessageCircle,
} from "lucide-react";
import {
  listMaterials, publishMaterial, updateMaterialMeta, replaceMaterialFile,
  deleteMaterial, validateHtmlFile, type MaterialCategory, type PracticeMaterial,
} from "@/lib/materialsApi";

const CATEGORIES: { value: MaterialCategory; label: string; icon: typeof BookOpen }[] = [
  { value: "reading", label: "Reading", icon: BookOpen },
  { value: "listening", label: "Listening", icon: Headphones },
  { value: "writing", label: "Writing", icon: Pen },
  { value: "speaking", label: "Speaking", icon: MessageCircle },
];

const formatSize = (bytes: number) => {
  if (!bytes) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export default function ManagePracticeMaterials() {
  const [materials, setMaterials] = useState<PracticeMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [filterCat, setFilterCat] = useState<"all" | MaterialCategory>("all");

  // Upload form
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<MaterialCategory>("reading");
  const [file, setFile] = useState<File | null>(null);
  const [publishing, setPublishing] = useState(false);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState<MaterialCategory>("reading");

  // Replace state
  const replaceInputRef = useRef<HTMLInputElement | null>(null);
  const [replaceTarget, setReplaceTarget] = useState<PracticeMaterial | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    const res = await listMaterials();
    if (res.error) setError(res.error);
    else setMaterials(res.materials ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleFilePick = (picked: File | null) => {
    setError("");
    setNotice("");
    if (!picked) {
      setFile(null);
      return;
    }
    const err = validateHtmlFile(picked);
    if (err) {
      setError(err);
      setFile(null);
      if (uploadInputRef.current) uploadInputRef.current.value = "";
      return;
    }
    setFile(picked);
    if (!title.trim()) {
      setTitle(picked.name.replace(/\.html$/i, "").replace(/[-_]+/g, " ").trim());
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    if (!file) {
      setError("Please select an .html file to upload.");
      return;
    }
    setPublishing(true);
    const res = await publishMaterial(title, category, file);
    setPublishing(false);
    if (res.error) {
      setError(res.error);
      return;
    }
    setTitle("");
    setFile(null);
    if (uploadInputRef.current) uploadInputRef.current.value = "";
    setNotice(`Published "${res.material?.title}" to ${category.toUpperCase()} Practice.`);
    refresh();
  };

  const startEdit = (m: PracticeMaterial) => {
    setEditingId(m.id);
    setEditTitle(m.title);
    setEditCategory(m.category);
    setError("");
    setNotice("");
  };

  const saveEdit = async (id: string) => {
    setBusyId(id);
    setError("");
    setNotice("");
    const res = await updateMaterialMeta(id, { title: editTitle, category: editCategory });
    setBusyId(null);
    if (res.error) {
      setError(res.error);
      return;
    }
    setEditingId(null);
    setNotice("Material updated.");
    refresh();
  };

  const triggerReplace = (m: PracticeMaterial) => {
    setReplaceTarget(m);
    setError("");
    setNotice("");
    if (replaceInputRef.current) {
      replaceInputRef.current.value = "";
      replaceInputRef.current.click();
    }
  };

  const handleReplacePicked = async (picked: File | null) => {
    if (!picked || !replaceTarget) return;
    setBusyId(replaceTarget.id);
    const res = await replaceMaterialFile(replaceTarget, picked);
    setBusyId(null);
    setReplaceTarget(null);
    if (res.error) {
      setError(res.error);
      return;
    }
    setNotice(`Replaced HTML file for "${replaceTarget.title}".`);
    refresh();
  };

  const handleDelete = async (m: PracticeMaterial) => {
    if (!window.confirm(`Delete "${m.title}" permanently? This cannot be undone.`)) return;
    setBusyId(m.id);
    setError("");
    setNotice("");
    const res = await deleteMaterial(m);
    setBusyId(null);
    if (res.error) {
      setError(res.error);
      return;
    }
    setNotice(`Deleted "${m.title}".`);
    refresh();
  };

  const shown = materials.filter((m) => filterCat === "all" || m.category === filterCat);

  return (
    <div className="space-y-6">
      {/* Hidden input for replacing an existing material's HTML file */}
      <input
        ref={replaceInputRef}
        type="file"
        accept=".html,text/html"
        className="hidden"
        onChange={(e) => handleReplacePicked(e.target.files?.[0] ?? null)}
      />

      {/* Upload Form */}
      <form
        onSubmit={handlePublish}
        className="rounded-2xl border border-border bg-card p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-heading font-bold text-lg flex items-center gap-2">
              <Upload className="w-5 h-5 text-primary" /> Upload Practice Material (.html)
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Uploaded HTML files are stored permanently in Supabase Storage and published directly to the chosen Practice tab.
            </p>
          </div>
          <button
            type="button"
            onClick={refresh}
            title="Refresh list"
            className="p-2 rounded-xl border border-border hover:bg-muted transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium mb-1 block">Material Name</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Cambridge 19 Reading Test 1"
              maxLength={120}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as MaterialCategory)}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <input
            ref={uploadInputRef}
            type="file"
            accept=".html,text/html"
            onChange={(e) => handleFilePick(e.target.files?.[0] ?? null)}
            className="hidden"
            id="admin-html-upload"
          />
          <label
            htmlFor="admin-html-upload"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-primary/40 bg-primary/5 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
          >
            <FileCode2 className="w-4 h-4" />
            {file ? `${file.name} (${formatSize(file.size)})` : "Choose .html file"}
          </label>

          <button
            type="submit"
            disabled={publishing || !file || !title.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 sm:ml-auto"
          >
            <Upload className="w-4 h-4" />
            {publishing ? "Publishing..." : "Publish"}
          </button>
        </div>
      </form>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
      {notice && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400">
          <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{notice}</span>
        </div>
      )}

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(["all", "reading", "listening", "writing", "speaking"] as const).map((cat) => {
          const count = cat === "all" ? materials.length : materials.filter((m) => m.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                filterCat === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat} <span className="ml-1 opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Published Materials List */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        {loading && materials.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">Loading practice materials...</div>
        ) : shown.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">
            No uploaded materials yet. Upload an <code>.html</code> file above to publish one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left px-5 py-3 font-medium">Material Name</th>
                  <th className="text-left px-5 py-3 font-medium">Category</th>
                  <th className="text-left px-5 py-3 font-medium">File</th>
                  <th className="text-left px-5 py-3 font-medium">Updated</th>
                  <th className="text-right px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((m) => {
                  const isEditing = editingId === m.id;
                  const isBusy = busyId === m.id;
                  return (
                    <tr
                      key={m.id}
                      className="border-b border-border/60 last:border-0 hover:bg-muted/30 transition-colors"
                    >
                      <td className="px-5 py-3 font-medium">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-border bg-background text-sm w-full max-w-xs"
                          />
                        ) : (
                          <Link
                            to={`/materials/${m.id}`}
                            className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                          >
                            <FileCode2 className="w-4 h-4 text-primary shrink-0" />
                            <span>{m.title}</span>
                          </Link>
                        )}
                      </td>
                      <td className="px-5 py-3">
                        {isEditing ? (
                          <select
                            value={editCategory}
                            onChange={(e) => setEditCategory(e.target.value as MaterialCategory)}
                            className="px-2.5 py-1.5 rounded-lg border border-border bg-background text-xs capitalize"
                          >
                            {CATEGORIES.map((c) => (
                              <option key={c.value} value={c.value}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-primary">
                            {m.category}
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-xs text-muted-foreground">
                        <div className="truncate max-w-[180px]" title={m.original_filename}>
                          {m.original_filename}
                        </div>
                        <div className="opacity-70">{formatSize(m.file_size)}</div>
                      </td>
                      <td className="px-5 py-3 text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(m.updated_at).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-1">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => saveEdit(m.id)}
                                title="Save changes"
                                className="p-2 rounded-lg hover:bg-muted text-emerald-600 dark:text-emerald-400"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                title="Cancel"
                                className="p-2 rounded-lg hover:bg-muted"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <Link
                                to={`/materials/${m.id}`}
                                title="Open material"
                                className="p-2 rounded-lg hover:bg-muted transition-colors"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </Link>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => startEdit(m)}
                                title="Edit name or category"
                                className="p-2 rounded-lg hover:bg-muted transition-colors"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => triggerReplace(m)}
                                title="Replace HTML file"
                                className="p-2 rounded-lg hover:bg-muted transition-colors text-sky-600 dark:text-sky-400"
                              >
                                <Replace className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleDelete(m)}
                                title="Delete material"
                                className="p-2 rounded-lg hover:bg-muted transition-colors text-destructive"
                              >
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
    </div>
  );
}
