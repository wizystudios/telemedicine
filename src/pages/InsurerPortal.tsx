import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import InsurerAccountLink from '@/components/insurance/InsurerAccountLink';
import { format } from 'date-fns';
import { Loader2, ShieldCheck } from 'lucide-react';

const TABS = [
  { v: 'submitted', l: 'Zinasubiri' },
  { v: 'approved', l: 'Zimeidhinishwa' },
  { v: 'rejected', l: 'Zimekataliwa' },
];

export default function InsurerPortal() {
  const qc = useQueryClient();
  const [tab, setTab] = useState('submitted');
  const [busy, setBusy] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const { data: allowed, isLoading: checking, isError: accessError } = useQuery({
    queryKey: ['am-i-insurer'],
    queryFn: async () => { const { data, error } = await supabase.rpc('am_i_insurer'); if (error) throw error; return data as boolean; },
  });
  const { data = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['insurer-claims'],
    enabled: !!allowed,
    queryFn: async () => {
      const { data, error } = await (supabase as any).rpc('insurer_claims');
      if (error) throw error;
      return data || [];
    },
  });
  useEffect(() => {
    if (!allowed) return;
    const ch = supabase.channel(`insurer-${Math.random().toString(36).slice(2)}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'insurance_claims' }, () => qc.invalidateQueries({ queryKey: ['insurer-claims'] }))
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'insurance_claims' }, () => qc.invalidateQueries({ queryKey: ['insurer-claims'] }))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [allowed]);

  const review = async (id: string, approve: boolean) => {
    setBusy(id);
    const { error } = await (supabase as any).rpc('insurer_review_claim', { _claim_id: id, _approve: approve, _note: notes[id] || '' });
    setBusy(null);
    if (error) return toast({ title: 'Imeshindwa', description: error.message, variant: 'destructive' });
    toast({ title: approve ? 'Dai limeidhinishwa' : 'Dai limekataliwa' });
    qc.invalidateQueries({ queryKey: ['insurer-claims'] });
  };

  if (checking) return <div className="py-20 flex justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  if (accessError) return <p role="alert" className="p-6">Imeshindwa kuangalia ruhusa / Unable to check access.</p>;
  if (!allowed) return (
    <div className="mx-auto max-w-md py-20 px-4 text-center space-y-2">
      <ShieldCheck className="h-10 w-10 mx-auto text-muted-foreground" />
      <h1 className="font-semibold">Lango la kampuni za bima</h1>
      <p className="text-sm text-muted-foreground">Akaunti yako haijaunganishwa na kampuni ya bima. Mwombe msimamizi akuunganishe.</p>
    </div>
  );

  const rows = data.filter((c: any) => c.status === tab);
  const total = data.filter((c: any) => c.status === 'approved').reduce((s: number, c: any) => s + Number(c.amount || 0), 0);
  return (
    <div className="mx-auto max-w-3xl px-4 pt-4 pb-24 space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Madai ya bima / Insurance claims</h1>
        <p className="text-sm text-muted-foreground">Kagua ankara za hospitali na kliniki. Zilizoidhinishwa: TSh {total.toLocaleString()}</p>
      </div>
      <InsurerAccountLink />
      <p className="text-xs text-muted-foreground">Bima iliyoidhinishwa ni mapato yanayodaiwa, si fedha benki / Approved insurance is receivable, not a bank deposit.</p>
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Button key={t.v} size="sm" variant={tab === t.v ? 'default' : 'outline'} className="rounded-2xl" onClick={() => setTab(t.v)}>
            {t.l} ({data.filter((c: any) => c.status === t.v).length})
          </Button>
        ))}
      </div>
      {isError ? <div role="alert"><p>Madai hayajapakia / Unable to load claims.</p><Button onClick={() => refetch()}>Jaribu tena / Retry</Button></div> : isLoading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : rows.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-10">Hakuna madai hapa.</p>
      ) : (
        <div className="divide-y divide-border rounded-3xl border border-border bg-card">
          {rows.map((c: any) => (
            <div key={c.id} className="p-4 space-y-2">
              <div className="flex justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-medium truncate">{c.org_name} · {c.insurance_name}</p>
                  <p className="text-xs text-muted-foreground">Ankara / Invoice: {c.id.slice(0, 8).toUpperCase()}</p>
                  <p className="text-xs text-muted-foreground">{c.patient_name} · Kadi: {c.policy_number || '—'} · Miadi {format(new Date(c.appointment_date), 'd MMM yyyy HH:mm')}</p>
                  {c.invoice_note && <p className="text-sm mt-1">{c.invoice_note}</p>}
                  {c.review_note && <p className="text-xs mt-1">Maoni: {c.review_note}</p>}
                </div>
                <p className="font-semibold whitespace-nowrap">TSh {Number(c.amount).toLocaleString()}</p>
              </div>
              {c.status === 'submitted' && (
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input className="rounded-2xl h-9" placeholder="Maoni (hiari)" value={notes[c.id] || ''} onChange={(e) => setNotes({ ...notes, [c.id]: e.target.value })} />
                  <Button size="sm" className="rounded-2xl" disabled={busy === c.id} onClick={() => review(c.id, true)}>Idhinisha / Approve</Button>
                  <Button size="sm" variant="outline" className="rounded-2xl" disabled={busy === c.id} onClick={() => review(c.id, false)}>Kataa / Reject</Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
