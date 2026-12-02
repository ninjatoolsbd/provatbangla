DROP POLICY IF EXISTS "polls public read" ON public.polls;
CREATE POLICY "polls public read" ON public.polls FOR SELECT TO anon, authenticated USING (is_active);