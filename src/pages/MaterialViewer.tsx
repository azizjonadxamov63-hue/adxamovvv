import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import {
  downloadMaterialHtml, getMaterialById, type PracticeMaterial,
} from "@/lib/materialsApi";

const MaterialViewer = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [material, setMaterial] = useState<PracticeMaterial | null>(null);
  const [html, setHtml] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!id) {
        setError("Invalid material link.");
        setLoading(false);
        return;
      }
      setLoading(true);
      setError("");

      const meta = await getMaterialById(id);
      if (!active) return;
      if (meta.error || !meta.material) {
        setError(meta.error ?? "Material not found.");
        setLoading(false);
        return;
      }
      setMaterial(meta.material);

      const fileRes = await downloadMaterialHtml(meta.material.storage_path);
      if (!active) return;
      if (fileRes.error || fileRes.html === undefined) {
        setError(fileRes.error ?? "Could not load HTML file.");
        setLoading(false);
        return;
      }
      setHtml(fileRes.html);
      setLoading(false);
    };
    load();
    return () => {
      active = false;
    };
  }, [id]);

  const goBack = () => {
    let target = "/practice";
    try {
      const prev = sessionStorage.getItem("ielts-prev-page");
      if (prev && prev.startsWith("/") && !prev.startsWith("/materials/")) {
        target = prev;
      }
    } catch {
      // fallback to /practice
    }
    navigate(target);
  };

  return (
    <div className="w-full flex flex-col bg-background text-foreground" style={{ height: "100vh" }}>
      {/* Top toolbar */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-border shrink-0 bg-card">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-muted transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Previous Page
          </button>
          <h1 className="font-heading font-semibold text-sm md:text-base truncate">
            {material?.title ?? "Practice Material"}
          </h1>
        </div>
        {material && (
          <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
            {material.category}
          </span>
        )}
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
          Loading practice material...
        </div>
      ) : error ? (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-destructive/30 bg-card p-6 text-center space-y-3">
            <AlertCircle className="w-8 h-8 text-destructive mx-auto" />
            <p className="text-sm font-medium">{error}</p>
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Practice
            </button>
          </div>
        </div>
      ) : (
        <iframe
          title={material?.title ?? "Uploaded Practice Material"}
          srcDoc={html ?? ""}
          className="w-full flex-1 border-0 bg-white"
          sandbox="allow-scripts allow-forms allow-modals allow-popups allow-downloads"
          allow="autoplay; encrypted-media"
        />
      )}
    </div>
  );
};

export default MaterialViewer;
