DROP POLICY IF EXISTS "Anyone can view medicines" ON public.pharmacy_medicines;
ALTER POLICY "Anyone can view polyclinics" ON public.polyclinics USING (is_verified = true);
ALTER POLICY "Anyone can view reviews" ON public.reviews USING (auth.uid() = patient_id OR auth.uid() = doctor_id OR public.is_admin_or_super_admin(auth.uid()));
CREATE OR REPLACE FUNCTION public.public_doctor_reviews(_doctor_id uuid)
RETURNS TABLE(id uuid, rating integer, review_text text, created_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
 SELECT r.id, r.rating, r.review_text, r.created_at FROM public.reviews r
 WHERE r.doctor_id = _doctor_id AND EXISTS (SELECT 1 FROM public.doctor_profiles d WHERE d.user_id = _doctor_id AND d.is_verified = true)
 ORDER BY r.created_at DESC LIMIT 1000;
$$;
REVOKE ALL ON FUNCTION public.public_doctor_reviews(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.public_doctor_reviews(uuid) TO anon, authenticated, service_role;
ALTER POLICY "Anyone can log a consent choice" ON public.cookie_consents WITH CHECK (
 necessary = true AND session_id IS NOT NULL AND length(session_id) BETWEEN 1 AND 100
 AND ((auth.uid() IS NOT NULL AND user_id = auth.uid()) OR (auth.uid() IS NULL AND user_id IS NULL))
);
DROP POLICY IF EXISTS "anyone_insert_visits" ON public.profile_visits;
REVOKE INSERT ON public.profile_visits FROM anon, authenticated;
CREATE OR REPLACE FUNCTION public.record_profile_visit(p_entity_type text, p_entity_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 IF p_entity_id IS NULL OR NOT COALESCE(CASE p_entity_type
 WHEN 'doctor' THEN EXISTS (SELECT 1 FROM public.doctor_profiles WHERE (id=p_entity_id OR user_id=p_entity_id) AND is_verified=true)
 WHEN 'hospital' THEN EXISTS (SELECT 1 FROM public.hospitals WHERE id=p_entity_id AND is_verified=true)
 WHEN 'polyclinic' THEN EXISTS (SELECT 1 FROM public.polyclinics WHERE id=p_entity_id AND is_verified=true)
 WHEN 'pharmacy' THEN EXISTS (SELECT 1 FROM public.pharmacies WHERE id=p_entity_id AND is_verified=true)
 WHEN 'laboratory' THEN EXISTS (SELECT 1 FROM public.laboratories WHERE id=p_entity_id AND is_verified=true)
 ELSE false END, false) THEN
 RAISE EXCEPTION 'Provider unavailable' USING ERRCODE='22023';
 END IF;
 INSERT INTO public.profile_visits (entity_type,entity_id,visitor_id) VALUES (p_entity_type,p_entity_id,auth.uid());
END;
$$;
REVOKE ALL ON FUNCTION public.record_profile_visit(text,uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_profile_visit(text,uuid) TO anon, authenticated, service_role;