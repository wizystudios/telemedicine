import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ShieldCheck, Loader2 } from 'lucide-react';

const LABEL: Record<string, string> = { submitted: 'Inasubiri bima', approved: 'Imeidhinishwa', rejected: 'Imekataliwa' };

export function OrgClaimsPanel({ orgType, orgId }: { orgType: 'hospital' | 'polyclinic'; orgId: string }) {
  const qc = useQueryClient();
  const key = ['org-claims', orgType, orgId];
  const { data = [], isLoading, isError, refetch } = useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data, error } = await (supabase as any).rpc('org_insurance_bookings', { _org_type: orgType, _org_id: orgId });
      if (error) throw error;
      return data || [];
    },
  });
  const [invoice, setInvoice] = useState<Record<string, string>>({});
  const [policy, setPolicy] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    const ch = supabase.channel(`org-claims-${orgId}-${Math.random().toString(36).slice(2)}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'insurance_claims', filter: `org_id=eq.${orgId}` }, () => qc.invalidateQueries({ queryKey: key }))
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'insurance_claims', filter: `org_id=eq.${orgId}` }, () => qc.invalidateQueries({ queryKey: key }))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [orgId]);

  const submit = async (id: string) => {
    if (!policy[id]?.trim()) return toast({ title: 'Namba ya kadi inahitajika / Policy number required', variant: 'destructive' });
    setBusy(id);
    const { error } = await (supabase as any).rpc('submit_insurance_claim', { _appointment_id: id, _org_type: orgType, _org_id: orgId, _policy_number: policy[id] || '', _note: invoice[id]?.trim() || 'Ankara ya ushauri wa daktari / Consultation invoice' });
    setBusy(null);
    if (error) return toast({ title: 'Imeshindwa kutuma ankara', description: error.message, variant: 'destructive' });
    toast({ title: 'Ankara imetumwa kwa bima' });
    qc.invalidateQueries({ queryKey: key });
  };

  if (isError) return <div role="alert"><p>Ankara hazijapakia / Unable to load invoices.</p><Button onClick={() => refetch()}>Jaribu tena / Retry</Button></div>;
  if (isLoading) return <div className="py-10 flex justify-center"><Loader2 className="h-5 w-5 animate-spin" /></div>;
  return (
    <div className="space-y-3">
      <div>
        <h3 className="font-semibold flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Madai ya bima / Insurance invoices</h3>
        <p className="text-xs text-muted-foreground">Idhini huongeza mapato yanayodaiwa, si fedha benki / Approval adds receivables, not a bank deposit.</p>
      </div>
      {data.length === 0 && <p className="text-sm text-muted-foreground py-6 text-center">Hakuna miadi ya bima bado.</p>}
      <div className="divide-y divide-border rounded-3xl border border-border bg-card">
        {data.map((r: any) => (
          <div key={r.appointment_id} className="p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-medium truncate">{r.patient_name || 'Mgonjwa'} · {r.insurance_name}</p>
              <p className="text-xs text-muted-foreground">Dkt. {r.doctor_name} · {format(new Date(r.appointment_date), 'd MMM yyyy HH:mm')} · TSh {Number(r.fee || 0).toLocaleString()}</p>
            </div>
            {r.claim_status && r.claim_status !== 'rejected' ? (
              <Badge variant={r.claim_status === 'approved' ? 'default' : 'secondary'} className="rounded-xl w-fit">{LABEL[r.claim_status]}</Badge>
            ) : (
              <div className="flex flex-wrap gap-2 items-center min-w-0">
                {r.claim_status === 'rejected' && <Badge variant="destructive" className="rounded-xl">Imekataliwa</Badge>}
                <Input placeholder="Namba ya kadi ya bima" className="h-9 rounded-2xl w-44" value={policy[r.appointment_id] || ''} onChange={(e) => setPolicy({ ...policy, [r.appointment_id]: e.target.value })} />
                <Input aria-label="Maelezo ya ankara / Invoice details" placeholder="Maelezo ya ankara / Invoice details" className="rounded-2xl" value={invoice[r.appointment_id] || ''} onChange={e => setInvoice({ ...invoice, [r.appointment_id]: e.target.value })} />
                <Button size="sm" className="rounded-2xl" disabled={busy === r.appointment_id} onClick={() => submit(r.appointment_id)}>Tuma ankara / Submit invoice</Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
