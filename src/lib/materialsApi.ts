import { supabase } from "@/integrations/supabase/client";

export type MaterialCategory = "reading" | "listening" | "writing" | "speaking";

export interface PracticeMaterial {
  id: string;
  title: string;
  category: MaterialCategory;
  storage_path: string;
  original_filename: string;
  file_size: number;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

const BUCKET = "practice-materials";
const TABLE = "practice_materials";
const MAX_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

const sanitizeFilename = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "material.html";

export const validateHtmlFile = (file: File): string | null => {
  if (!file.name.toLowerCase().endsWith(".html")) {
    return "Only .html files are allowed.";
  }
  if (file.size === 0) {
    return "The selected HTML file is empty.";
  }
  if (file.size > MAX_SIZE_BYTES) {
    return "File is too large (maximum 15 MB).";
  }
  return null;
};

// Note: table isn't yet in generated Database types until migration is applied.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const materialsTable = () => (supabase as any).from(TABLE);

export const listMaterials = async (
  category?: MaterialCategory,
): Promise<{ materials?: PracticeMaterial[]; error?: string }> => {
  let query = materialsTable()
    .select("id, title, category, storage_path, original_filename, file_size, created_by, created_at, updated_at")
    .order("created_at", { ascending: false });

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;
  if (error) return { error: error.message };
  return { materials: (data ?? []) as PracticeMaterial[] };
};

export const getMaterialById = async (
  id: string,
): Promise<{ material?: PracticeMaterial; error?: string }> => {
  const { data, error } = await materialsTable()
    .select("id, title, category, storage_path, original_filename, file_size, created_by, created_at, updated_at")
    .eq("id", id)
    .maybeSingle();

  if (error) return { error: error.message };
  if (!data) return { error: "Material not found." };
  return { material: data as PracticeMaterial };
};

export const downloadMaterialHtml = async (
  storagePath: string,
): Promise<{ html?: string; error?: string }> => {
  const { data, error } = await supabase.storage.from(BUCKET).download(storagePath);
  if (error || !data) return { error: error?.message ?? "Could not load HTML file." };
  const html = await data.text();
  return { html };
};

export const publishMaterial = async (
  title: string,
  category: MaterialCategory,
  file: File,
): Promise<{ material?: PracticeMaterial; error?: string }> => {
  const trimmed = title.trim();
  if (!trimmed) return { error: "Please enter a material name." };
  if (trimmed.length > 120) return { error: "Material name must be 120 characters or fewer." };

  const fileError = validateHtmlFile(file);
  if (fileError) return { error: fileError };

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not signed in." };

  const storagePath = `${category}/${crypto.randomUUID()}-${sanitizeFilename(file.name)}`;

  const { error: uploadErr } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, file, {
      contentType: "text/html",
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadErr) return { error: uploadErr.message };

  const { data, error: dbErr } = await materialsTable()
    .insert({
      title: trimmed,
      category,
      storage_path: storagePath,
      original_filename: file.name,
      file_size: file.size,
      created_by: user.id,
    })
    .select("id, title, category, storage_path, original_filename, file_size, created_by, created_at, updated_at")
    .single();

  if (dbErr) {
    // Roll back uploaded file if DB insert fails
    await supabase.storage.from(BUCKET).remove([storagePath]);
    return { error: dbErr.message };
  }

  return { material: data as PracticeMaterial };
};

export const updateMaterialMeta = async (
  id: string,
  updates: { title?: string; category?: MaterialCategory },
): Promise<{ error?: string }> => {
  const payload: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (updates.title !== undefined) {
    const trimmed = updates.title.trim();
    if (!trimmed) return { error: "Material name cannot be empty." };
    payload.title = trimmed;
  }
  if (updates.category !== undefined) {
    payload.category = updates.category;
  }

  const { error } = await materialsTable().update(payload).eq("id", id);
  if (error) return { error: error.message };
  return {};
};

export const replaceMaterialFile = async (
  material: PracticeMaterial,
  file: File,
): Promise<{ error?: string }> => {
  const fileError = validateHtmlFile(file);
  if (fileError) return { error: fileError };

  const newPath = `${material.category}/${crypto.randomUUID()}-${sanitizeFilename(file.name)}`;

  const { error: uploadErr } = await supabase.storage
    .from(BUCKET)
    .upload(newPath, file, {
      contentType: "text/html",
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadErr) return { error: uploadErr.message };

  const { error: dbErr } = await materialsTable()
    .update({
      storage_path: newPath,
      original_filename: file.name,
      file_size: file.size,
      updated_at: new Date().toISOString(),
    })
    .eq("id", material.id);

  if (dbErr) {
    await supabase.storage.from(BUCKET).remove([newPath]);
    return { error: dbErr.message };
  }

  // Remove old file after DB update succeeds
  await supabase.storage.from(BUCKET).remove([material.storage_path]);
  return {};
};

export const deleteMaterial = async (
  material: PracticeMaterial,
): Promise<{ error?: string }> => {
  const { error: dbErr } = await materialsTable().delete().eq("id", material.id);
  if (dbErr) return { error: dbErr.message };

  await supabase.storage.from(BUCKET).remove([material.storage_path]);
  return {};
};
