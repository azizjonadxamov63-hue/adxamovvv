import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileCode2, Play, Sparkles } from "lucide-react";
import {
  listMaterials, type MaterialCategory, type PracticeMaterial,
} from "@/lib/materialsApi";

export default function UploadedMaterialsList({ category }: { category: MaterialCategory }) {
  const [materials, setMaterials] = useState<PracticeMaterial[]>([]);

  useEffect(() => {
    let active = true;
    listMaterials(category).then((res) => {
      if (active && res.materials) setMaterials(res.materials);
    });
    return () => {
      active = false;
    };
  }, [category]);

  if (materials.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-primary" />
        <h3 className="font-heading text-base font-bold capitalize">
          Added {category} Materials
        </h3>
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
          {materials.length}
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {materials.map((m) => (
          <Link
            key={m.id}
            to={`/materials/${m.id}`}
            className="group flex flex-col justify-between rounded-xl border border-border bg-card p-3.5 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
          >
            <div className="flex items-start gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FileCode2 className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <h4 className="font-heading text-sm font-bold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                  {m.title}
                </h4>
                <p className="mt-0.5 text-[11px] text-muted-foreground capitalize">
                  {m.category} Practice
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground group-hover:bg-primary/90 transition-colors">
              <Play className="w-3 h-3" /> Open Material
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
