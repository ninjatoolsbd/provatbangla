DROP POLICY IF EXISTS "categories public read" ON public.categories;
CREATE POLICY "categories public read" ON public.categories
  FOR SELECT
  TO anon, authenticated
  USING (is_active);