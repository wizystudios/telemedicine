import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { addDays, format } from 'date-fns';
import { supabase } from '@/integrations/supabase/client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, Search, MapPin, ArrowUpRight, BadgeCheck } from 'lucide-react';

type Kind = 'doctors' | 'hospitals' | 'polyclinics' | 'pharmacies' | 'laboratories';
const kinds: { value: Kind; label: string }[] = [
  { value: 'doctors', label: 'Madaktari / Doctors' }, { value: 'hospitals', label: 'Hospitali / Hospitals' },
  { value: 'pharmacies', label: 'Famasi / Pharmacies' }, { value: 'laboratories', label: 'Maabara / Labs' }, { value: 'polyclinics', label: 'Kliniki / Clinics' },
];
const profiles: Record<Kind, string> = { doctors: '/doctor-profile/', hospitals: '/hospital-profile/', pharmacies: '/pharmacy-profile/', laboratories: '/laboratory-profile/', polyclinics: '/polyclinic-profile/' };

function DoctorSlots({ doctorId, day }: { doctorId: string; day: string }) {
  const navigate = useNavigate();
  const { data = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['directory-slots', doctorId, day],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('directory_doctor_slots', { _doctor_id: doctorId, _date: day });
      if (error) throw error;
      return data || [];
    }, refetchInterval: 15000,
  });
  if (isLoading) return <Loader2 className="h-4 w-4 animate-spin" />;
  if (isError) return <Button variant="ghost" size="sm" onClick={() => refetch()}>Jaribu tena / Retry times</Button>;
  return <div className="flex flex-wrap gap-2">
    {data.slice(0, 8).map(s => <Button key={s.slot_iso} size="sm" variant="outline" className="rounded-2xl" onClick={() => navigate(`/book-appointment?doctor=${doctorId}&date=${day}&time=${s.slot_time}`)}>{s.slot_time}</Button>)}
    {data.length > 8 && <Button size="sm" variant="ghost" onClick={() => navigate(`/book-appointment?doctor=${doctorId}&date=${day}`)}>+{data.length - 8}</Button>}
    {data.length === 0 && <p className="text-xs text-muted-foreground">Hakuna muda wazi / No available slots</p>}
  </div>;
}

export default function Directory() {
  const navigate = useNavigate();
  const [kind, setKind] = useState<Kind>('doctors');
  const [search, setSearch] = useState('');
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Dar_es_Salaam' }).format(new Date());
  const [day, setDay] = useState(today);
  const days = useMemo(() => Array.from({ length: 10 }, (_, i) => format(addDays(new Date(`${today}T12:00:00`), i), 'yyyy-MM-dd')), [today]);
  const { data = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['public-directory', kind],
    queryFn: async () => {
      const rows: any[] = [];
      for (let offset = 0; ; offset += 1000) {
        const query = (supabase as any).from(kind === 'doctors' ? 'public_doctors' : kind)
          .select(kind === 'doctors' ? '*' : 'id,name,address,logo_url,is_verified').eq('is_verified', true).order('id').range(offset, offset + 999);
        const { data, error } = await query;
        if (error) throw error;
        rows.push(...(data || []));
        if (!data || data.length < 1000) break;
      }
      return rows;
    },
  });
  const name = (r: any) => kind === 'doctors' ? (r.full_name || `${r.first_name || ''} ${r.last_name || ''}`.trim()) : r.name;
  const filtered = data.filter(r => `${name(r)} ${r.specialty_name || ''} ${r.address || ''} ${r.hospital_name || ''} ${r.polyclinic_name || ''}`.toLowerCase().includes(search.trim().toLowerCase()));
  return <div className="mx-auto max-w-4xl px-4 py-6 pb-24">
    <header className="mb-6"><p className="text-sm text-primary font-medium">TeleMed</p><h1 className="text-2xl font-semibold mt-1">Saraka ya afya / Health directory</h1><p className="text-sm text-muted-foreground mt-2">Huduma zilizothibitishwa / Verified healthcare providers</p></header>
    <div className="relative mb-4"><Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" /><Input aria-label="Tafuta / Search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Tafuta jina au eneo / Search name or location" className="pl-10 rounded-2xl h-11" /></div>
    <div className="flex flex-wrap gap-2 mb-5">{kinds.map(k => <Button key={k.value} variant={kind === k.value ? 'default' : 'outline'} className="rounded-2xl" onClick={() => setKind(k.value)}>{k.label}</Button>)}</div>
    {kind === 'doctors' && <div className="flex gap-2 overflow-x-auto pb-3 mb-3">{days.map(d => <Button key={d} variant={day === d ? 'default' : 'outline'} className="rounded-2xl shrink-0" onClick={() => setDay(d)}>{format(new Date(`${d}T12:00`), 'EEE d MMM')}</Button>)}</div>}
    {isLoading ? <Loader2 className="mx-auto my-12 animate-spin" /> : isError ? <div role="alert" className="py-8"><p>Haijapakia / Unable to load providers.</p><Button variant="outline" onClick={() => refetch()}>Jaribu tena / Retry</Button></div> : <div className="divide-y divide-border">
      {filtered.map(r => <article key={r.id} className="py-5 space-y-3">
        <div className="flex items-center gap-3"><Avatar className="h-12 w-12"><AvatarImage src={r.avatar_url || r.logo_url} /><AvatarFallback>{name(r)?.[0] || 'T'}</AvatarFallback></Avatar><div className="min-w-0 flex-1"><h2 className="font-semibold break-words">{kind === 'doctors' ? 'Dkt. ' : ''}{name(r)} <BadgeCheck className="inline h-4 w-4 text-primary" /></h2><p className="text-sm text-muted-foreground break-words">{kind === 'doctors' ? [r.specialty_name, r.hospital_name || r.polyclinic_name].filter(Boolean).join(' · ') : r.address}</p>{kind === 'doctors' && <p className="text-sm text-primary">TSh {Number(r.consultation_fee || 0).toLocaleString()}</p>}</div><Button variant="ghost" size="icon" aria-label={`Angalia / View ${name(r)}`} onClick={() => navigate(profiles[kind] + r.id)}><ArrowUpRight className="h-5 w-5" /></Button></div>
        {kind === 'doctors' && <DoctorSlots doctorId={r.user_id || r.id} day={day} />}
      </article>)}
      {!filtered.length && <p className="py-12 text-center text-muted-foreground">Hakuna matokeo / No matching providers</p>}
    </div>}
  </div>;
}
