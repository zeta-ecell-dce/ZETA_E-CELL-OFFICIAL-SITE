
-- Drop permissive INSERT policy on members; inserts now happen only via server function using service role
DROP POLICY IF EXISTS "anyone can insert a member" ON public.members;

-- Revoke direct INSERT from anon/authenticated
REVOKE INSERT ON public.members FROM anon, authenticated;

-- Hide email from public SELECT via column-level grants.
-- Keep table SELECT policy (approved = true) but restrict which columns anon/authenticated can read.
REVOKE SELECT ON public.members FROM anon, authenticated;
GRANT SELECT (id, full_name, role, vision, photo_url, linkedin, approved, created_at)
  ON public.members TO anon, authenticated;

-- Drop existing permissive storage policies on member-photos bucket
DROP POLICY IF EXISTS "anyone can upload member photos" ON storage.objects;
DROP POLICY IF EXISTS "public read member photos" ON storage.objects;
DROP POLICY IF EXISTS "anyone can read member photos" ON storage.objects;
DROP POLICY IF EXISTS "public can read member photos" ON storage.objects;
DROP POLICY IF EXISTS "Public read member photos" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload member photos" ON storage.objects;
