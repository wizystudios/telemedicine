CREATE TABLE public.insurer_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  insurance_id uuid NOT NULL REFERENCES public.insurance_providers(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, insurance_id)
);
GRANT SELECT ON public.insurer_members TO authenticated;
GRANT ALL ON public.insurer_members TO service_role;
ALTER TABLE public.insurer_members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own or admin read" ON public.insurer_members FOR SELECT TO authenticated
USING (user_id = auth.uid() OR public.is_admin_or_super_admin(auth.uid()));

CREATE TABLE public.insurance_claims (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  appointment_id uuid NOT NULL UNIQUE REFERENCES public.appointments(id) ON DELETE CASCADE,
  insurance_id uuid NOT NULL REFERENCES public.insurance_providers(id),
  org_type text NOT NULL,
  org_id uuid NOT NULL,
  patient_id uuid,
  amount numeric NOT NULL DEFAULT 0,
  policy_number text,
  invoice_note text,
  status text NOT NULL DEFAULT 'submitted',
  review_note text,
  submitted_by uuid,
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.insurance_claims TO authenticated;
GRANT ALL ON public.insurance_claims TO service_role;
ALTER TABLE public.insurance_claims ENABLE ROW LEVEL SECURITY;
CREATE POLICY "claims read" ON public.insurance_claims FOR SELECT TO authenticated USING (
  public.owns_org(org_type, org_id) OR patient_id = auth.uid()
  OR EXISTS (SELECT 1 FROM public.insurer_members m WHERE m.user_id=auth.uid() AND m.insurance_id=insurance_claims.insurance_id)
  OR public.is_admin_or_super_admin(auth.uid()));
CREATE TRIGGER trg_claims_updated BEFORE UPDATE ON public.insurance_claims FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


CREATE OR REPLACE FUNCTION public.org_insurance_bookings(_org_type text, _org_id uuid)
RETURNS TABLE(appointment_id uuid, appointment_date timestamptz, patient_name text, doctor_name text, fee numeric, insurance_id uuid, insurance_name text, payment_status text, claim_status text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
BEGIN
  IF NOT public.owns_org(_org_type,_org_id) AND NOT public.is_admin_or_super_admin(auth.uid()) THEN RAISE EXCEPTION 'Not allowed'; END IF;
  RETURN QUERY SELECT a.id, a.appointment_date,
    trim(coalesce(pp.first_name,'')||' '||coalesce(pp.last_name,'')),
    trim(coalesce(dd.first_name,'')||' '||coalesce(dd.last_name,'')),
    a.fee, a.insurance_id, ip.name, a.payment_status, c.status
  FROM public.appointments a
  JOIN public.doctor_profiles dp ON dp.user_id=a.doctor_id
  LEFT JOIN public.profiles pp ON pp.id=a.patient_id
  LEFT JOIN public.profiles dd ON dd.id=a.doctor_id
  LEFT JOIN public.insurance_providers ip ON ip.id=a.insurance_id
  LEFT JOIN public.insurance_claims c ON c.appointment_id=a.id
  WHERE a.insurance_id IS NOT NULL AND a.status NOT IN ('cancelled','rejected')
    AND ((_org_type='hospital' AND dp.hospital_id=_org_id) OR (_org_type='polyclinic' AND dp.polyclinic_id=_org_id))
  ORDER BY a.appointment_date DESC;
END $$;

CREATE OR REPLACE FUNCTION public.submit_insurance_claim(_appointment_id uuid, _org_type text, _org_id uuid, _policy_number text, _note text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE a record; _id uuid;
BEGIN
  IF NOT public.owns_org(_org_type,_org_id) THEN RAISE EXCEPTION 'Not allowed'; END IF;
  SELECT ap.* INTO a FROM public.appointments ap JOIN public.doctor_profiles dp ON dp.user_id=ap.doctor_id
   WHERE ap.id=_appointment_id AND ap.insurance_id IS NOT NULL
     AND ((_org_type='hospital' AND dp.hospital_id=_org_id) OR (_org_type='polyclinic' AND dp.polyclinic_id=_org_id));
  IF NOT FOUND THEN RAISE EXCEPTION 'Booking not found for this organization'; END IF;
  INSERT INTO public.insurance_claims(appointment_id, insurance_id, org_type, org_id, patient_id, amount, policy_number, invoice_note, submitted_by)
  VALUES (a.id, a.insurance_id, _org_type, _org_id, a.patient_id, coalesce(a.fee,0), nullif(trim(_policy_number),''), nullif(trim(_note),''), auth.uid())
  ON CONFLICT (appointment_id) DO UPDATE SET status='submitted', policy_number=EXCLUDED.policy_number, invoice_note=EXCLUDED.invoice_note, review_note=NULL, reviewed_at=NULL
  WHERE insurance_claims.status='rejected'
  RETURNING id INTO _id;
  IF _id IS NULL THEN RAISE EXCEPTION 'Claim already submitted'; END IF;
  UPDATE public.appointments SET payment_status='claim_submitted' WHERE id=a.id;
  RETURN _id;
END $$;

CREATE OR REPLACE FUNCTION public.insurer_claims()
RETURNS TABLE(id uuid, created_at timestamptz, status text, amount numeric, policy_number text, invoice_note text, review_note text, insurance_name text, org_name text, patient_name text, appointment_date timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT c.id, c.created_at, c.status, c.amount, c.policy_number, c.invoice_note, c.review_note, ip.name,
    coalesce(h.name, pc.name),
    trim(coalesce(p.first_name,'')||' '||coalesce(p.last_name,'')), a.appointment_date
  FROM public.insurance_claims c
  JOIN public.insurance_providers ip ON ip.id=c.insurance_id
  JOIN public.appointments a ON a.id=c.appointment_id
  LEFT JOIN public.hospitals h ON c.org_type='hospital' AND h.id=c.org_id
  LEFT JOIN public.polyclinics pc ON c.org_type='polyclinic' AND pc.id=c.org_id
  LEFT JOIN public.profiles p ON p.id=c.patient_id
  WHERE public.is_admin_or_super_admin(auth.uid())
     OR EXISTS (SELECT 1 FROM public.insurer_members m WHERE m.user_id=auth.uid() AND m.insurance_id=c.insurance_id)
  ORDER BY c.created_at DESC;
$$;

CREATE OR REPLACE FUNCTION public.insurer_review_claim(_claim_id uuid, _approve boolean, _note text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE c record;
BEGIN
  SELECT * INTO c FROM public.insurance_claims WHERE id=_claim_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Claim not found'; END IF;
  IF NOT (public.is_admin_or_super_admin(auth.uid()) OR EXISTS (SELECT 1 FROM public.insurer_members m WHERE m.user_id=auth.uid() AND m.insurance_id=c.insurance_id)) THEN
    RAISE EXCEPTION 'Not allowed'; END IF;
  IF c.status <> 'submitted' THEN RAISE EXCEPTION 'Claim already reviewed'; END IF;
  UPDATE public.insurance_claims SET status=CASE WHEN _approve THEN 'approved' ELSE 'rejected' END,
    review_note=nullif(trim(_note),''), reviewed_by=auth.uid(), reviewed_at=now() WHERE id=_claim_id;
  UPDATE public.appointments SET payment_status=CASE WHEN _approve THEN 'paid' ELSE 'claim_rejected' END WHERE id=c.appointment_id;
END $$;

CREATE OR REPLACE FUNCTION public.am_i_insurer()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT EXISTS (SELECT 1 FROM public.insurer_members WHERE user_id=auth.uid()) OR public.is_admin_or_super_admin(auth.uid());
$$;

CREATE OR REPLACE FUNCTION public.admin_link_insurer(_email text, _insurance_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE _u uuid;
BEGIN
  IF NOT public.is_admin_or_super_admin(auth.uid()) THEN RAISE EXCEPTION 'Not allowed'; END IF;
  SELECT id INTO _u FROM public.profiles WHERE lower(email)=lower(trim(_email));
  IF _u IS NULL THEN RAISE EXCEPTION 'User not found'; END IF;
  INSERT INTO public.insurer_members(user_id, insurance_id) VALUES (_u,_insurance_id) ON CONFLICT DO NOTHING;
END $$;

CREATE OR REPLACE FUNCTION public.admin_seed_demo_activity()
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE _pat uuid; _ph uuid; _lab uuid; _svc record; _doc2 uuid; _n int := 0;
BEGIN
  IF NOT public.is_admin_or_super_admin(auth.uid()) THEN RAISE EXCEPTION 'Not allowed'; END IF;
  SELECT id INTO _pat FROM public.profiles WHERE email='demo.patient@telemed.test';
  SELECT id INTO _ph FROM public.pharmacies WHERE name='Upendo Demo Pharmacy' LIMIT 1;
  SELECT id INTO _lab FROM public.laboratories WHERE name='Afya Demo Laboratory' LIMIT 1;
  SELECT id INTO _doc2 FROM public.profiles WHERE email='demo.doctor2@telemed.test';
  IF _pat IS NULL THEN RAISE EXCEPTION 'Run demo seed first'; END IF;
  IF _ph IS NOT NULL THEN
    INSERT INTO public.pharmacy_orders(patient_id, pharmacy_id, medicine_name, quantity, total_price, status, fulfillment_type)
    VALUES (_pat,_ph,'Paracetamol 500mg',2,6000,'pending','pickup'); _n:=_n+1;
  END IF;
  IF _lab IS NOT NULL THEN
    SELECT id, name INTO _svc FROM public.laboratory_services WHERE laboratory_id=_lab ORDER BY price NULLS LAST LIMIT 1;
    INSERT INTO public.lab_bookings(patient_id, laboratory_id, service_id, test_name, booking_date, status)
    VALUES (_pat,_lab,_svc.id,coalesce(_svc.name,'Kipimo cha damu'),now()+interval '1 day','pending'); _n:=_n+1;
  END IF;
  IF _doc2 IS NOT NULL THEN
    INSERT INTO public.appointments(patient_id, doctor_id, appointment_date, status, consultation_type, symptoms, fee, payment_status, duration_minutes, notes)
    VALUES (_pat,_doc2, date_trunc('hour', now()) + interval '2 days' + (floor(random()*8)::int * interval '30 minutes'),'scheduled','in_person','Ukaguzi wa kawaida',20000,'paid',30,'Malipo: taslimu (mfano)'); _n:=_n+1;
  END IF;
  RETURN jsonb_build_object('created',_n);
END $$;