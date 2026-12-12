CREATE OR REPLACE FUNCTION public.directory_doctor_slots(_doctor_id uuid, _date date)
RETURNS TABLE(slot_time text, slot_iso timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 WITH verified AS (SELECT user_id FROM public.doctor_profiles WHERE user_id=_doctor_id AND is_verified=true), ranges AS (
 SELECT t.start_time,t.end_time FROM public.doctor_timetable t JOIN verified v ON v.user_id=t.doctor_id WHERE t.day_of_week=extract(dow from _date)::int AND t.is_available=true
 UNION SELECT a.start_time,a.end_time FROM public.doctor_availability a JOIN verified v ON v.user_id=a.doctor_id WHERE a.day_of_week=extract(dow from _date)::int AND a.is_available=true
 ), slots AS (SELECT DISTINCT generate_series(_date+r.start_time,_date+r.end_time-interval '30 minutes',interval '30 minutes') AS ts FROM ranges r)
 SELECT to_char(ts,'HH24:MI'),ts AT TIME ZONE 'Africa/Dar_es_Salaam' FROM slots s
 WHERE _date BETWEEN (now() AT TIME ZONE 'Africa/Dar_es_Salaam')::date AND (now() AT TIME ZONE 'Africa/Dar_es_Salaam')::date+90
 AND ts AT TIME ZONE 'Africa/Dar_es_Salaam'>now()
 AND NOT EXISTS(SELECT 1 FROM public.appointments a WHERE a.doctor_id=_doctor_id AND a.status IN ('scheduled','approved') AND a.appointment_date< (ts AT TIME ZONE 'Africa/Dar_es_Salaam')+interval '30 minutes' AND a.appointment_date+make_interval(mins=>coalesce(a.duration_minutes,30))>ts AT TIME ZONE 'Africa/Dar_es_Salaam') ORDER BY 2;
$$;
REVOKE ALL ON FUNCTION public.directory_doctor_slots(uuid,date) FROM public;
GRANT EXECUTE ON FUNCTION public.directory_doctor_slots(uuid,date) TO anon,authenticated,service_role;
CREATE OR REPLACE FUNCTION public.insurer_review_claim(_claim_id uuid,_approve boolean,_note text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE c record;
BEGIN
 SELECT * INTO c FROM public.insurance_claims WHERE id=_claim_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Claim not found'; END IF;
 IF auth.uid() IS NULL OR NOT (public.is_admin_or_super_admin(auth.uid()) OR EXISTS(SELECT 1 FROM public.insurer_members m WHERE m.user_id=auth.uid() AND m.insurance_id=c.insurance_id)) THEN RAISE EXCEPTION 'Not allowed'; END IF;
 IF c.status<>'submitted' THEN RAISE EXCEPTION 'Claim already reviewed'; END IF;
 IF EXISTS(SELECT 1 FROM public.appointments WHERE id=c.appointment_id AND status IN ('cancelled','rejected')) THEN RAISE EXCEPTION 'Booking cancelled'; END IF;
 UPDATE public.insurance_claims SET status=CASE WHEN _approve THEN 'approved' ELSE 'rejected' END,review_note=nullif(trim(_note),''),reviewed_by=auth.uid(),reviewed_at=now(),updated_at=now() WHERE id=_claim_id;
 UPDATE public.appointments SET payment_status=CASE WHEN _approve THEN 'insurance_approved' ELSE 'claim_rejected' END,updated_at=now() WHERE id=c.appointment_id;
END $$;
REVOKE ALL ON FUNCTION public.insurer_review_claim(uuid,boolean,text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.insurer_review_claim(uuid,boolean,text) TO authenticated,service_role;
DO $$ DECLARE def text; BEGIN
 SELECT pg_get_functiondef('public.dashboard_timeseries(text,uuid,integer)'::regprocedure) INTO def;
 def:=replace(def, 'a.payment_status=''paid'' AND a.status', 'a.payment_status IN (''paid'',''insurance_approved'') AND a.status');
 EXECUTE def;
END $$;