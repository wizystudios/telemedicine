import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

export default function InsurerAccountLink() {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [provider, setProvider] = useState('');
  const [busy, setBusy] = useState(false);
  const { data: admin } = useQuery({ queryKey: ['insurer-link-admin', user?.id], enabled: !!user, queryFn: async () => {
    if (!user) return false;
    const { data, error } = await supabase.rpc('is_admin_or_super_admin', { _user_id: user.id });
    if (error) throw error;
    return data;
  }});
  const { data: providers = [] } = useQuery({ queryKey: ['insurer-link-providers'], enabled: !!admin, queryFn: async () => {
    const { data, error } = await supabase.from('insurance_providers').select('id,name').eq('is_active', true).order('name');
    if (error) throw error;
    return data || [];
  }});
  if (!admin) return null;
  const link = async () => {
    setBusy(true);
    const { error } = await supabase.rpc('admin_link_insurer', { _email: email.trim(), _insurance_id: provider });
    setBusy(false);
    toast({ title: error ? 'Imeshindwa / Failed' : 'Akaunti imeunganishwa / Account linked', description: error?.message, variant: error ? 'destructive' : 'default' });
  };
  return <section className="border-y border-border py-4 space-y-3">
    <h2 className="font-medium">Unganisha afisa wa bima / Assign insurance officer</h2>
    <div className="flex flex-col sm:flex-row gap-2">
      <Input aria-label="Barua pepe ya afisa / Officer email" type="email" placeholder="Barua pepe / Email" className="rounded-2xl" value={email} onChange={e => setEmail(e.target.value)} />
      <Select value={provider} onValueChange={setProvider}><SelectTrigger className="rounded-2xl" aria-label="Kampuni ya bima / Insurer"><SelectValue placeholder="Kampuni / Insurer" /></SelectTrigger><SelectContent>{providers.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent></Select>
      <Button disabled={busy || !email || !provider} onClick={link} className="rounded-2xl">Unganisha / Link</Button>
    </div>
  </section>;
}
