/*
# Admin-Only Practice Materials Upload System

1. Plain-English explanation
- Allows verified administrators to upload standalone .html practice materials
  (Reading, Listening, Writing, Speaking) permanently into Supabase Storage
  and store their metadata in public.practice_materials.
- Authenticated users can view and practice uploaded materials.
- Only active admins (public.app_users.role = 'admin' AND is_active = true)
  can upload, rename, replace, or delete materials.
- Files remain permanently stored across website redeployments.

2. Storage Bucket
- Private bucket `practice-materials` (HTML files served through authenticated
  client download and rendered inside the MaterialViewer iframe).

3. Security
- RLS enabled on public.practice_materials.
- No anon access.
- Authenticated users: SELECT only.
- Active admins only: INSERT, UPDATE, DELETE on both practice_materials and
  storage.objects for bucket 'practice-materials'.
*/

-- 1. Create metadata table
CREATE TABLE IF NOT EXISTS public.practice_materials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 1 AND 120),
  category text NOT NULL CHECK (category IN ('reading', 'listening', 'writing', 'speaking')),
  storage_path text NOT NULL UNIQUE,
  original_filename text NOT NULL,
  file_size bigint NOT NULL DEFAULT 0 CHECK (file_size >= 0),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT pg_catalog.now(),
  updated_at timestamptz NOT NULL DEFAULT pg_catalog.now()
);

CREATE INDEX IF NOT EXISTS idx_practice_materials_category
  ON public.practice_materials (category, created_at DESC);

ALTER TABLE public.practice_materials ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.practice_materials FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.practice_materials TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.practice_materials TO service_role;

-- Helper check (inlined in policies for clarity and security)
DROP POLICY IF EXISTS "practice_materials_read_authenticated" ON public.practice_materials;
CREATE POLICY "practice_materials_read_authenticated"
ON public.practice_materials FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "practice_materials_insert_admin" ON public.practice_materials;
CREATE POLICY "practice_materials_insert_admin"
ON public.practice_materials FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.app_users u
    WHERE u.id = auth.uid() AND u.role = 'admin' AND u.is_active = true
  )
);

DROP POLICY IF EXISTS "practice_materials_update_admin" ON public.practice_materials;
CREATE POLICY "practice_materials_update_admin"
ON public.practice_materials FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.app_users u
    WHERE u.id = auth.uid() AND u.role = 'admin' AND u.is_active = true
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.app_users u
    WHERE u.id = auth.uid() AND u.role = 'admin' AND u.is_active = true
  )
);

DROP POLICY IF EXISTS "practice_materials_delete_admin" ON public.practice_materials;
CREATE POLICY "practice_materials_delete_admin"
ON public.practice_materials FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.app_users u
    WHERE u.id = auth.uid() AND u.role = 'admin' AND u.is_active = true
  )
);

-- 2. Create private storage bucket for uploaded .html files
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'practice-materials',
  'practice-materials',
  false,
  15728640, -- 15 MB max per HTML file
  ARRAY['text/html', 'application/xhtml+xml']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 3. Storage RLS policies (read: authenticated, write: active admins only)
DROP POLICY IF EXISTS "pm_storage_read_authenticated" ON storage.objects;
CREATE POLICY "pm_storage_read_authenticated"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'practice-materials');

DROP POLICY IF EXISTS "pm_storage_insert_admin" ON storage.objects;
CREATE POLICY "pm_storage_insert_admin"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'practice-materials'
  AND EXISTS (
    SELECT 1 FROM public.app_users u
    WHERE u.id = auth.uid() AND u.role = 'admin' AND u.is_active = true
  )
);

DROP POLICY IF EXISTS "pm_storage_update_admin" ON storage.objects;
CREATE POLICY "pm_storage_update_admin"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'practice-materials'
  AND EXISTS (
    SELECT 1 FROM public.app_users u
    WHERE u.id = auth.uid() AND u.role = 'admin' AND u.is_active = true
  )
)
WITH CHECK (
  bucket_id = 'practice-materials'
  AND EXISTS (
    SELECT 1 FROM public.app_users u
    WHERE u.id = auth.uid() AND u.role = 'admin' AND u.is_active = true
  )
);

DROP POLICY IF EXISTS "pm_storage_delete_admin" ON storage.objects;
CREATE POLICY "pm_storage_delete_admin"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'practice-materials'
  AND EXISTS (
    SELECT 1 FROM public.app_users u
    WHERE u.id = auth.uid() AND u.role = 'admin' AND u.is_active = true
  )
);
