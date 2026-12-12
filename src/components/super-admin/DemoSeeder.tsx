import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function DemoSeeder() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<any>(null);

  const run = async () => {
    setBusy(true);
    setResult(null);
    try {
    const { data, error } = await supabase.rpc('admin_seed_demo_data' as any);
    if (error) throw error;
    const fac = await supabase.rpc('admin_seed_demo_facilities' as any);
    if (fac.error) throw fac.error;
    const activity = await supabase.rpc('admin_seed_demo_activity' as any);
    if (activity.error) throw activity.error;
    const directory = await supabase.rpc('admin_backfill_directory' as any, { _dry_run: false });
    if (directory.error) throw directory.error;
    setResult({ ...data, activity: activity.data });
    toast({ title: 'Imekamilika', description: 'Hospitali, kliniki, famasi, maabara, madaktari na miadi ya mfano viko tayari.' });
    } catch (error) {
      toast({ title: 'Imeshindwa', description: error instanceof Error ? error.message : (error as { message?: string })?.message || 'Jaribu tena.', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const creds = result?.credentials;

  return (
    <div className="space-y-4">
      <Card className="rounded-3xl p-5 border-0 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="h-11 w-11 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm">Jaza data ya mfano</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Huunda hospitali, kliniki, famasi, maabara, madaktari waliothibitishwa wenye ratiba,
              mgonjwa wa mfano na miadi ili chati na orodha zionekane mara moja.
            </p>
          </div>
        </div>
        <Button className="w-full rounded-2xl mt-4" disabled={busy} onClick={run}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Unda data ya mfano'}
        </Button>
        <p className="text-[11px] text-muted-foreground mt-2">
          Kila bonyezo huongeza shughuli mpya za mfano; mashirika hayarudiwi.
        </p>
      </Card>

      {result && <p role="status" className="text-sm text-primary">Hospitali, kliniki, famasi, maabara na madaktari wa mfano wako tayari.</p>}

      {creds && (
        <Card className="rounded-3xl p-4 border-0 shadow-sm space-y-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <p className="text-sm font-semibold">Akaunti za mfano</p>
          </div>
          <div className="text-xs text-muted-foreground space-y-1">
            <p>Mmiliki: {creds.owner}</p>
            <p>Daktari: {creds.doctor}</p>
            <p>Mgonjwa: {creds.patient}</p>
            <p>Nenosiri: {creds.password}</p>
          </div>
        </Card>
      )}
    </div>
  );
}
