CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM public;
GRANT USAGE ON SCHEMA private TO anon,authenticated,service_role;
ALTER FUNCTION public.directory_doctor_slots(uuid,date) SET SCHEMA private;
CREATE FUNCTION public.directory_doctor_slots(_doctor_id uuid,_date date) RETURNS TABLE(slot_time text,slot_iso timestamptz) LANGUAGE sql STABLE SECURITY INVOKER SET search_path=public AS $$ SELECT * FROM private.directory_doctor_slots(_doctor_id,_date); $$;
REVOKE ALL ON FUNCTION public.directory_doctor_slots(uuid,date) FROM public;
GRANT EXECUTE ON FUNCTION public.directory_doctor_slots(uuid,date) TO anon,authenticated,service_role;