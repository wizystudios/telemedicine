DO $$ DECLARE def text; BEGIN
 SELECT pg_get_functiondef('public.submit_insurance_claim(uuid,text,uuid,text,text)'::regprocedure) INTO def;
 def:=replace(def, 'IF NOT public.owns_org(_org_type,_org_id)', 'IF nullif(trim(_policy_number),'''') IS NULL THEN RAISE EXCEPTION ''Policy number required''; END IF; IF NOT public.owns_org(_org_type,_org_id)');
 def:=replace(def,'IF NOT FOUND THEN RAISE EXCEPTION ''Booking not found for this organization''; END IF;', 'IF NOT FOUND THEN RAISE EXCEPTION ''Booking not found for this organization''; END IF; IF a.status IN (''cancelled'',''rejected'') THEN RAISE EXCEPTION ''Booking cancelled''; END IF;');
 EXECUTE def;
END $$;
CREATE OR REPLACE FUNCTION public.guard_patient_booking_payment() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE actual_fee numeric;
BEGIN
 IF auth.uid() IS NOT NULL AND NEW.patient_id=auth.uid() AND NOT public.is_admin_or_super_admin(auth.uid()) THEN
  IF TG_OP='INSERT' THEN
   SELECT consultation_fee INTO actual_fee FROM public.doctor_profiles WHERE user_id=NEW.doctor_id AND is_verified=true;
   IF NOT FOUND THEN RAISE EXCEPTION 'Verified doctor required'; END IF;
   NEW.fee:=coalesce(actual_fee,0);
   IF coalesce(NEW.payment_status,'pending') NOT IN ('pending','paid') OR (NEW.payment_status='paid' AND (NEW.fee>0 OR NEW.insurance_id IS NOT NULL)) THEN RAISE EXCEPTION 'Payment confirmation required'; END IF;
  ELSE
   IF NEW.fee IS DISTINCT FROM OLD.fee THEN RAISE EXCEPTION 'Consultation price cannot be changed'; END IF;
   IF NEW.payment_status IS DISTINCT FROM OLD.payment_status AND NOT EXISTS(SELECT 1 FROM public.insurance_claims c WHERE c.appointment_id=NEW.id AND c.reviewed_by=auth.uid() AND ((NEW.payment_status='insurance_approved' AND c.status='approved') OR (NEW.payment_status='claim_rejected' AND c.status='rejected'))) THEN RAISE EXCEPTION 'Payment confirmation required'; END IF;
  END IF;
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.guard_patient_booking_payment() FROM public,anon,authenticated;
CREATE TRIGGER guard_patient_booking_payment BEFORE INSERT OR UPDATE ON public.appointments FOR EACH ROW EXECUTE FUNCTION public.guard_patient_booking_payment();