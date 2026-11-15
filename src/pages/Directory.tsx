import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { addDays, format } from 'date-fns';
import { supabase } from '@/integrations/supabase/client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, Search, MapPin } from 'lucide-react';

type Kind = 'doctors' | 'hospitals' | 'polyclinics' | 'pharmacies' | 'laboratories';
const KINDS: { v: Kind; l: string }[] = [
  { v: 'doctors', l: 'Madaktari' }, { v: 'hospitals', l: 'Hospitali' }, { v: 'polyclinics', l: 'Kliniki' },
  { v: 'pharmacies', l: 'Famasi' }, { v: 'laboratories', l: 'Maabara' },
];
const PROFILE: Record<Kind, string> = {
  doctors: '/doctor-profile/', hospitals: '/hospital-profile/', polyclinics: '/polyclinic-profile/',
  pharmacies: '/pharmacy-profile/', laboratories: '/laboratory-profile/',
};

function slotsFor(start: string, end: string, taken: Set<string>, isToday: boolean) {
  const out: string[] = [];
  const [sh, sm] = start.split(':').map(Number); const [eh, em] = end.split(':').map(Number);
  const now = format(new Date(), 'HH:mm');
  for (let m = sh * 60 + sm; m + 30 <= eh * 60 + em; m += 30) {
    const t = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    if (!taken.has(t) && (!isToday || t > now)) out.push(t);
  }
  return out;
}

export default function Directory() {
  const navigate = useNavigate();
  const [kind, setKind] = useState<Kind>('doctors');
  const [q, setQ] = useState('');
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(new Date(), i)), []);
  const [day, setDay] = useState(format(new Date(), 'yyyy-MM-dd'));
  const isToday = day === format(new Date(), 'yyyy-MM-dd');

  const { data: orgs = [], isLoading: lo } = useQuery({
    queryKey: ['dir', kind],
    enabled: kind !== 'doctors',
    queryFn: async () => {
      const { data, error } = await (supabase as any).from(kind).select('id, name, address, logo_url, rating').eq('is_verified', true).order('name');
      if (error) throw error;
      return data || [];
    },
  });

  const { data: docs = [], isLoading: ld } = useQuery({
    queryKey: ['dir-doctors', day],
    enabled: kind === 'doctors',
    queryFn: async () => {
      const dow = new Date(`${day}T12:00`).getDay();
      const [{ data: list }, { data: tt }] = await Promise.all([
        (supabase as any).from('public_doctors').select('*').eq('is_verified', true),
        supabase.from('doctor_timetable').select('doctor_id,start_time,end_time').eq('day_of_week', dow).eq('is_available', true),
      ]);
      const ids = (tt || []).map((t) => t.doctor_id);
      let taken: any[] = [];
      if (ids.length) {
        const { data } = await supabase.from('appointments').select('doctor_id, appointment_date').in('doctor_id', ids)
          .gte('appointment_date', new Date(`${day}T00:00`).toISOString()).lte('appointment_date', new Date(`${day}T23:59`).toISOString())
          .not('status', 'in', '(cancelled,rejected)');
        taken = data || [];
      }
      return (list || []).map((d: any) => {
        const uid = d.user_id || d.id;
        const windows = (tt || []).filter((t) => t.doctor_id === uid);
        const busy = new Set(taken.filter((a) => a.doctor_id === uid).map((a) => format(new Date(a.appointment_date), 'HH:mm')));
        const slots = windows.flatMap((w) => slotsFor(w.start_time.slice(0, 5), w.end_time.slice(0, 5), busy, day === format(new Date(), 'yyyy-MM-dd')));
        return { ...d, _uid: uid, slots: [...new Set(slots)].sort() };
      }).sort((a: any, b: any) => b.slots.length - a.slots.length);
    },
  });

  const s = q.trim().toLowerCase();
  const name = (d: any) => d.full_name || `${d.first_name ?? ''} ${d.last_name ?? ''}`.trim() || 'Daktari';
  const shownDocs = docs.filter((d: any) => !s || `${name(d)} ${d.specialty_name ?? ''} ${d.hospital_name ?? ''}`.toLowerCase().includes(s));
  const shownOrgs = orgs.filter((o: any) => !s || `${o.name} ${o.address ?? ''}`.toLowerCase().includes(s));
  const loading = kind === 'doctors' ? ld : lo;

  return (
    <div className="mx-auto max-w-3xl px-4 pt-4 pb-24 space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Saraka ya afya</h1>
        <p className="text-sm text-muted-foreground">Madaktari, hospitali, kliniki, famasi na maabara zilizothibitishwa.</p>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input className="pl-9 rounded-2xl h-11" placeholder="Tafuta jina, huduma au eneo..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {KINDS.map((k) => (
          <Button key={k.v} size="sm" variant={kind === k.v ? 'default' : 'outline'} className="rounded-2xl shrink-0" onClick={() => setKind(k.v)}>{k.l}</Button>
        ))}
      </div>
      {kind === 'doctors' && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {days.map((d) => {
            const v = format(d, 'yyyy-MM-dd');
            return (
              <button key={v} onClick={() => setDay(v)} className={`shrink-0 rounded-2xl px-3 py-2 text-center text-xs border ${day === v ? 'bg-primary text-primary-foreground border-primary' : 'border-border'}`}>
                <div>{format(d, 'EEE')}</div><div className="font-semibold">{format(d, 'd MMM')}</div>
              </button>
            );
          })}
        </div>
      )}
      {loading ? <div className="py-12 flex justify-center"><Loader2 className="h-5 w-5 animate-spin" /></div> : (
        <div className="divide-y divide-border">
          {kind === 'doctors' ? shownDocs.map((d: any) => (
            <div key={d.id} className="py-4 space-y-2">
              <button className="flex items-center gap-3 text-left w-full" onClick={() => navigate(PROFILE.doctors + d.id)}>
                <Avatar className="h-11 w-11"><AvatarImage src={d.avatar_url} /><AvatarFallback>{name(d)[0]}</AvatarFallback></Avatar>
                <div className="min-w-0">
                  <p className="font-medium truncate">Dkt. {name(d)}</p>
                  <p className="text-xs text-muted-foreground truncate">{d.specialty_name || 'Daktari'}{d.hospital_name ? ` · ${d.hospital_name}` : ''}{d.consultation_fee ? ` · TSh ${Number(d.consultation_fee).toLocaleString()}` : ''}</p>
                </div>
              </button>
              {d.slots.length ? (
                <div className="flex flex-wrap gap-2">
                  {d.slots.slice(0, 8).map((t: string) => (
                    <button key={t} onClick={() => navigate(`/book-appointment/${d.id}?date=${day}&time=${t}`)} className="rounded-2xl border border-border px-3 py-1 text-xs hover:bg-accent">{t}</button>
                  ))}
                  {d.slots.length > 8 && <span className="text-xs text-muted-foreground self-center">+{d.slots.length - 8}</span>}
                </div>
              ) : <p className="text-xs text-muted-foreground">Hana muda wazi siku hii.</p>}
            </div>
          )) : shownOrgs.map((o: any) => (
            <button key={o.id} className="py-4 flex items-center gap-3 w-full text-left" onClick={() => navigate(PROFILE[kind] + o.id)}>
              <Avatar className="h-11 w-11 rounded-2xl"><AvatarImage src={o.logo_url} /><AvatarFallback className="rounded-2xl">{o.name[0]}</AvatarFallback></Avatar>
              <div className="min-w-0">
                <p className="font-medium truncate">{o.name}</p>
                <p className="text-xs text-muted-foreground truncate flex items-center gap-1"><MapPin className="h-3 w-3" />{o.address}</p>
              </div>
            </button>
          ))}
          {!(kind === 'doctors' ? shownDocs : shownOrgs).length && <p className="text-sm text-muted-foreground text-center py-10">Hakuna matokeo.</p>}
        </div>
      )}
    </div>
  );
}
