-- ===================================================================
-- SQL SETUP UNTUK PORTOFOLIO MUHAMMAD RAFLI
-- Salin dan jalankan seluruh isi skrip ini di SQL Editor Supabase Anda
-- (Dashboard Supabase -> SQL Editor -> New Query -> Paste & Run)
-- ===================================================================

-- 1. Buat Tabel 'projects'
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    tags TEXT[] DEFAULT '{}',
    features JSONB DEFAULT '[]'::jsonb,
    images JSONB DEFAULT '[]'::jsonb, -- Array of objects: [{"src": "url", "title": "caption"}]
    figma_url TEXT DEFAULT '',
    github_url TEXT DEFAULT '',
    demo_url TEXT DEFAULT '',
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Aktifkan Row Level Security (RLS) pada tabel 'projects'
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- 3. Kebijakan Keamanan (RLS) untuk Tabel 'projects'
DROP POLICY IF EXISTS "Public Read Projects" ON public.projects;
CREATE POLICY "Public Read Projects" 
ON public.projects 
FOR SELECT 
USING (true);

DROP POLICY IF EXISTS "Admin Insert Projects" ON public.projects;
CREATE POLICY "Admin Insert Projects" 
ON public.projects 
FOR INSERT 
TO authenticated 
WITH CHECK (true);

DROP POLICY IF EXISTS "Admin Update Projects" ON public.projects;
CREATE POLICY "Admin Update Projects" 
ON public.projects 
FOR UPDATE 
TO authenticated 
USING (true);

DROP POLICY IF EXISTS "Admin Delete Projects" ON public.projects;
CREATE POLICY "Admin Delete Projects" 
ON public.projects 
FOR DELETE 
TO authenticated 
USING (true);

-- 4. Buat Storage Bucket untuk Gambar Portofolio
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-images', 'portfolio-images', true)
ON CONFLICT (id) DO NOTHING;

-- 5. Kebijakan Keamanan (RLS) untuk Storage Bucket 'portfolio-images'
DROP POLICY IF EXISTS "Public View Portfolio Images" ON storage.objects;
CREATE POLICY "Public View Portfolio Images"
ON storage.objects
FOR SELECT
USING (bucket_id = 'portfolio-images');

DROP POLICY IF EXISTS "Admin Upload Portfolio Images" ON storage.objects;
CREATE POLICY "Admin Upload Portfolio Images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'portfolio-images');

DROP POLICY IF EXISTS "Admin Delete Portfolio Images" ON storage.objects;
CREATE POLICY "Admin Delete Portfolio Images"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'portfolio-images');
