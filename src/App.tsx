import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  home: <><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/></>,
  tasks: <><rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8 12 3 3 5-6"/></>,
  notes: <><rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 7h4m-4 5h4m-4 5h4m6-9h4m-4 4h4"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  habit: <path d="M12 22c4 0 7-3 7-7 0-4-2-6-4-8 0 3-2 4-2 4C14 6 10 2 10 2c0 4-5 7-5 13 0 4 3 7 7 7Zm0 0c-2 0-3-2-3-3 0-2 2-3 3-5 1 2 3 3 3 5 0 1-1 3-3 3Z"/>,
  focus: <><circle cx="12" cy="13" r="8"/><path d="M10 2h4m-2 7v4l2 2m4-9 2 2"/></>,
  goals: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
  wallet: <><path d="M20 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h14a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V7m18 6h-5a2 2 0 0 0 0 4h5"/><path d="M16 15h.01"/></>,
  bell: <><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/></>,
  chart: <path d="M4 4v16h16M8 16v-4m5 4V7m5 9v-6"/>,
  bookmark: <path d="M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4z"/>,
  settings: <><path d="m10 3-.7 2.4-2 .9-2.2-.9-2 3.5 1.8 1.5v2.3L3 14.3l2.1 3.6 2.2-.9 2 .9.7 2.1h4l.7-2.1 2-.9 2.2.9 2.1-3.6-1.9-1.6v-2.3L21 9l-2-3.6-2.3.9-2-.9L14 3z"/><circle cx="12" cy="11.5" r="3"/></>,
  help: <><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01"/></>,
  search: <><circle cx="10.7" cy="10.7" r="6.2"/><path d="m16 16 4 4"/></>,
  plus: <path d="M12 5v14M5 12h14"/>, arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>, down: <path d="m6 9 6 6 6-6"/>, left: <path d="m15 6-6 6 6 6"/>, right: <path d="m9 6 6 6-6 6"/>,
  panel: <><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/></>,
  check: <path d="m5 12 5 5L20 7"/>, close: <path d="m6 6 12 12M18 6 6 18"/>,
  spark: <path d="M12 2c1 6 3 8 9 10-6 1-8 3-9 10-1-7-3-9-9-10 6-2 8-4 9-10Z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>,
  dots: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
}
function Icon({ name, size = 19 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name] || paths.spark}</svg>
}
function Flower() {
  return <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true">{Array.from({length: 6}, (_, i) => <ellipse key={i} cx="20" cy="10" rx="5.6" ry="7" fill={i % 2 ? '#a88af4' : '#8056df'} transform={`rotate(${i * 60} 20 20)`}/>)}<circle cx="20" cy="20" r="4.4" fill="#fff4d9"/></svg>
}
const nav = [
  ['RUANG KERJA', ['home','Dasbor'], ['tasks','Tugas Saya'], ['notes','Catatan & Buku'], ['calendar','Kalender & Perencana'], ['clock','Blok Waktu']],
  ['PENGEMBANGAN DIRI', ['habit','Pelacak Kebiasaan'], ['focus','Fokus & Pomodoro'], ['goals','Tujuan & Pencapaian']],
  ['PENGELOLAAN PRIBADI', ['wallet','Keuangan'], ['bell','Pusat Pengingat'], ['chart','Tinjauan Tahunan'], ['bookmark','Pustaka Sumber']],
] as const
const titles: Record<string,string> = Object.fromEntries([...nav.flatMap(g => g.slice(1) as readonly (readonly string[])[]), ['settings','Pengaturan'], ['help','Bantuan & Dukungan'], ['profile','Profil Saya']])
const pastel = ['bg-[#eee6ff] text-[#6142a8]', 'bg-[#e3eeff] text-[#31558e]', 'bg-[#e0f4e9] text-[#246746]', 'bg-[#fff0d6] text-[#82571f]', 'bg-[#ffe7f0] text-[#96395e]', 'bg-[#fae9de] text-[#844a32]']
const fills = ['#a587ec','#82a7eb','#69ac8b','#e1a954','#e291b6','#d59477']
const card = 'rounded-2xl border border-line bg-white shadow-[0_3px_12px_#36295e06]'
const muted = 'text-muted'
const field = 'min-h-11 w-full rounded-xl border border-line bg-canvas px-3 py-2 text-ink'
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
const shift = (day: string, by: number) => { const d = new Date(`${day}T12:00`); d.setDate(d.getDate()+by); return iso(d) }
const today = iso(new Date())
const dateLabel = (day: string, opts: Intl.DateTimeFormatOptions = {day:'numeric',month:'long'}) => day ? new Date(`${day}T12:00`).toLocaleDateString('id-ID', opts) : 'Tanpa tanggal'
const money = (n: number) => `Rp ${n.toLocaleString('id-ID')}`
const id = () => crypto.randomUUID()
const statuses = ['Belum dimulai', 'Sedang dikerjakan', 'Selesai', 'Diarsipkan']
const priorities = ['Rendah','Sedang','Tinggi','Mendesak']
const books = ['Catatan Sekolah', 'Jurnal Pribadi', 'Catatan Pemrograman', 'Ide Proyek', 'Catatan Bacaan']
const templates = ['Catatan Belajar','Notulen Rapat','Jurnal Harian','Catatan Bacaan','Rencana Proyek','Curah Ide']
type Kind = 'tasks'|'notes'|'calendar'|'clock'|'habit'|'goals'|'wallet'|'bell'|'bookmark'
type Entry = { id: string; title: string; desc: string; date: string; time: string; end: string; category: string; priority: string; status: string; repeat: string; progress: number; amount: number; checks: string[]; list: string[]; done: string[]; pinned?: boolean; favorite?: boolean; html?: string; tag?: string; updated?: string; actual?: number; interval?: number }
const make = (title: string, patch: Partial<Entry> = {}): Entry => ({ id:id(), title, desc:'', date:today, time:'09:00', end:'10:00', category:'Pribadi', priority:'Sedang', status:statuses[0], repeat:'Tidak berulang', progress:0, amount:0, checks:[], list:[], done:[], ...patch })
const habitDates = (n: number) => Array.from({length:n},(_,i)=>shift(today,-i-1))
const seed: Record<Kind, Entry[]> = {
  tasks: [
    make('Selesaikan desain presentasi',{desc:'Rapikan slide dan tambahkan referensi visual.',category:'Kuliah',priority:'Tinggi',status:statuses[1],list:['Susun kerangka','Tambahkan ilustrasi','Tinjau ulang'],done:['Susun kerangka'],progress:33}),
    make('Kirim draf proyek ke tim',{desc:'Bagikan draf awal untuk mendapat masukan.',category:'Pekerjaan',priority:'Mendesak',date:shift(today,1)}),
    make('Baca bab 4 — Psikologi Kognitif',{category:'Kuliah',priority:'Sedang',date:shift(today,2),status:statuses[1]}),
    make('Atur anggaran mingguan',{category:'Pribadi',priority:'Rendah',date:shift(today,3)}),
    ...['Susun agenda minggu ini','Kirim catatan rapat','Rapikan folder proyek','Tinjau rencana belajar','Perbarui portofolio','Catat pengeluaran','Rencanakan bahan bacaan','Balas surel tim'].map((s,i)=>make(s,{status:statuses[2],progress:100,date:i<2?today:shift(today,-(i-1))})),
  ],
  notes: [
    make('Ide untuk proyek portofolio',{category:'Ide Proyek',desc:'Desain / Portofolio',tag:'Desain',pinned:true, html:'<h2>Konsep awal</h2><p>Bangun portofolio yang menceritakan proses, bukan hanya hasil akhir.</p><ul><li>Pilih tiga proyek utama.</li><li>Tulis studi kasus singkat untuk setiap proyek.</li></ul>'}),
    make('Dasar Psikologi Kognitif',{category:'Catatan Sekolah',desc:'Kuliah / Psikologi',tag:'Kuliah',html:'<p>Perhatian, ingatan, dan persepsi adalah tiga topik utama minggu ini.</p>'}),
    make('Jurnal minggu ini',{category:'Jurnal Pribadi',favorite:true,html:'<p>Minggu ini aku ingin menyisakan lebih banyak waktu untuk membaca dan beristirahat.</p>'}),
    make('Referensi React',{category:'Catatan Pemrograman',html:'<p>Catat pola komponen yang bisa digunakan kembali.</p>'}),
  ],
  calendar: [
    make('Belajar mandiri',{time:'09:00',end:'10:30',category:'Belajar'}),
    make('Diskusi proyek tim',{time:'11:00',end:'12:00',category:'Pekerjaan'}),
    make('Istirahat & makan siang',{time:'12:30',end:'13:30',category:'Istirahat'}),
    make('Olahraga sore',{time:'16:30',end:'17:30',category:'Olahraga'}),
    make('Tinjau rencana mingguan',{time:'10:00',date:shift(today,2),category:'Pribadi',repeat:'Mingguan'}),
  ],
  clock: [
    make('Tidur',{time:'00:00',end:'06:00',category:'Tidur',actual:360}),
    make('Fokus belajar',{time:'09:00',end:'10:30',category:'Belajar',actual:75}),
    make('Istirahat',{time:'12:30',end:'13:30',category:'Istirahat',actual:60}),
    make('Olahraga',{time:'16:30',end:'17:30',category:'Olahraga'}),
  ],
  habit: [
    make('Minum 8 gelas air',{category:'Kesehatan',checks:[today,...habitDates(6)],repeat:'Harian'}),
    make('Baca 10 halaman',{category:'Belajar',checks:[today,...habitDates(3)],repeat:'Harian'}),
    make('Olahraga 30 menit',{category:'Kesehatan',checks:habitDates(2),repeat:'Harian'}),
    make('Tulis jurnal malam',{category:'Pribadi',checks:habitDates(1),repeat:'Harian'}),
  ],
  goals: [
    make('Selesaikan portofolio desain',{date:shift(today,35),category:'Karier',progress:65,repeat:'Bulanan',list:['Riset referensi','Tulis studi kasus','Publikasikan']}),
    make('Dana darurat Rp 5 juta',{date:shift(today,80),category:'Keuangan',progress:42,repeat:'Tahunan'}),
    make('Baca 12 buku tahun ini',{date:shift(today,120),category:'Belajar',progress:50,repeat:'Tahunan'}),
  ],
  wallet: [
    make('Proyek desain lepas',{category:'Lainnya',status:'Pemasukan',amount:3500000}),
    make('Uang saku bulanan',{category:'Lainnya',status:'Pemasukan',amount:1250000,repeat:'Bulanan'}),
    make('Belanja kebutuhan',{category:'Belanja',status:'Pengeluaran',amount:410000}),
    make('Makan & kopi',{category:'Makanan',status:'Pengeluaran',amount:275000}),
    make('Transportasi',{category:'Transportasi',status:'Pengeluaran',amount:145000}),
    make('Langganan musik',{category:'Langganan',status:'Pengeluaran',amount:70000,repeat:'Bulanan'}),
    make('Tabungan darurat',{category:'Tabungan',status:'Pengeluaran',amount:400000}),
  ],
  bell: [
    make('Kumpulkan presentasi',{desc:'Unggah slide ke kelas sebelum sore.',category:'Tenggat tugas',priority:'Tinggi',time:'15:00'}),
    make('Isi jurnal malam',{category:'Kebiasaan',time:'21:00',repeat:'Harian'}),
    make('Bayar langganan internet',{desc:'Tagihan bulanan.',category:'Pembayaran',date:shift(today,3),time:'10:00',repeat:'Bulanan'}),
    make('Tinjau agenda kemarin',{date:shift(today,-1),status:'Selesai',category:'Pribadi'}),
  ],
  bookmark: [
    make('Dokumentasi React',{category:'Belajar',desc:'https://react.dev',tag:'Pemrograman'}),
    make('Panduan desain aksesibel',{category:'Referensi',desc:'https://www.w3.org/WAI/',tag:'Desain'}),
    make('Daftar bacaan digital',{category:'Bacaan',desc:'https://www.gutenberg.org',tag:'Buku'}),
  ],
}
const categories: Record<Kind,string[]> = {
  tasks:['Pribadi','Kuliah','Pekerjaan','Proyek'], notes:books, calendar:['Belajar','Pekerjaan','Sekolah','Istirahat','Olahraga','Pribadi','Tidur'],
  clock:['Belajar','Pekerjaan','Sekolah','Istirahat','Olahraga','Pribadi','Tidur'], habit:['Pribadi','Kesehatan','Belajar','Pekerjaan'], goals:['Pribadi','Karier','Belajar','Keuangan'],
  wallet:['Makanan','Pendidikan','Transportasi','Hiburan','Belanja','Tabungan','Langganan','Lainnya'],
  bell:['Pribadi','Tenggat tugas','Acara','Kebiasaan','Pembayaran','Ulang tahun'], bookmark:['Belajar','Bacaan','Tontonan','Referensi'],
}
const itemNames: Record<Kind,string> = {tasks:'Tugas',notes:'Catatan',calendar:'Acara',clock:'Blok Waktu',habit:'Kebiasaan',goals:'Tujuan',wallet:'Transaksi',bell:'Pengingat',bookmark:'Sumber'}
const matches = (e: Entry, q: string) => [e.title,e.desc,e.category,e.tag,e.html].some(v=>v?.toLowerCase().includes(q.toLowerCase()))
const pct = (n: number, total: number) => total ? Math.round(n / total * 100) : 0
const minutes = (time: string) => { const [h,m] = time.split(':').map(Number); return h*60+m }
const hours = (n: number) => `${Math.floor(n/60)} j ${n%60} m`
const timeText = (n: number) => `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`
const tone = (name: string) => ['Belajar','Pekerjaan','Istirahat','Sekolah','Olahraga','Pribadi','Tidur'].includes(name) ? ({Belajar:0,Pekerjaan:1,Istirahat:3,Sekolah:1,Olahraga:2,Pribadi:4,Tidur:5}[name] ?? 0) : 0
function streak(checks: string[], best = false) {
  let day = checks.includes(today) ? today : shift(today,-1), n = 0
  if (!best) { while(checks.includes(day)) { n++; day=shift(day,-1) } return n }
  let max = 0; for(const d of checks) { let cursor = d; let run = 0; while(checks.includes(cursor)){run++;cursor=shift(cursor,-1)} max=Math.max(max,run) } return max
}
function occurs(e: Entry, day: string) {
  if (e.date === day) return true
  if (day < e.date) return false
  const a = new Date(`${e.date}T12:00`), b = new Date(`${day}T12:00`)
  return e.repeat === 'Harian' || (e.repeat === 'Mingguan' && a.getDay() === b.getDay()) || (e.repeat === 'Bulanan' && a.getDate() === b.getDate()) || (e.repeat === 'Tahunan' && e.date.slice(5) === day.slice(5)) || (e.repeat === 'Khusus' && Math.round((b.getTime()-a.getTime())/86400000)%(e.interval||2)===0)
}
function Button({ children, onClick, primary, icon, label, disabled }: { children?: ReactNode; onClick?: ()=>void; primary?: boolean; icon?: string; label?: string; disabled?: boolean }) {
  return <button type={onClick ? 'button' : 'submit'} aria-label={label} title={label} disabled={disabled} onClick={onClick} className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold transition disabled:opacity-50 ${primary ? 'bg-brand text-white hover:bg-[#5334a8] shadow-[0_3px_8px_#6545c430]' : 'border border-line bg-white text-ink hover:bg-[#f4efff]'}`}>{icon && <Icon name={icon} size={17}/ >}{children}</button>
}
function LinkButton({ children, onClick }: { children:ReactNode; onClick:()=>void }) {
  return <button type="button" onClick={onClick} className="inline-flex min-h-11 items-center gap-1 rounded-md text-sm font-bold text-brand hover:underline">{children}<Icon name="arrow" size={16}/></button>
}
function Badge({ children, color=0 }: { children:ReactNode; color?:number }) { return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${pastel[color]}`}>{children}</span> }
function TileIcon({ name, color=0 }: { name:string; color?:number }) { return <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${pastel[color]}`}><Icon name={name} size={20}/></span> }
function Progress({ value, color=fills[0] }: { value:number; color?:string }) { return <div role="progressbar" aria-label="Kemajuan" aria-valuenow={value} className="h-2 overflow-hidden rounded-full bg-[#f0ecf7]"><div className="h-full rounded-full transition-all" style={{width:`${Math.min(100,Math.max(value,0))}%`,background:color}}/></div> }
function Ring({ value, color=fills[0] }: { value:number; color?:string }) { return <div className="relative grid size-[136px] shrink-0 place-items-center"><svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="#f0eafa" strokeWidth="10"/><circle cx="60" cy="60" r="50" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDasharray={`${Math.max(0,value)*3.142} 314.2`}/></svg><div className="text-center"><strong className="text-[29px] font-extrabold tracking-tight">{value}%</strong><div className="text-sm text-muted">Tercapai</div></div></div> }
function Panel({ title, sub, action, children, className='' }: {title:string; sub?:string; action?:ReactNode; children:ReactNode; className?:string}) { return <section className={`${card} min-w-0 p-5 ${className}`}><div className="mb-4 flex min-h-9 flex-wrap items-center justify-between gap-x-3 gap-y-1"><div><h2 className="text-base font-extrabold tracking-[-.025em]">{title}</h2>{sub && <p className="mt-1 text-sm text-muted">{sub}</p>}</div>{action}</div>{children}</section> }
function Heading({ title, sub, action }: {title:string; sub:string; action?:ReactNode}) { return <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-[30px] font-extrabold tracking-[-.04em]">{title}</h1><p className="mt-1 text-muted">{sub}</p></div>{action}</div> }
function Tabs({ items, value, set }: {items:string[];value:string;set:(s:string)=>void}) { return <div className="inline-flex max-w-full flex-wrap gap-1 rounded-xl bg-[#f0ecf7] p-1">{items.map(s=><button key={s} type="button" aria-pressed={value===s} onClick={()=>set(s)} className={`min-h-11 rounded-lg px-3 text-sm font-bold ${value===s?'bg-white text-brand shadow-sm':'text-muted hover:bg-white/60'}`}>{s}</button>)}</div> }
function Select({ values, value, onChange, label }: { values:string[];value:string;onChange:(s:string)=>void;label:string }) { return <select aria-label={label} value={value} onChange={e=>onChange(e.target.value)} className={`${field} w-auto max-w-full`}>{values.map(v=><option key={v}>{v}</option>)}</select> }
function Search({ value, set, placeholder }: {value:string;set:(s:string)=>void;placeholder:string}) { return <label className="flex min-h-11 min-w-0 items-center gap-2 rounded-xl border border-line bg-[#f6f3fa] px-3 text-muted"><Icon name="search" size={18}/><input aria-label={placeholder} placeholder={placeholder} className="w-full min-w-0 bg-transparent py-2 text-ink placeholder:text-muted" value={value} onChange={e=>set(e.target.value)}/></label> }
function Empty({ text='Belum ada data di sini.' }: {text?:string}) { return <div className="rounded-xl border border-dashed border-[#ddd2ef] bg-canvas p-5 text-center text-muted">{text}</div> }
function Check({ checked, label, onChange }: {checked:boolean;label:string;onChange:()=>void}) { return <label className="grid size-11 shrink-0 cursor-pointer place-items-center"><input type="checkbox" aria-label={label} checked={checked} onChange={onChange} className="peer sr-only"/><span className={`grid size-5 place-items-center rounded-md border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-brand ${checked?'border-brand bg-brand text-white':'border-[#cbc0dd] bg-white'}`}>{checked&&<Icon name="check" size={14}/>}</span></label> }
function Bars({ labels, values, secondary }: {labels:string[];values:number[];secondary?:number[]}) {
  const max = Math.max(...values,...(secondary||[]),1)
  return <div className="relative" role="img" aria-label={labels.map((l,i)=>`${l}: ${values[i]}${secondary ? ` dan ${secondary[i]}`:''}`).join(', ')}><div className="pointer-events-none absolute inset-x-0 top-0 bottom-6 grid grid-rows-4">{[0,1,2,3].map(i=><div key={i} className="border-t border-dashed border-line"/>)}</div><div className="relative flex min-w-0 justify-around gap-1">{labels.map((l,i)=><div className="min-w-0 flex-1 text-center" key={`${l}${i}`}><div className="flex h-28 items-end justify-center gap-1" title={`${l}: ${values[i]}`}><span className={`w-full max-w-7 rounded-t-md ${i===labels.length-1?'bg-[#9270de]':'bg-[#d8c8fa]'}`} style={{height:values[i]?`${Math.max(6,values[i]/max*94)}%`:'0'}}/>{secondary && <span className="w-full max-w-7 rounded-t-md bg-[#ebaf99]" style={{height:secondary[i]?`${Math.max(6,secondary[i]/max*94)}%`:'0'}}/>}</div><span className="mt-2 block truncate text-xs text-muted">{l}</span></div>)}</div></div>
}
function Metric({ icon, color, label, value, detail }: {icon:string;color:number;label:string;value:string|number;detail:string}) { return <div className={`${card} p-4`}><div className="flex items-center gap-2.5"><TileIcon name={icon} color={color}/><span className="font-semibold text-muted">{label}</span></div><div className="mt-2 text-[23px] leading-tight font-extrabold tracking-[-.045em]">{value}</div><p className="mt-1 text-sm text-muted">{detail}</p></div> }

const initialYear = Number(today.slice(0,4))
const week = Array.from({length:7},(_,i)=>shift(today,i-6))
const dayNames = ['Min','Sen','Sel','Rab','Kam','Jum','Sab']
const weekday = (d:string) => dayNames[new Date(`${d}T12:00`).getDay()]
const months = Array.from({length:12},(_,i)=>new Date(2024,i,1).toLocaleDateString('id-ID',{month:'long'}))
const kinds = Object.keys(itemNames) as Kind[]
const describe: Record<Kind,string> = {tasks:'Rencanakan dan selesaikan pekerjaan, satu langkah setiap hari.',notes:'Satu tempat untuk ide, materi belajar, dan refleksi pribadi.',calendar:'Lihat agenda dan tenggatmu dalam satu tempat.',clock:'Susun harimu dari pukul 00:00 sampai 24:00.',habit:'Bangun rutinitas kecil yang membawa perubahan besar.',goals:'Ubah rencana besar menjadi langkah yang bisa dicapai.',wallet:'Kenali arah pengeluaran dan rawat rencana keuanganmu.',bell:'Simpan semua hal penting yang ingin kamu ingat.',bookmark:'Kumpulkan bacaan, tontonan, dan referensi favoritmu.'}
type Editor = {kind:Kind; item:Entry; fresh:boolean}
function EditorForm({editor, onSave, close, booksList,onDelete}: {editor:Editor;onSave:(e:Entry)=>string|void;close:()=>void;booksList:string[];onDelete:()=>void}) {
  const {kind,item,fresh}=editor
  const [error,setError]=useState('')
  const opts = (values:string[],value:string,name:string) => <select name={name} className={field} defaultValue={value}>{[...new Set([...values,value])].filter(Boolean).map(s=><option key={s}>{s}</option>)}</select>
  const input=(name:string,value:string|number,type='text',extra:Record<string,unknown>={})=><input className={field} name={name} type={type} defaultValue={value} {...extra}/>
  const label=(s:string,node:ReactNode)=><label className="grid gap-1.5 font-semibold">{s}{node}</label>
  function submit(ev:FormEvent<HTMLFormElement>) {
    ev.preventDefault(); const f=new FormData(ev.currentTarget)
    const s=(k:string,fallback:string)=>String(f.get(k)??fallback).trim()
    const list=s('list',item.list.join('\n')).split('\n').map(x=>x.trim()).filter(Boolean)
    const done=item.done.filter(x=>list.includes(x))
    const status=s('status',item.status)
    let progress=Number(s('progress',String(item.progress)))
    if(kind==='tasks') progress=status===statuses[2]?100:list.length?pct(done.length,list.length):status===statuses[0]?0:progress===100?0:progress
    const template=s('template','')
    const html=item.html || (template && template!=='Kosong' ? `<h2>${template}</h2><p>${({'Catatan Belajar':'Ringkasan materi dan pertanyaan','Notulen Rapat':'Agenda, keputusan, dan tindak lanjut','Jurnal Harian':'Apa yang berjalan baik hari ini?','Catatan Bacaan':'Kutipan dan ide utama','Rencana Proyek':'Tujuan, langkah, dan tenggat','Curah Ide':'Tulis semua ide tanpa menyaringnya'})[template]}</p>` : '')
    setError(onSave({...item,title:s('title',''),desc:s('desc',item.desc),category:s('category',item.category),date:s('date',item.date),time:s('time',item.time),end:s('end',item.end),priority:s('priority',item.priority),status,repeat:s('repeat',item.repeat),interval:Number(s('interval',String(item.interval||2))),progress,list,done,amount:Number(s('amount',String(item.amount))),actual:Number(s('actual',String(item.actual||0))),tag:s('tag',item.tag||''),html,updated:today}) || '')
  }
  return <form onSubmit={submit} className="grid gap-4">
    {label(kind==='bookmark'?'Nama sumber':'Judul',input('title',item.title,'text',{required:true,autoFocus:true,placeholder:`Nama ${itemNames[kind].toLowerCase()}`}))}
    {!['notes','bookmark'].includes(kind)&&label('Deskripsi',<textarea name="desc" defaultValue={item.desc} rows={2} className={field}/>)}
    {kind==='bookmark'&&label('Tautan',input('desc',item.desc,'url',{required:true,pattern:'https?://.+'}))}
    <div className="grid gap-3 sm:grid-cols-2">
      {label(kind==='notes'?'Buku catatan':'Kategori',opts(kind==='notes'?booksList:categories[kind],item.category,'category'))}
      {kind==='notes'&&label('Bagian / Subfolder',input('desc',item.desc,'text',{placeholder:'Contoh: Kuliah / Psikologi'}))}
      {['tasks','calendar','clock','wallet','bell','goals'].includes(kind)&&label(kind==='tasks'||kind==='goals'?'Tenggat':'Tanggal',input('date',item.date,'date',{required:true}))}
      {['tasks','bell'].includes(kind)&&label('Prioritas',opts(priorities,item.priority,'priority'))}
      {['tasks','wallet'].includes(kind)&&label(kind==='wallet'?'Jenis transaksi':'Status',opts(kind==='wallet'?['Pemasukan','Pengeluaran']:statuses,item.status,'status'))}
      {['calendar','clock','bell','habit'].includes(kind)&&label(kind==='habit'?'Jam pengingat':'Waktu mulai',input('time',item.time,'time',{required:true}))}
      {['calendar','clock'].includes(kind)&&label('Waktu selesai (HH:MM)',input('end',item.end,'text',{required:true,pattern:'([01][0-9]|2[0-3]):[0-5][0-9]|24:00',placeholder:'10:00'}))}
      {kind==='clock'&&label('Durasi aktual (menit)',input('actual',item.actual||0,'number',{min:0,max:1440}))}
      {!['notes','bookmark','clock'].includes(kind)&&label(kind==='habit'?'Frekuensi':kind==='goals'?'Periode':'Pengulangan',opts(kind==='goals'?['Harian','Mingguan','Bulanan','Triwulanan','Tahunan']:['Tidak berulang','Harian','Mingguan','Bulanan','Tahunan','Khusus'],item.repeat,'repeat'))}
      {['tasks','calendar','habit','bell','wallet'].includes(kind)&&label('Interval khusus (hari)',input('interval',item.interval||2,'number',{min:1,max:365}))}
      {kind==='wallet'&&label('Jumlah (Rp)',input('amount',item.amount||'','number',{min:1,required:true}))}
      {kind==='goals'&&label('Kemajuan (%)',input('progress',item.progress,'number',{min:0,max:100,required:true}))}
      {['notes','tasks','bookmark'].includes(kind)&&label('Tag',input('tag',item.tag||''))}
      {kind==='notes'&&fresh&&label('Templat',opts(['Kosong',...templates],'Kosong','template'))}
    </div>
    {['tasks','goals'].includes(kind)&&label(kind==='tasks'?'Subtugas (satu per baris)':'Tonggak & rencana tindakan (satu per baris)',<textarea name="list" defaultValue={item.list.join('\n')} rows={2} className={field}/>)}
    {error&&<p role="alert" className="rounded-xl bg-[#ffe6df] p-3 text-[#8b3226]">{error}</p>}
    <div className="flex flex-wrap justify-end gap-2">{!fresh&&<div className="mr-auto"><Button onClick={onDelete}>Hapus</Button></div>}<Button onClick={close}>Batal</Button><Button primary icon="check">Simpan {itemNames[kind].toLowerCase()}</Button></div>
  </form>
}
function Dialog({ title, children, close, wide=false }: {title:string;children:ReactNode;close:()=>void;wide?:boolean}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const el=ref.current; el?.showModal(); return ()=>{el?.close()}},[])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} className={`fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl border border-line bg-white text-ink shadow-xl backdrop:bg-[#251d42]/35 ${wide?'max-w-3xl':'max-w-lg'}`}><div className="p-5 sm:p-6"><header className="mb-4 flex items-center justify-between gap-3"><h2 id="dialog-title" className="text-xl font-extrabold">{title}</h2><Button icon="close" label="Tutup dialog" onClick={close}/></header>{children}</div></dialog>
}
type Data = Record<Kind,Entry[]>
type Open = (kind:Kind, item?:Entry, patch?:Partial<Entry>)=>void
type Update = (kind:Kind,item:Entry)=>void
type Navigate = (page:string)=>void
type Session = {date:string; seconds:number; label:string}
const totals = (entries:Entry[]) => {
  const income=entries.filter(e=>e.status==='Pemasukan').reduce((a,e)=>a+e.amount,0)
  const expense=entries.filter(e=>e.status==='Pengeluaran').reduce((a,e)=>a+e.amount,0)
  return {income,expense,balance:income-expense,savings:entries.filter(e=>e.status==='Pengeluaran'&&e.category==='Tabungan').reduce((a,e)=>a+e.amount,0)}
}
function Avatar() {
  return <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-[#eadcfb]" aria-hidden="true"><svg viewBox="0 0 42 42" className="size-9"><path fill="#463655" d="M8 29V19a13 13 0 1 1 26 0v12Z"/><path fill="#9b7acb" d="M5 42a16 15 0 0 1 32 0Z"/><path fill="#efb995" d="M17 27h8v7a4 4 0 0 1-8 0Z"/><ellipse cx="21" cy="21" rx="9" ry="10" fill="#f7c9a7"/><path fill="#463655" d="M11 20c2-1 7-4 9-9 2 4 6 7 11 8v-4c-3-11-19-11-20 5Z"/><path d="M17 22h.1m8 0h.1m-6 4q2 2 4 0" fill="none" stroke="#52384c" strokeWidth="1.5" strokeLinecap="round"/></svg></span>
}
function Dashboard({data,go,open,update,note,name,greeting}: {data:Data;go:Navigate;open:Open;update:Update;note:(e:Entry)=>void;name:string;greeting:boolean}) {
  const active=data.tasks.filter(e=>e.status!==statuses[3]), done=active.filter(e=>e.status===statuses[2]).length
  const progress=pct(done,active.length), maxStreak=Math.max(0,...data.habit.map(e=>streak(e.checks)))
  const schedule=data.calendar.filter(e=>occurs(e,today)).sort((a,b)=>a.time.localeCompare(b.time))
  const [period,setPeriod]=useState('7 hari terakhir')
  const [image,setImage]=useState(true)
  const chartDays=period==='7 hari terakhir'?week:Array.from({length:7},(_,i)=>shift(today,i-13))
  const [datePeriod,setDatePeriod]=useState('Semua tugas')
  const ringTasks=datePeriod==='Semua tugas'?active:active.filter(e=>occurs(e,today))
  return <>
    <section className="relative isolate flex min-h-[213px] items-center overflow-hidden rounded-[20px] border border-[#e7ddfa] bg-[#eee7fb]">
      {image?<div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[57%] sm:block" style={{maskImage:'linear-gradient(to right, transparent 0%, black 27%)'}}><img src="/arnyay-hero.png" alt="" onError={()=>setImage(false)} className="size-full object-cover object-[right_44%]"/></div>:<div aria-hidden="true" className="absolute right-14 hidden scale-[4] text-[#9b7cde] sm:block"><Flower/></div>}
      <div className="px-6 py-6 sm:w-[59%] sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-3 py-1.5 text-xs font-extrabold tracking-[.055em] text-[#6646a6]"><Icon name="sun" size={15}/>{dateLabel(today,{weekday:'long',day:'numeric',month:'long',year:'numeric'}).toUpperCase()}</span>
        <h1 className="mt-3 text-[27px] leading-tight font-extrabold tracking-[-.05em] sm:text-[36px]">{greeting?`Selamat pagi, ${name}!`:'Ruang produktivitasmu'} <span className="inline-block align-middle text-[#885dcf]"><Icon name="spark" size={25}/></span></h1>
        <p className="mt-2 max-w-[365px] text-sm leading-6 text-[#514467]">Siap menata hari ini? Mulai dari langkah kecil untuk hal-hal besar yang ingin kamu capai.</p>
        <button onClick={()=>go('calendar')} className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-extrabold text-[#5b3ba5] hover:underline">Lihat rencana hari ini <Icon name="arrow" size={17}/></button>
      </div>
    </section>
    <div><h2 className="mb-3 text-[17px] font-extrabold tracking-tight">Ringkasan Hari Ini</h2><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Metric icon="tasks" color={1} label="Total tugas" value={active.length} detail={`${active.filter(e=>occurs(e,today)&&e.status!==statuses[2]).length} perlu dikerjakan hari ini`}/>
      <Metric icon="chart" color={0} label="Progres tugas" value={`${progress}%`} detail={`${done} dari ${active.length} tugas selesai`}/>
      <Metric icon="habit" color={2} label="Runtun kebiasaan" value={`${maxStreak} hari`} detail="Runtun aktif terpanjang"/>
      <Metric icon="wallet" color={3} label="Saldo saat ini" value={money(totals(data.wallet).balance)} detail="Ringkasan keuangan pribadi"/>
    </div></div>
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <Panel title="Progres Tugas" sub="Pantau pekerjaan yang sedang berjalan." action={<Select label="Periode progres tugas" values={['Semua tugas','Hari ini']} value={datePeriod} onChange={setDatePeriod}/>}>
        <div className="flex flex-wrap items-center justify-center gap-5 py-2 sm:flex-nowrap sm:justify-between sm:gap-7"><Ring value={pct(ringTasks.filter(e=>e.status===statuses[2]).length,ringTasks.length)}/><div className="min-w-36 flex-1 space-y-3">{[2,1,0].map((s,i)=><div key={s} className="flex items-center gap-2.5"><span className="size-2.5 rounded-full" style={{background:fills[[0,1,4][i]]}}/><span className="flex-1 text-muted">{statuses[s]}</span><strong>{ringTasks.filter(e=>e.status===statuses[s]).length}</strong></div>)}</div></div>
        <div className="mt-2 flex items-center justify-between border-t border-line"><span className="text-sm text-muted">Satu langkah lebih dekat.</span><LinkButton onClick={()=>go('tasks')}>Lihat tugas</LinkButton></div>
      </Panel>
      <Panel title="Jadwal Hari Ini" sub={dateLabel(today,{weekday:'long',day:'numeric',month:'long'})} action={<LinkButton onClick={()=>go('calendar')}>Buka kalender</LinkButton>}>
        <div className="grid gap-2">{schedule.length?schedule.slice(0,4).map(e=><button key={e.id} onClick={()=>open('calendar',e)} className="flex min-h-11 items-center gap-2 rounded-xl text-left sm:gap-3"><span className="w-12 shrink-0 text-center text-sm font-bold text-muted">{e.time}</span><span className={`flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-xl px-3 py-2 font-bold hover:brightness-95 ${pastel[tone(e.category)]}`}><Icon name={e.category==='Olahraga'?'habit':e.category==='Istirahat'?'sun':e.category==='Belajar'?'notes':'calendar'} size={16}/><span className="min-w-0 flex-1">{e.title}</span></span></button>):<Empty text="Belum ada agenda hari ini."/>}</div>
      </Panel>
      <Panel title="Produktivitas Mingguan" sub="Tugas selesai dan kebiasaan yang dicatat." action={<Select values={['7 hari terakhir','7 hari sebelumnya']} value={period} onChange={setPeriod} label="Periode grafik"/>}>
        <Bars labels={chartDays.map(weekday)} values={chartDays.map(d=>active.filter(e=>e.status===statuses[2]&&(e.updated||e.date)===d).length+data.habit.filter(e=>e.checks.includes(d)).length)}/>
      </Panel>
      <Panel title="Kebiasaan Hari Ini" sub={`${data.habit.filter(e=>e.checks.includes(today)).length} dari ${data.habit.length} kebiasaan tercapai`} action={<LinkButton onClick={()=>go('habit')}>Lihat semua</LinkButton>}>
        {data.habit.slice(0,4).map(e=><div key={e.id} className="flex min-h-11 items-center gap-2 border-b border-line last:border-0"><Check checked={e.checks.includes(today)} label={e.title} onChange={()=>update('habit',{...e,checks:e.checks.includes(today)?e.checks.filter(d=>d!==today):[...e.checks,today]})}/><span className="min-w-0 flex-1 font-semibold">{e.title}</span><Badge color={2}>{streak(e.checks)} hari</Badge></div>)}
      </Panel>
      <Panel title="Tenggat Mendatang" action={<LinkButton onClick={()=>go('tasks')}>Lihat tugas</LinkButton>}>{active.filter(e=>e.status!==statuses[2]).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3).map(e=><button className="flex min-h-11 w-full items-center justify-between gap-2 border-b border-line py-2 text-left last:border-0 hover:text-brand" key={e.id} onClick={()=>open('tasks',e)}><span className="font-bold">{e.title}</span><Badge color={e.priority==='Mendesak'?4:1}>{dateLabel(e.date)}</Badge></button>)}</Panel>
      <Panel title="Tujuan Aktif" action={<LinkButton onClick={()=>go('goals')}>Lihat tujuan</LinkButton>}>{data.goals.filter(e=>e.progress<100).slice(0,3).map(e=><button key={e.id} onClick={()=>open('goals',e)} className="grid min-h-11 w-full gap-2 py-2 text-left"><span className="flex justify-between gap-2 font-semibold"><span>{e.title}</span><span className="text-brand">{e.progress}%</span></span><Progress value={e.progress}/></button>)}</Panel>
      <Panel title="Catatan Cepat & Dokumen Terbaru" action={<Button icon="plus" onClick={()=>open('notes')}>Catatan</Button>}>{[...data.notes].sort((a,b)=>(b.updated||'').localeCompare(a.updated||'')).slice(0,3).map(e=><button key={e.id} onClick={()=>note(e)} className="flex min-h-12 w-full items-center gap-3 rounded-xl text-left hover:bg-canvas"><TileIcon name="notes" color={4}/><span className="min-w-0 flex-1 font-bold">{e.title}</span><span className="hidden text-muted sm:inline">{e.category}</span></button>)}</Panel>
      <Panel title="Ringkasan Keuangan" action={<LinkButton onClick={()=>go('wallet')}>Buka keuangan</LinkButton>}>{Object.entries({Pemasukan:totals(data.wallet).income,Pengeluaran:totals(data.wallet).expense,Tabungan:totals(data.wallet).savings}).map(([l,v],i)=><div key={l} className="flex min-h-11 items-center justify-between gap-2 border-b border-line last:border-0"><span className="text-muted">{l}</span><Badge color={[2,5,3][i]}>{money(v)}</Badge></div>)}</Panel>
    </div>
  </>
}
function TaskPage({items,open,update,remove,history}: {items:Entry[];open:Open;update:Update;remove:(kind:Kind,e:Entry)=>void;history:string[]}) {
  const [q,Q]=useState(''),[cat,C]=useState('Semua kategori'),[pri,P]=useState('Semua prioritas'),[view,V]=useState('Papan'),[sort,S]=useState('Tenggat terdekat')
  const visible=items.filter(e=>matches(e,q)&&(cat==='Semua kategori'||cat===e.category)&&(pri==='Semua prioritas'||pri===e.priority)).sort((a,b)=>sort==='Tenggat terdekat'?a.date.localeCompare(b.date):sort==='Tenggat terjauh'?b.date.localeCompare(a.date):a.title.localeCompare(b.title,'id'))
  const change=(e:Entry,status:string)=>update('tasks',{...e,status,progress:status===statuses[2]?100:pct(e.done.length,e.list.length),updated:today})
  const render=(e:Entry)=> <article key={e.id} draggable onDragStart={ev=>ev.dataTransfer.setData('text/plain',e.id)} className={`${card} grid gap-2 p-3`}>
    <div className="flex items-center"><Check checked={e.status===statuses[2]} label={`Tandai ${e.title} selesai`} onChange={()=>change(e,e.status===statuses[2]?statuses[0]:statuses[2])}/><button onClick={()=>open('tasks',e)} className="min-h-11 flex-1 rounded-lg text-left font-extrabold hover:text-brand">{e.title}</button><details className="relative"><summary aria-label={`Opsi ${e.title}`} className="grid size-11 list-none place-items-center rounded-xl hover:bg-canvas"><Icon name="dots"/></summary><div className="absolute top-11 right-0 z-10 grid min-w-36 gap-1 rounded-xl border border-line bg-white p-1 shadow-lg">{[['Ubah',()=>open('tasks',e)],[e.status===statuses[3]?'Pulihkan':'Arsipkan',()=>change(e,e.status===statuses[3]?statuses[0]:statuses[3])],['Hapus',()=>remove('tasks',e)]].map(([l,f])=><button key={String(l)} onClick={ev=>{ev.currentTarget.closest('details')?.removeAttribute('open'); (f as ()=>void)()}} className="min-h-11 rounded-lg px-3 text-left hover:bg-canvas">{String(l)}</button>)}</div></details></div>
    {e.desc&&<p className="px-2 text-muted">{e.desc}</p>}
    <div className="flex flex-wrap gap-1.5 px-2"><Badge color={e.priority==='Tinggi'||e.priority==='Mendesak'?4:3}>{e.priority}</Badge><Badge color={1}>{e.category}</Badge>{e.tag&&<Badge>{e.tag}</Badge>}</div>
    <div className="grid gap-2 px-2"><div className="flex flex-wrap justify-between gap-2 text-muted"><span className="inline-flex items-center gap-1"><Icon name="calendar" size={15}/>{dateLabel(e.date)}</span><span>{e.done.length}/{e.list.length} subtugas · {e.progress}%</span></div><Progress value={e.progress}/></div>
    {e.list.length>0&&<details className="px-2"><summary className="flex min-h-11 items-center text-brand">Lihat subtugas</summary>{e.list.map(s=><label key={s} className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={e.done.includes(s)} onChange={()=>{const done=e.done.includes(s)?e.done.filter(d=>d!==s):[...e.done,s];update('tasks',{...e,done,progress:pct(done.length,e.list.length),status:done.length===e.list.length?statuses[2]:statuses[1],updated:today})}}/>{s}</label>)}</details>}
    {e.repeat!=='Tidak berulang'&&<p className="px-2 text-muted">{e.repeat}</p>}
    {e.status!==statuses[3]&&<div className="px-2 pb-1"><Select label={`Status ${e.title}`} values={statuses.slice(0,3)} value={e.status} onChange={s=>change(e,s)}/></div>}
  </article>
  const active=items.filter(e=>e.status!==statuses[3])
  return <><Heading title="Tugas Saya" sub={describe.tasks} action={<Button primary icon="plus" onClick={()=>open('tasks')}>Tambah Tugas</Button>}/>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[['Total tugas',active.length],['Selesai',active.filter(e=>e.status===statuses[2]).length],['Sedang dikerjakan',active.filter(e=>e.status===statuses[1]).length],['Terlambat',active.filter(e=>e.status!==statuses[2]&&e.date<today).length]].map(([l,v],i)=><Metric key={l} icon={['tasks','check','clock','bell'][i]} color={[1,2,0,4][i]} label={String(l)} value={v} detail="Ringkasan tugas aktif"/>)}</div>
    <div className={`${card} flex flex-wrap items-center gap-2 p-3`}><Search value={q} set={Q} placeholder="Cari tugas…"/><Select label="Kategori tugas" values={['Semua kategori',...categories.tasks]} value={cat} onChange={C}/><Select label="Prioritas tugas" values={['Semua prioritas',...priorities]} value={pri} onChange={P}/><Select label="Urutkan tugas" values={['Tenggat terdekat','Tenggat terjauh','Judul A–Z']} value={sort} onChange={S}/></div>
    <Tabs items={['Papan','Daftar','Kalender','Arsip','Riwayat']} value={view} set={V}/>
    {view==='Papan'?<div className="grid gap-3 md:grid-cols-3">{statuses.slice(0,3).map((s,i)=><section key={s} onDragOver={e=>e.preventDefault()} onDrop={ev=>{ev.preventDefault();const e=items.find(x=>x.id===ev.dataTransfer.getData('text/plain'));if(e&&e.status!==s)change(e,s)}} className={`min-w-0 rounded-2xl p-3 ${pastel[[1,0,2][i]]}`}><h2 className="mb-3 flex justify-between font-extrabold">{s}<Badge color={[1,0,2][i]}>{visible.filter(e=>e.status===s).length}</Badge></h2><div className="grid gap-3 text-ink">{visible.some(e=>e.status===s)?visible.filter(e=>e.status===s).map(render):<Empty text="Belum ada tugas di kolom ini."/>}</div></section>)}</div>:view==='Kalender'?<PlannerGrid selectedDefault={today} getDay={d=>visible.filter(e=>e.status!==statuses[3]&&occurs(e,d)).map(e=>({id:e.id,title:e.title,color:1,click:()=>open('tasks',e)}))}/>:view==='Riwayat'?<Panel title="Riwayat Perubahan">{history.length?history.map((entry,i)=><p key={i} className="border-b border-line p-3">{entry}</p>):<Empty text="Perubahan tugas selama sesi ini akan tampil di sini."/>}</Panel>:<div className="grid gap-3 md:grid-cols-2">{visible.filter(e=>view==='Arsip'?e.status===statuses[3]:e.status!==statuses[3]).map(render)}{!visible.some(e=>view==='Arsip'?e.status===statuses[3]:e.status!==statuses[3])&&<Empty/>}</div>}
  </>
}
function NotesPage({items,booksList,active,setActive,open,update,remove,appendBook}: {items:Entry[];booksList:string[];active:string;setActive:(id:string)=>void;open:Open;update:Update;remove:(kind:Kind,e:Entry)=>void;appendBook:()=>void}) {
  const [book,B]=useState('Semua buku'),[folder,FL]=useState('Semua bagian'),[tab,T]=useState('Terbaru'),[q,Q]=useState(''),[saving,S]=useState(false)
  const editable=useRef<HTMLDivElement>(null), timer=useRef<number>(0), file=useRef<HTMLInputElement>(null)
  const visible=items.filter(e=>matches(e,q)&&(book==='Semua buku'||e.category===book)&&(folder==='Semua bagian'||e.desc===folder)&&(tab!=='Disematkan'||e.pinned)&&(tab!=='Favorit'||e.favorite)).sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned)||(b.updated||'').localeCompare(a.updated||''))
  const note=visible.find(e=>e.id===active)||visible[0]
  useEffect(()=>{ if(editable.current) editable.current.innerHTML=note?.html||''; S(false); return ()=>window.clearTimeout(timer.current) },[note?.id])
  const save=()=>{if(!note||!editable.current)return;update('notes',{...note,html:editable.current.innerHTML,updated:today});S(true);window.clearTimeout(timer.current);timer.current=window.setTimeout(()=>S(false),650)}
  const format=(cmd:string,value?:string)=>{editable.current?.focus();document.execCommand(cmd,false,value);save()}
  return <><Heading title="Catatan & Buku" sub={describe.notes} action={<Button icon="plus" primary onClick={()=>{B('Semua buku');FL('Semua bagian');T('Terbaru');Q('');open('notes',undefined,{category:book==='Semua buku'?booksList[0]:book,desc:folder==='Semua bagian'?'':folder})}}>Buat Catatan</Button>}/>
    <div className="grid items-start gap-3 xl:grid-cols-[195px_235px_minmax(0,1fr)]">
      <Panel title="Buku Catatan" className="bg-[#fff6fa]!" action={<Button icon="plus" label="Tambah buku catatan" onClick={appendBook}/>}>
        {['Semua buku',...booksList].map(s=><button key={s} onClick={()=>{B(s);FL('Semua bagian')}} aria-pressed={book===s} className={`flex min-h-11 w-full items-center gap-2 rounded-xl px-2 text-left font-bold ${s===book?'bg-[#ffe3ee] text-[#84365a]':'text-muted hover:bg-[#fff0f6]'}`}><Icon name="notes" size={16}/>{s}</button>)}
        {book!=='Semua buku'&&<div className="mt-2 border-t border-line pt-2"><Select label="Bagian buku" values={['Semua bagian',...new Set(items.filter(e=>e.category===book&&e.desc).map(e=>e.desc))]} value={folder} onChange={FL}/></div>}
      </Panel>
      <Panel title="Daftar Catatan"><Search value={q} set={Q} placeholder="Cari catatan…"/><div className="my-2"><Tabs items={['Terbaru','Disematkan','Favorit']} value={tab} set={T}/></div><div className="grid gap-2">{visible.length?visible.map(e=><button key={e.id} onClick={()=>setActive(e.id)} aria-pressed={e.id===note?.id} className={`min-h-11 rounded-xl border px-3 py-2 text-left ${e.id===note?.id?'border-[#decdf7] bg-[#f3ebff]':'border-line hover:bg-canvas'}`}><strong>{e.title}</strong><span className="mt-1 block text-muted">{e.category}{e.pinned?' · Disematkan':''}</span></button>):<Empty/>}</div></Panel>
      <Panel title={note?.title||'Editor Catatan'} sub={note?`Diedit ${dateLabel(note.updated||note.date)}`:undefined}>
        {note?<><div className="mb-3 flex flex-wrap gap-1"><Button onClick={()=>update('notes',{...note,pinned:!note.pinned})}>{note.pinned?'Lepas sematan':'Sematkan'}</Button><Button onClick={()=>update('notes',{...note,favorite:!note.favorite})}>{note.favorite?'Hapus favorit':'Favoritkan'}</Button><Button onClick={()=>open('notes',note)}>Ubah detail</Button><Button onClick={()=>remove('notes',note)}>Hapus</Button></div>
          <div className="flex flex-wrap gap-1 rounded-xl bg-[#f7f1fd] p-1" aria-label="Alat pemformatan">{[['Tebal','bold'],['Miring','italic'],['Garis bawah','underline'],['Judul','formatBlock','h2'],['Poin','insertUnorderedList'],['Nomor','insertOrderedList'],['Sorot','hiliteColor','#ffebcb'],['Daftar cek','insertHTML','<ul><li>☐ Tulis langkah</li></ul>'],['Tabel','insertHTML','<table border="1"><tbody><tr><td>Topik</td><td>Catatan</td></tr><tr><td>Isi</td><td>Isi</td></tr></tbody></table>']].map(([l,c,v])=><button key={l} onMouseDown={e=>e.preventDefault()} type="button" onClick={()=>format(c,v)} className="min-h-11 rounded-lg px-2 font-bold hover:bg-white">{l}</button>)}<Button onClick={()=>file.current?.click()}>Lampiran</Button><input ref={file} type="file" accept="image/*" className="hidden" onChange={e=>{const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>format('insertHTML',`<img src="${r.result}" alt="Lampiran catatan">`);r.readAsDataURL(f);e.currentTarget.value=''}}/></div>
          <div key={note.id} ref={editable} contentEditable suppressContentEditableWarning role="textbox" aria-label="Isi catatan" aria-multiline="true" onInput={save} onPaste={e=>{e.preventDefault();format('insertText',e.clipboardData.getData('text/plain'))}} className="mt-2 min-h-60 rounded-xl border border-line bg-white p-4 leading-7 break-words outline-brand focus-visible:outline-2 [&_h2]:text-xl [&_h2]:font-extrabold [&_img]:max-w-full [&_li]:ml-5 [&_ol]:list-decimal [&_td]:border [&_td]:border-line [&_td]:p-2 [&_ul]:list-disc"/>
          <div className="mt-3 flex flex-wrap justify-between gap-2">{note.tag&&<Badge color={4}>#{note.tag}</Badge>}<span aria-live="polite" className="text-muted">{saving?'Menyimpan…':'Tersimpan untuk sesi ini'}</span></div></>:<Empty text="Pilih atau buat catatan untuk mulai menulis."/>}
      </Panel>
    </div></>
}
type CalendarLine={id:string;title:string;color:number;click:()=>void;time?:string;end?:string}
function PlannerGrid({getDay,selectedDefault,onSelect,defaultView='Bulan'}: {getDay:(d:string)=>CalendarLine[];selectedDefault:string;onSelect?:(s:string)=>void;defaultView?:string}) {
  const [selected,SS]=useState(selectedDefault),[view,V]=useState(defaultView)
  const date=new Date(`${selected}T12:00`), year=date.getFullYear(), month=date.getMonth()
  const first=iso(new Date(year,month,1)), offset=(new Date(`${first}T12:00`).getDay()+6)%7
  const dweek=shift(selected,-(date.getDay()+6)%7)
  const days=view==='Minggu'?Array.from({length:7},(_,i)=>shift(dweek,i)):Array.from({length:Math.ceil((offset+new Date(year,month+1,0).getDate())/7)*7},(_,i)=>shift(first,i-offset))
  const select=(d:string)=>{SS(d);onSelect?.(d)}
  const move=(dir:number)=>select(view==='Hari'?shift(selected,dir):view==='Minggu'?shift(selected,7*dir):view==='Tahun'?iso(new Date(year+dir,month,1)):iso(new Date(year,month+dir,1)))
  const selectedEntries=getDay(selected)
  return <Panel title={view==='Tahun'?String(year):dateLabel(selected,{month:'long',year:'numeric'})} action={<Tabs items={['Hari','Minggu','Bulan','Tahun']} value={view} set={V}/>}>
    <div className="mb-3 flex flex-wrap items-center gap-2"><Button icon="left" label="Periode sebelumnya" onClick={()=>move(-1)}/><Button icon="right" label="Periode berikutnya" onClick={()=>move(1)}/><Button onClick={()=>select(today)}>Hari ini</Button><input type="date" aria-label="Pilih tanggal kalender" className={`${field} w-auto`} value={selected} onChange={e=>e.target.value&&select(e.target.value)}/></div>
    {view==='Tahun'?<div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">{months.map((m,i)=><Button key={m} onClick={()=>{select(iso(new Date(year,i,1)));V('Bulan')}}>{m}</Button>)}</div>:view!=='Hari'&&<div className="grid grid-cols-7 overflow-hidden rounded-xl border border-line">{[...dayNames.slice(1),dayNames[0]].map(s=><div key={s} className="bg-canvas py-2 text-center text-xs font-bold text-muted">{s}</div>)}{days.map(d=>{const entries=getDay(d);return <button key={d} onClick={()=>select(d)} aria-pressed={d===selected} aria-label={`${dateLabel(d)}, ${entries.length} agenda`} className={`min-h-[60px] min-w-0 border-t border-r border-line p-1 text-left hover:bg-[#f5f1fb] sm:min-h-[76px] sm:p-2 ${d===selected?'bg-[#f1e8ff] font-bold':d.slice(0,7)!==first.slice(0,7)&&view==='Bulan'?'bg-[#faf9fd] text-muted':''}`}><span className={d===today?'inline-grid size-6 place-items-center rounded-full bg-brand text-white':'inline-block'}>{Number(d.slice(8))}</span><span className="mt-1 flex flex-wrap gap-1 sm:hidden">{entries.slice(0,3).map((e,i)=><span key={i} className="size-1.5 rounded-full" style={{background:fills[e.color]}}/>)}</span><span className="hidden gap-1 sm:grid">{entries.slice(0,2).map((e,i)=><span key={i} className={`truncate rounded px-1 py-0.5 text-xs ${pastel[e.color]}`}>{e.title}</span>)}{entries.length>2&&<span className="text-xs text-muted">+{entries.length-2}</span>}</span></button>})}</div>}
    <div className="mt-4"><h3 className="mb-2 font-extrabold">Agenda · {dateLabel(selected,{weekday:'long',day:'numeric',month:'long'})}</h3>{selectedEntries.length?<div className="grid gap-2">{selectedEntries.map(e=><button key={e.id} onClick={e.click} className={`flex min-h-11 flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2 text-left font-bold ${pastel[e.color]}`}><span>{e.title}</span>{e.time&&<span>{e.time}{e.end&&`–${e.end}`}</span>}</button>)}</div>:<Empty text="Tidak ada agenda untuk tanggal ini."/>}</div>
  </Panel>
}
function CalendarPage({data,open,target,setTarget}: {data:Data;open:Open;target:string;setTarget:(d:string)=>void}) {
  const [filter,F]=useState('Semua agenda')
  const getDay=(d:string):CalendarLine[]=>[
    ...data.calendar.filter(e=>occurs(e,d)&&(filter==='Semua agenda'||e.category===filter)).sort((a,b)=>a.time.localeCompare(b.time)).map(e=>({id:e.id,title:e.title,color:tone(e.category),time:e.time,end:e.end,click:()=>open('calendar',e)})),
    ...data.tasks.filter(e=>e.status!==statuses[3]&&occurs(e,d)&&(filter==='Semua agenda'||filter==='Tenggat tugas')).map(e=>({id:e.id,title:e.title,color:1,click:()=>open('tasks',e)})),
  ]
  const upcoming=Array.from({length:15},(_,i)=>shift(today,i)).flatMap(d=>getDay(d).map(e=>({...e,day:d}))).slice(0,8)
  return <><Heading title="Kalender & Perencana" sub={describe.calendar} action={<Button primary icon="plus" onClick={()=>open('calendar',undefined,{date:target,category:'Belajar'})}>Tambah Acara</Button>}/>
    <div><Select values={['Semua agenda','Tenggat tugas',...categories.calendar]} label="Filter acara" value={filter} onChange={F}/></div>
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(245px,1fr)]"><PlannerGrid getDay={getDay} selectedDefault={target} onSelect={setTarget}/><Panel title="Agenda Mendatang">{upcoming.length?upcoming.map(e=><button key={`${e.id}-${e.day}`} onClick={e.click} className="flex min-h-14 w-full items-center gap-2 border-b border-line py-2 text-left last:border-0 hover:text-brand"><TileIcon name="calendar" color={e.color}/><span><strong>{e.title}</strong><span className="block text-muted">{dateLabel(e.day)}{e.time&&` · ${e.time}`}</span></span></button>):<Empty/>}</Panel></div>
  </>
}
function ClockPage({items,open,move,target,setTarget}: {items:Entry[];open:Open;move:(e:Entry)=>void;target:string;setTarget:(s:string)=>void}) {
  const blocks=items.filter(e=>e.date===target).sort((a,b)=>a.time.localeCompare(b.time))
  const total=blocks.reduce((n,e)=>n+minutes(e.end)-minutes(e.time),0), actual=blocks.reduce((n,e)=>n+(e.actual||0),0)
  const now=new Date(), current=now.getHours()*60+now.getMinutes()
  return <><Heading title="Blok Waktu" sub={describe.clock} action={<Button primary icon="plus" onClick={()=>open('clock',undefined,{date:target,category:'Belajar'})}>Tambah Blok Waktu</Button>}/>
    <div className="grid gap-3 sm:grid-cols-3"><Metric icon="calendar" color={1} label="Terjadwal" value={hours(total)} detail={`${blocks.length} blok waktu`}/><Metric icon="clock" color={2} label="Waktu aktual" value={hours(actual)} detail="Berdasarkan durasi yang dicatat"/><Metric icon="chart" color={0} label="Pemanfaatan waktu" value={`${pct(total,1440)}%`} detail="Dari 24 jam yang tersedia"/></div>
    <div className="grid items-start gap-4 xl:grid-cols-[2fr_1fr]"><Panel title="Linimasa 24 Jam" sub="Seret blok ke jam lain, atau klik blok untuk mengubahnya." action={<input type="date" aria-label="Tanggal blok waktu" value={target} onChange={e=>e.target.value&&setTarget(e.target.value)} className={`${field} w-auto`}/>}>
      <div className="h-[520px] overflow-y-auto rounded-xl border border-line" tabIndex={0} aria-label="Linimasa harian yang dapat digulir"><div className="relative">
        {Array.from({length:24},(_,h)=><div key={h} onDragOver={e=>e.preventDefault()} onDrop={ev=>{ev.preventDefault();const item=items.find(e=>e.id===ev.dataTransfer.getData('text/plain'));if(item)move({...item,date:target,time:timeText(h*60),end:timeText(h*60+minutes(item.end)-minutes(item.time))})}} className="flex h-14 border-b border-line"><span className="w-16 shrink-0 border-r border-line p-2 text-muted">{timeText(h*60)}</span><button className="flex-1 text-transparent hover:bg-canvas hover:text-brand focus-visible:text-brand" aria-label={`Tambah blok pukul ${timeText(h*60)}`} onClick={()=>open('clock',undefined,{date:target,time:timeText(h*60),end:timeText((h+1)*60)})}>Tambah blok</button></div>)}
        {blocks.map(e=><button key={e.id} draggable onDragStart={ev=>ev.dataTransfer.setData('text/plain',e.id)} onDragOver={ev=>ev.preventDefault()} onDrop={ev=>{ev.preventDefault();const item=items.find(x=>x.id===ev.dataTransfer.getData('text/plain'));if(item&&item.id!==e.id)move({...item,date:target,time:e.time,end:timeText(minutes(e.time)+minutes(item.end)-minutes(item.time))})}} onClick={()=>open('clock',e)} className={`absolute right-1 left-[65px] min-h-11 overflow-hidden rounded-lg border-l-4 border-current px-2 text-left font-bold ${pastel[tone(e.category)]}`} style={{top:minutes(e.time)*56/60,height:(minutes(e.end)-minutes(e.time))*56/60}}>{e.title} · {e.time}–{e.end}</button>)}
        {target===today&&<div aria-label="Waktu sekarang" className="pointer-events-none absolute right-0 left-16 z-10 border-t-2 border-[#a44e70]" style={{top:current*56/60}}><span className="-mt-[5px] block size-2 rounded-full bg-[#a44e70]"/></div>}
      </div><div className="p-2 text-muted">24:00</div></div>
    </Panel><Panel title="Ringkasan Penggunaan Waktu">{blocks.length?[...new Set(blocks.map(e=>e.category))].map(c=>{const n=blocks.filter(e=>e.category===c).reduce((a,e)=>a+minutes(e.end)-minutes(e.time),0);return <div key={c} className="mb-4 grid gap-2"><div className="flex justify-between"><strong>{c}</strong><span>{hours(n)}</span></div><Progress color={fills[tone(c)]} value={pct(n,total)}/></div>}):<Empty/>}</Panel></div>
  </>
}
function HabitPage({items,open,update,go,remove}: {items:Entry[];open:Open;update:Update;go:Navigate;remove:(kind:Kind,e:Entry)=>void}) {
  const [view,V]=useState('Hari ini'),[offset,O]=useState(0)
  const [filter,F]=useState('Semua kategori')
  const date=new Date(`${today}T12:00`); date.setDate(1); date.setMonth(date.getMonth()+offset)
  const end=new Date(date.getFullYear(),date.getMonth()+1,0).getDate()
  const days=Array.from({length:end},(_,i)=>shift(iso(date),i))
  const check=(e:Entry,d:string)=>update('habit',{...e,checks:e.checks.includes(d)?e.checks.filter(x=>x!==d):[...e.checks,d]})
  const count=items.filter(e=>e.checks.includes(today)).length
  const visible=items.filter(e=>filter==='Semua kategori'||e.category===filter)
  return <><Heading title="Pelacak Kebiasaan" sub={describe.habit} action={<Button primary icon="plus" onClick={()=>open('habit',undefined,{repeat:'Harian'})}>Tambah Kebiasaan</Button>}/>
    <div className="grid gap-3 sm:grid-cols-3"><Metric icon="check" color={2} label="Tercapai hari ini" value={`${count}/${items.length}`} detail={`${pct(count,items.length)}% kebiasaan selesai`}/><Metric icon="habit" color={5} label="Runtun aktif terbaik" value={`${Math.max(0,...items.map(e=>streak(e.checks)))} hari`} detail="Dihitung dari catatan harian"/><Metric icon="chart" color={0} label="Pencatatan minggu ini" value={week.reduce((n,d)=>n+items.filter(e=>e.checks.includes(d)).length,0)} detail="Dalam 7 hari terakhir"/></div>
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(255px,1fr)]"><Panel title="Rutinitasku" action={<Tabs items={['Hari ini','Mingguan','Bulanan']} value={view} set={V}/>}>
      <div className="mb-3"><Select values={['Semua kategori',...categories.habit]} value={filter} onChange={F} label="Kategori kebiasaan"/></div>
      {view==='Bulanan'?<><div className="mb-3 flex items-center justify-between"><Button icon="left" label="Bulan sebelumnya" onClick={()=>O(offset-1)}/><strong>{dateLabel(iso(date),{month:'long',year:'numeric'})}</strong><Button icon="right" label="Bulan berikutnya" onClick={()=>O(offset+1)}/></div><div className="grid grid-cols-7 gap-1">{days.map(d=>{const n=visible.filter(e=>e.checks.includes(d)).length;return <div key={d} className={`grid min-h-11 place-items-center rounded-lg border border-line ${n?'bg-[#b6dfc9] text-[#1e4d38]':'bg-canvas text-muted'}`} title={`${dateLabel(d)}: ${n} kebiasaan`} aria-label={`${dateLabel(d)}: ${n} kebiasaan`}>{Number(d.slice(8))}</div>})}</div></>:visible.length?visible.map(e=><div key={e.id} className="border-b border-line py-2 last:border-0"><div className="flex items-center gap-1.5">{view==='Hari ini'&&<Check checked={e.checks.includes(today)} label={e.title} onChange={()=>check(e,today)}/>}<div className="min-w-0 flex-1"><strong>{e.title}</strong><p className="text-muted">{e.category} · {e.repeat} · {e.time}</p></div><Button icon="settings" label={`Ubah ${e.title}`} onClick={()=>open('habit',e)}/><Button icon="close" label={`Hapus ${e.title}`} onClick={()=>remove('habit',e)}/></div>{view==='Mingguan'&&<div className="mt-2 grid grid-cols-7 gap-1">{week.map(d=><div key={d} className="text-center"><span className="text-xs font-bold text-muted">{weekday(d)}</span><div className="flex justify-center"><Check label={`${e.title} ${dateLabel(d)}`} checked={e.checks.includes(d)} onChange={()=>check(e,d)}/></div></div>)}</div>}<div className="mt-1 flex flex-wrap gap-2"><Badge color={2}>Runtun {streak(e.checks)} hari</Badge><Badge>Rekor {streak(e.checks,true)} hari</Badge><Badge color={1}>{pct(week.filter(d=>e.checks.includes(d)).length,7)}% minggu ini</Badge></div></div>):<Empty/>}
    </Panel><div className="grid gap-4"><Panel title="Statistik Mingguan"><Bars labels={week.map(weekday)} values={week.map(d=>items.filter(e=>e.checks.includes(d)).length)}/></Panel><Panel title="Beri Ruang untuk Fokus" className="bg-[#fae9de]!"><div className="mb-2 flex items-center gap-4"><span className="rounded-2xl bg-white p-3"><Flower/></span><p className="text-muted">Selesaikan satu hal penting tanpa tergesa-gesa.</p></div><LinkButton onClick={()=>go('focus')}>Buka Pomodoro</LinkButton></Panel></div></div>
  </>
}
const modes=['Fokus','Istirahat pendek','Istirahat panjang']
function FocusPage({mode,setMode,durations,setDuration,left,running,setRunning,reset,sessions,distractions,addDistraction}: {mode:string;setMode:(s:string)=>void;durations:Record<string,number>;setDuration:(n:number)=>void;left:number;running:boolean;setRunning:(b:boolean)=>void;reset:()=>void;sessions:Session[];distractions:string[];addDistraction:(s:string)=>void}) {
  const [dis,D]=useState('')
  const daily=sessions.filter(s=>s.date===today)
  return <><Heading title="Fokus & Pomodoro" sub="Buat waktu untuk fokus, lalu ambil jeda yang kamu butuhkan."/>
    <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]"><Panel title="Timer Pomodoro" className="bg-[#fff5ee]!"><div className="grid place-items-center gap-4 py-4"><Tabs items={modes} value={mode} set={setMode}/><div className="grid size-52 place-items-center rounded-full border-8 border-[#ead1c4] bg-white text-center shadow-sm"><div><span className="block text-[48px] font-extrabold tracking-tight tabular-nums">{timeText(left)}</span><span className="text-muted">{mode}</span></div></div><label className="flex flex-wrap items-center justify-center gap-2 font-semibold">Durasi (menit)<input type="number" value={durations[mode]} min="1" max="180" onChange={e=>{const n=Number(e.target.value);if(n>=1&&n<=180)setDuration(n)}} className={`${field} w-20`}/></label><div className="flex flex-wrap justify-center gap-2"><Button primary onClick={()=>setRunning(!running)}>{running?'Jeda':left===durations[mode]*60?'Mulai':'Lanjutkan'}</Button><Button onClick={reset}>Atur ulang</Button></div></div></Panel>
    <div className="grid content-start gap-4"><Panel title="Fokus Hari Ini"><div className="flex flex-wrap gap-2"><Badge color={5}>{daily.length} sesi selesai</Badge><Badge>{hours(Math.floor(daily.reduce((a,s)=>a+s.seconds,0)/60))} kerja mendalam</Badge></div></Panel><Panel title="Riwayat Sesi">{sessions.length?sessions.map((s,i)=><div key={i} className="flex min-h-11 items-center justify-between gap-2 border-b border-line"><span>{s.label} · {dateLabel(s.date)}</span><strong>{Math.round(s.seconds/60)} menit</strong></div>):<Empty text="Sesi fokus yang selesai akan tampil di sini."/>}</Panel><Panel title="Catatan Distraksi"><form className="flex gap-2" onSubmit={e=>{e.preventDefault();if(dis.trim()){addDistraction(dis.trim());D('')}}}><input aria-label="Hal yang mengalihkan perhatian" className={field} value={dis} onChange={e=>D(e.target.value)} placeholder="Apa yang mengganggu fokus?"/><Button icon="plus" label="Tambahkan distraksi"/></form>{distractions.map((s,i)=><p key={i} className="border-b border-line py-2">{s}</p>)}</Panel></div></div>
  </>
}
function FinancePage({items,open,budget,onBudget}: {items:Entry[];open:Open;budget:number;onBudget:()=>void}) {
  const [month,M]=useState(today.slice(0,7)),[filter,F]=useState('Semua transaksi')
  const monthly=items.filter(e=>e.date.startsWith(month)), sum=totals(monthly), all=totals(items)
  const spend=categories.wallet.map((c,i)=>({c,i,amount:monthly.filter(e=>e.status==='Pengeluaran'&&e.category===c).reduce((a,e)=>a+e.amount,0)})).filter(e=>e.amount>0)
  let offset=0
  const segments=spend.map(e=>{const start=offset;offset+=e.amount/sum.expense*100;return `${fills[e.i%6]} ${start}% ${offset}%`})
  const chart=Array.from({length:4},(_,i)=>totals(monthly.filter(e=>Math.min(3,Math.floor((Number(e.date.slice(8))-1)/8))===i)))
  return <><Heading title="Keuangan" sub={describe.wallet} action={<div className="flex flex-wrap gap-2"><Button icon="plus" onClick={()=>open('wallet',undefined,{status:'Pengeluaran',category:'Makanan'})}>Tambah Pengeluaran</Button><Button primary icon="plus" onClick={()=>open('wallet',undefined,{status:'Pemasukan',category:'Lainnya'})}>Tambah Pemasukan</Button></div>}/>
    <div className="flex flex-wrap items-center gap-2"><input type="month" aria-label="Bulan laporan keuangan" className={`${field} w-auto`} value={month} onChange={e=>e.target.value&&M(e.target.value)}/><Button onClick={onBudget}>Atur Anggaran</Button></div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><Metric icon="wallet" color={0} label="Saldo keseluruhan" value={money(all.balance)} detail="Dari seluruh transaksi"/><Metric icon="plus" color={2} label="Pemasukan" value={money(sum.income)} detail="Bulan terpilih"/><Metric icon="wallet" color={5} label="Pengeluaran" value={money(sum.expense)} detail="Bulan terpilih"/><Metric icon="goals" color={3} label="Anggaran bulanan" value={money(budget)} detail={sum.expense>budget?'Anggaran terlampaui':`${money(budget-sum.expense)} tersisa`}/></div>
    <div className="grid gap-4 lg:grid-cols-2"><Panel title="Pemasukan dan Pengeluaran" sub="Perbandingan per pekan di bulan terpilih."><Bars labels={chart.map((_,i)=>`Pekan ${i+1}`)} values={chart.map(e=>e.income)} secondary={chart.map(e=>e.expense)}/><div className="mt-3 flex flex-wrap gap-1"><Badge>Pemasukan</Badge><Badge color={5}>Pengeluaran</Badge></div></Panel>
    <Panel title="Kategori Pengeluaran">{spend.length?<div className="flex flex-wrap items-center justify-center gap-5 sm:justify-start"><div role="img" aria-label="Komposisi pengeluaran menurut kategori" className="grid size-32 shrink-0 place-items-center rounded-full" style={{background:`conic-gradient(${segments.join(',')})`}}><div className="size-[82px] rounded-full bg-white"/></div><div className="min-w-40 flex-1 space-y-2">{spend.map(e=><div key={e.c} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{background:fills[e.i%6]}}/><span className="flex-1">{e.c}</span><strong>{pct(e.amount,sum.expense)}%</strong></div>)}</div></div>:<Empty/>}</Panel>
    <Panel title="Riwayat Transaksi" action={<Select values={['Semua transaksi','Pemasukan','Pengeluaran']} value={filter} onChange={F} label="Jenis transaksi"/>}>{monthly.filter(e=>filter==='Semua transaksi'||e.status===filter).length?monthly.filter(e=>filter==='Semua transaksi'||e.status===filter).slice().reverse().map(e=><button key={e.id} onClick={()=>open('wallet',e)} className="flex min-h-14 w-full items-center justify-between gap-2 border-b border-line py-2 text-left last:border-0 hover:text-brand"><span><strong>{e.title}</strong><span className="block text-muted">{e.category} · {dateLabel(e.date)}</span></span><Badge color={e.status==='Pemasukan'?2:5}>{e.status==='Pemasukan'?'+':'−'} {money(e.amount)}</Badge></button>):<Empty/>}</Panel>
    <div className="grid content-start gap-4"><Panel title="Anggaran & Tabungan"><p className="mb-2 font-bold">{money(sum.expense)} dari {money(budget)}</p><Progress value={budget?pct(sum.expense,budget):0} color={sum.expense>budget?fills[4]:fills[3]}/><p className="mt-4 font-bold">Dana darurat · {money(all.savings)} / Rp 5.000.000</p><div className="mt-2"><Progress value={pct(all.savings,5000000)} color={fills[2]}/></div></Panel>
    <Panel title="Pembayaran Berulang & Tagihan">{items.filter(e=>e.repeat!=='Tidak berulang'&&e.status==='Pengeluaran').map(e=><button key={e.id} onClick={()=>open('wallet',e)} className="flex min-h-11 w-full items-center justify-between gap-2 text-left hover:text-brand"><span>{e.title}<span className="block text-muted">{e.repeat}</span></span><strong>{money(e.amount)}</strong></button>)}</Panel></div></div>
  </>
}
function ReminderPage({items,open,update,remove,history}: {items:Entry[];open:Open;update:Update;remove:(kind:Kind,e:Entry)=>void;history:string[]}) {
  const [tab,T]=useState('Hari Ini'),[q,Q]=useState(''),[p,P]=useState('Semua prioritas'),[cat,C]=useState('Semua kategori')
  const visible=items.filter(e=>matches(e,q)&&(p==='Semua prioritas'||e.priority===p)&&(cat==='Semua kategori'||e.category===cat)&&(tab==='Selesai'?e.status==='Selesai':e.status!=='Selesai'&&(tab==='Hari Ini'?e.date<=today:e.date>today))).sort((a,b)=>`${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))
  function snooze(e:Entry,n:number) { const base=new Date(`${e.date}T${e.time}`);base.setMinutes(base.getMinutes()+n);update('bell',{...e,date:iso(base),time:timeText(base.getHours()*60+base.getMinutes()),status:`Ditunda ${n} menit`}) }
  return <><Heading title="Pusat Pengingat" sub={describe.bell} action={<Button icon="plus" primary onClick={()=>open('bell')}>Tambah Pengingat</Button>}/>
  <div className={`${card} flex flex-wrap items-center gap-2 p-3`}><Search value={q} set={Q} placeholder="Cari pengingat…"/><Select label="Prioritas pengingat" values={['Semua prioritas',...priorities]} value={p} onChange={P}/><Select label="Kategori pengingat" values={['Semua kategori',...categories.bell]} value={cat} onChange={C}/></div>
  <Tabs items={['Hari Ini','Mendatang','Selesai','Riwayat']} value={tab} set={T}/>
  {tab==='Riwayat'?<Panel title="Riwayat Notifikasi">{history.length?history.map((s,i)=><div key={i} className="border-b border-line py-3">{s}</div>):<Empty text="Aktivitas pengingat selama sesi ini akan tampil di sini."/>}</Panel>:visible.length?<div className="grid gap-3 lg:grid-cols-2">{visible.map(e=><article className={`${card} p-4`} key={e.id}><div className="flex items-start gap-2.5"><TileIcon name={e.category==='Pembayaran'?'wallet':e.category==='Kebiasaan'?'habit':'bell'} color={3}/><div className="min-w-0 flex-1"><h2 className="text-base font-extrabold">{e.title}</h2><p className="mt-1 text-muted">{e.desc||e.category}</p></div><Badge color={e.status==='Selesai'?2:3}>{e.status==='Belum dimulai'?'Terjadwal':e.status}</Badge></div><div className="my-3 flex flex-wrap gap-2"><Badge>{dateLabel(e.date)} · {e.time}</Badge><Badge color={e.priority==='Tinggi'||e.priority==='Mendesak'?4:1}>{e.priority}</Badge><Badge color={3}>{e.repeat}</Badge></div><div className="flex flex-wrap gap-2">{e.status!=='Selesai'&&<><Button onClick={()=>snooze(e,5)}>Tunda 5 mnt</Button><Button onClick={()=>snooze(e,15)}>Tunda 15 mnt</Button><Button primary icon="check" onClick={()=>update('bell',{...e,status:'Selesai'})}>Selesai</Button></>}<Button onClick={()=>open('bell',e)}>Ubah</Button><Button icon="close" label={`Hapus ${e.title}`} onClick={()=>remove('bell',e)}/></div></article>)}</div>:<Empty text="Tidak ada pengingat yang cocok."/>}</>
}
function GoalsPage({items,open,update,remove}: {items:Entry[];open:Open;update:Update;remove:(kind:Kind,e:Entry)=>void}) {
  const [view,V]=useState('Aktif')
  const visible=items.filter(e=>view==='Aktif'?e.progress<100:e.progress===100)
  return <><Heading title="Tujuan & Pencapaian" sub={describe.goals} action={<Button primary icon="plus" onClick={()=>open('goals',undefined,{repeat:'Bulanan'})}>Tambah Tujuan</Button>}/><Tabs items={['Aktif','Arsip pencapaian']} value={view} set={V}/><div className="grid gap-4 lg:grid-cols-2">{visible.length?visible.map(e=><Panel key={e.id} title={e.title} sub={`${e.category} · ${e.repeat} · ${dateLabel(e.date)}`} action={<Button onClick={()=>open('goals',e)}>Ubah</Button>}><div className="mb-2 flex justify-between gap-2 font-bold"><span>Kemajuan</span><span>{e.progress}%</span></div><Progress value={e.progress}/>{e.desc&&<p className="mt-3 text-muted">{e.desc}</p>}{e.list.map(s=><div key={s} className="mt-1 flex items-center gap-2"><Check label={s} checked={e.done.includes(s)} onChange={()=>{const done=e.done.includes(s)?e.done.filter(x=>x!==s):[...e.done,s];update('goals',{...e,done,progress:pct(done.length,e.list.length)})}}/>{s}</div>)}<div className="mt-3 flex flex-wrap gap-2"><Button onClick={()=>update('goals',{...e,progress:e.progress===100?0:100,done:e.progress===100?[]:e.list})}>{e.progress===100?'Buka kembali':'Tandai tercapai'}</Button><Button onClick={()=>remove('goals',e)}>Hapus</Button></div></Panel>):<Empty/>}</div></>
}
function LibraryPage({items,open,remove}: {items:Entry[];open:Open;remove:(kind:Kind,e:Entry)=>void}) {
  const [q,Q]=useState(''),[cat,C]=useState('Semua kategori')
  const visible=items.filter(e=>matches(e,q)&&(cat==='Semua kategori'||e.category===cat))
  return <><Heading title="Pustaka Sumber" sub={describe.bookmark} action={<Button primary icon="plus" onClick={()=>open('bookmark',undefined,{category:'Belajar'})}>Simpan Sumber</Button>}/><div className="flex flex-wrap gap-2"><Search value={q} set={Q} placeholder="Cari judul atau tag…"/><Select values={['Semua kategori',...categories.bookmark]} value={cat} onChange={C} label="Kategori sumber"/></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{visible.length?visible.map((e,i)=><Panel key={e.id} title={e.title} sub={e.category} action={<TileIcon name="bookmark" color={i%6}/>}><p className="mb-2 break-all text-muted">{e.desc}</p>{e.tag&&<Badge>{e.tag}</Badge>}<div className="mt-2 flex flex-wrap gap-2"><a href={e.desc} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 rounded-md font-bold text-brand hover:underline">Buka sumber <Icon name="arrow" size={16}/></a><Button onClick={()=>open('bookmark',e)}>Ubah</Button><Button icon="close" label={`Hapus ${e.title}`} onClick={()=>remove('bookmark',e)}/></div></Panel>):<Empty/>}</div></>
}
const prompts=['Apa pencapaian terbesarku tahun ini?','Apa yang kupelajari?','Tantangan apa yang berhasil kuatasi?','Kebiasaan apa yang memperbaiki hidupku?','Apa yang ingin kuperbaiki?','Apa yang kusyukuri?']
const nextPrompts=['Lima tujuan tahunan utama','Keterampilan untuk dipelajari','Kebiasaan yang ingin dibangun','Target keuangan','Tonggak pribadi']
function yearInfo(year:number,data:Data,sessions:Session[]) {
  const y=String(year), old=year!==initialYear, diff=initialYear-year
  const tasks=data.tasks.filter(e=>e.status===statuses[2]||e.status===statuses[3]&&e.progress===100)
  const monthly=months.map((_,i)=>{const prefix=`${y}-${String(i+1).padStart(2,'0')}`;return old?(i*7+diff*11)%19+5:tasks.filter(e=>(e.updated||e.date).startsWith(prefix)).length})
  const yearDays=year===initialYear?Math.round((Date.UTC(initialYear,Number(today.slice(5,7))-1,Number(today.slice(8)))-Date.UTC(initialYear,0,1))/86400000)+1:365
  const habit=data.habit.reduce((n,e)=>n+e.checks.filter(d=>d.startsWith(y)).length,0)
  const finance=totals(data.wallet.filter(e=>e.date.startsWith(y)))
  const focus=old?68+diff*18:Math.round(sessions.filter(e=>e.date.startsWith(y)).reduce((n,e)=>n+e.seconds,0)/360)/10
  const stats=[
    ['Tugas selesai',monthly.reduce((a,b)=>a+b,0),'tasks',1],['Jam fokus',`${focus.toLocaleString('id-ID')} jam`,'focus',5],
    ['Konsistensi kebiasaan',`${old?79-diff*4:pct(habit,yearDays*data.habit.length)}%`,'habit',2],
    ['Catatan dibuat',old?36+diff*7:data.notes.filter(e=>e.date.startsWith(y)).length,'notes',4],
    ['Tujuan tercapai',old?7+diff:data.goals.filter(e=>e.progress===100&&(e.updated||e.date).startsWith(y)).length,'goals',0],
    ['Tabungan tahunan',money(old?3500000+diff*250000:finance.savings),'wallet',2], ['Total pengeluaran',money(old?18740000+diff*510000:finance.expense),'wallet',3],
  ] as const
  const highlights=['Atur ritme dan prioritas','Tinjau rutinitas belajar','Luangkan waktu untuk fokus','Susun ulang ruang kerja','Jaga kebiasaan kesehatan','Tinjau progres tengah tahun','Perbarui keterampilan','Buat langkah baru','Rapikan catatan penting','Periksa anggaran','Selesaikan proyek utama','Renungkan pencapaian']
  return {monthly,stats,highlights,best:monthly.indexOf(Math.max(...monthly))}
}
function YearPage({data,sessions,year,setYear,text,edit,report}: {data:Data;sessions:Session[];year:number;setYear:(n:number)=>void;text:Record<string,string>;edit:(key:string,value:string)=>void;report:()=>void}) {
  const {monthly,stats,highlights,best}=yearInfo(year,data,sessions)
  const [mode,M]=useState('Tahunan')
  const scope=mode==='Harian'?[today]:mode==='Mingguan'?week:Array.from({length:Number(today.slice(8))},(_,i)=>`${today.slice(0,7)}-${String(i+1).padStart(2,'0')}`)
  const relevant=data.tasks.filter(e=>scope.includes(e.updated||e.date)&&e.status!==statuses[3])
  const allocation=categories.clock.map(c=>[c,data.clock.filter(e=>e.category===c&&e.date.startsWith(String(year))).reduce((n,e)=>n+minutes(e.end)-minutes(e.time),0)] as const).filter(([,n])=>n)
  return <><Heading title="Tinjauan Tahunan" sub="Rayakan kemajuan, temukan pola, dan rencanakan langkah berikutnya." action={<Button primary icon="spark" onClick={report}>Buat Laporan Tahunan</Button>}/>
  <div className="flex flex-wrap items-center gap-3"><Tabs items={['Harian','Mingguan','Bulanan','Tahunan']} value={mode} set={M}/>{mode==='Tahunan'&&<Select label="Tahun laporan" values={[initialYear,initialYear-1,initialYear-2].map(String)} value={String(year)} onChange={s=>setYear(Number(s))}/>}</div>
  {mode!=='Tahunan'?<><div className="grid gap-3 md:grid-cols-3"><Metric icon="tasks" color={1} label="Tugas selesai" value={`${relevant.filter(e=>e.status===statuses[2]).length}/${relevant.length}`} detail={mode}/><Metric icon="habit" color={2} label="Pencatatan kebiasaan" value={data.habit.reduce((n,e)=>n+e.checks.filter(d=>scope.includes(d)).length,0)} detail={mode}/><Metric icon="clock" color={5} label="Waktu terjadwal" value={hours(data.clock.filter(e=>scope.includes(e.date)).reduce((n,e)=>n+minutes(e.end)-minutes(e.time),0))} detail={mode}/></div><Panel title={`Refleksi ${mode}`}><label className="grid gap-2 font-semibold">Apa yang berjalan baik dan apa langkah perbaikanku?<textarea className={field} rows={4} value={text[`${today}-${mode}`]||''} onChange={e=>edit(`${today}-${mode}`,e.target.value)}/></label></Panel></>:<>
  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([label,value,icon,color])=><Metric key={label} label={label} value={value} icon={icon} color={color} detail={year===initialYear?'Data ruang kerja saat ini':`Contoh data ${year}`}/>)}</div>
  <div className="grid gap-4 lg:grid-cols-2"><Panel title="Produktivitas Tahunan" sub={monthly[best]?`Bulan teraktif: ${months[best]}`:'Belum ada tugas yang diselesaikan.'}><Bars labels={months.map(x=>x.slice(0,3))} values={monthly}/></Panel><Panel title="Konsistensi Kebiasaan" sub="Pencatatan kebiasaan per bulan."><div className="grid grid-cols-4 gap-2 sm:grid-cols-6">{months.map((m,i)=>{const n=year!==initialYear?(i*13+year)%28+5:data.habit.reduce((a,e)=>a+e.checks.filter(d=>d.startsWith(`${year}-${String(i+1).padStart(2,'0')}`)).length,0);return <div key={m} className={`grid min-h-14 place-items-center rounded-xl ${n?'bg-[#d9f3e6] text-[#245d42]':'bg-canvas text-muted'}`} aria-label={`${m}: ${n} catatan`}><span className="text-xs font-bold">{m.slice(0,3)}</span><strong>{n}</strong></div>})}</div></Panel></div>
  <div className="grid gap-4 lg:grid-cols-2"><Panel title="Alokasi Waktu">{allocation.length?allocation.map(([c,n])=><div key={c} className="mb-3 grid gap-2"><div className="flex justify-between"><strong>{c}</strong><span>{hours(n)}</span></div><Progress value={pct(n,allocation.reduce((a,[,v])=>a+v,0))} color={fills[tone(c)]}/></div>):<Empty text="Tidak ada blok waktu yang tercatat untuk tahun ini."/>}</Panel><Panel title="Linimasa Aktivitas & Tujuan">{monthly.some(Boolean)?months.map((m,i)=>monthly[i]?<div key={m} className="flex min-h-11 items-center justify-between gap-2 border-b border-line"><strong>{m}</strong><span>{monthly[i]} tugas selesai</span></div>:null):<Empty/>}<div className="mt-3"><Badge>{stats[4][1]} tujuan tercapai</Badge></div></Panel></div>
  <Panel title="Sorotan Bulanan" sub="Jejak pencapaian dari Januari hingga Desember."><div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">{months.map((m,i)=>{const prefix=`${year}-${String(i+1).padStart(2,'0')}`, achieved=year===initialYear?data.goals.filter(e=>e.progress===100&&(e.updated||e.date).startsWith(prefix)).length:Math.floor(Number(stats[4][1])/12)+(i<Number(stats[4][1])%12?1:0);return <div key={m} className={`rounded-xl p-3 ${monthly[i]?'bg-[#f2ebff]':'bg-canvas'}`}><h3 className="font-extrabold">{m}</h3><p className="my-1 text-muted">{year===initialYear?(monthly[i]?'Aktivitas tercatat':'Belum ada sorotan'):highlights[i]}</p><Badge>{monthly[i]} tugas · {achieved} tujuan</Badge></div>})}</div></Panel>
  <div className="grid gap-4 lg:grid-cols-2">{[['Refleksi Pribadi',prompts],['Rencana Tahun Depan',nextPrompts]].map(([heading,items])=><Panel key={String(heading)} title={String(heading)} sub="Jawaban tersimpan selama sesi ini."><div className="grid gap-3">{(items as string[]).map(p=><label key={p} className="grid gap-1 font-semibold">{p}<textarea className={field} rows={2} value={text[`${year}-${p}`]||''} onChange={e=>edit(`${year}-${p}`,e.target.value)} placeholder="Tulis pemikiranmu…"/></label>)}</div></Panel>)}</div></>}
  </>
}
function downloadReport(year:number,data:Data,sessions:Session[],reflection:Record<string,string>) {
  const {stats,monthly,highlights}=yearInfo(year,data,sessions)
  const lines=[`Laporan Pribadi Arnyay ${year}`,'',...stats.map(([l,v])=>`${l}: ${v}`),'','Sorotan bulanan',...months.map((m,i)=>`${m}: ${monthly[i]} tugas selesai${year!==initialYear?` — ${highlights[i]}`:''}`),'','Refleksi & Rencana',...[...prompts,...nextPrompts].map(p=>`${p}\n${reflection[`${year}-${p}`]||'Belum diisi.'}`)]
  const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'})); const link=document.createElement('a');link.href=url;link.download=`arnyay-laporan-${year}.txt`;link.click();URL.revokeObjectURL(url)
}
const initialSessions:Session[]=[{date:today,seconds:1500,label:'Sesi fokus'},{date:shift(today,-1),seconds:1800,label:'Sesi fokus'},{date:shift(today,-2),seconds:1500,label:'Sesi fokus'}]
export default function App() {
  const [data,SD]=useState<Data>(seed),[page,SP]=useState('home'),[collapse,SC]=useState(false),[drawer,SDR]=useState(false)
  const [target,ST]=useState(today),[activeNote,SN]=useState(seed.notes[0].id),[booksList,SB]=useState(books)
  const [editor,SE]=useState<Editor|null>(null),[modal,SM]=useState(''),[deleting,SR]=useState<{kind:Kind;item:Entry}|null>(null)
  const [q,Q]=useState(''),[searchOpen,SS]=useState(false),[unread,SU]=useState(true),[toast,STO]=useState(''),[tasksHistory,TH]=useState<string[]>([]),[notificationHistory,NH]=useState<string[]>([])
  const [name,SNAME]=useState('Aruna'),[greeting,SG]=useState(true),[notifications,SNOT]=useState(true),[year,SY]=useState(initialYear),[reflection,SREF]=useState<Record<string,string>>({})
  const [budget,SBUD]=useState(2000000),[sessions,SSE]=useState<Session[]>(initialSessions),[distractions,SDIS]=useState<string[]>([])
  const [mode,SMODE]=useState('Fokus'),[durations,SDUR]=useState<Record<string,number>>({'Fokus':25,'Istirahat pendek':5,'Istirahat panjang':15}),[left,SL]=useState(1500),[running,SRUN]=useState(false)
  const desktopSearch=useRef<HTMLInputElement>(null), mobileSearch=useRef<HTMLInputElement>(null), toastTimer=useRef<number>(0)
  const expire=useRef(0)
  const tell=(s:string)=>{STO(s);window.clearTimeout(toastTimer.current);toastTimer.current=window.setTimeout(()=>STO(''),3400)}
  useEffect(()=>()=>window.clearTimeout(toastTimer.current),[])
  const go:Navigate=s=>{SP(s);SDR(false);SS(false);Q('');window.scrollTo(0,0)}
  const selectNote=(e:Entry)=>{SN(e.id);go('notes')}
  const open:Open=(kind,item,patch)=>{SM(''); SE({kind,fresh:!item,item:item||make('',{category:categories[kind][0],...patch})})}
  const update:Update=(kind,item)=>{
    SD(d=>({...d,[kind]:d[kind].some(e=>e.id===item.id)?d[kind].map(e=>e.id===item.id?item:e):[item,...d[kind]]}))
    if(kind==='tasks') TH(h=>[`${item.title} — ${item.status}`,...h])
    if(kind==='bell'){NH(h=>[`${item.title} — ${item.status===statuses[0]?'Terjadwal':item.status}, ${dateLabel(item.date)} pukul ${item.time}`,...h]);if(item.status!=='Selesai'&&notifications)SU(true)}
  }
  const validate=(kind:Kind,item:Entry)=>{
    if(!item.title) return 'Judul tidak boleh kosong.'
    if(['clock','calendar'].includes(kind)&&(minutes(item.end)<=minutes(item.time)||minutes(item.end)>1440)) return 'Waktu selesai harus setelah waktu mulai dan paling lambat pukul 24:00.'
    if(kind==='clock'&&data.clock.some(e=>e.id!==item.id&&e.date===item.date&&minutes(e.time)<minutes(item.end)&&minutes(e.end)>minutes(item.time))) return 'Blok ini bertumpang tindih dengan jadwal lain. Pilih waktu yang berbeda.'
  }
  const remove=(kind:Kind,item:Entry)=>{SE(null);SR({kind,item})}
  const save=(item:Entry)=>{
    if(!editor)return
    const {kind,fresh}=editor
    const issue=validate(kind,item);if(issue)return issue
    update(kind,item);SE(null);tell(`${itemNames[kind]} ${fresh?'ditambahkan':'diperbarui'}.`)
    if(kind==='notes'){SN(item.id);if(page!=='notes')go('notes')}
    if(kind==='clock')ST(item.date)
  }
  const setRunning=(b:boolean)=>{if(b)expire.current=Date.now()+left*1000;SRUN(b)}
  const reset=()=>{SRUN(false);SL(durations[mode]*60)}
  useEffect(()=>{
    if(!running)return
    const tick=()=>{const n=Math.max(0,Math.ceil((expire.current-Date.now())/1000));SL(n);if(n===0){SRUN(false);if(mode==='Fokus')SSE(s=>[{date:iso(new Date()),seconds:durations[mode]*60,label:'Sesi fokus'},...s]);tell(mode==='Fokus'?'Sesi fokus selesai. Saatnya beristirahat!':'Istirahat selesai. Siap kembali fokus?');SL(durations[mode]*60)}}
    const h=window.setInterval(tick,200);return ()=>window.clearInterval(h)
  },[running,mode,durations])
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(window.matchMedia('(min-width: 768px)').matches)desktopSearch.current?.focus();else{SM('search');window.setTimeout(()=>mobileSearch.current?.focus(),50)}}
      if(e.key==='Escape'){SS(false);SDR(false)}
    }
    window.addEventListener('keydown',key);return ()=>window.removeEventListener('keydown',key)
  },[])
  const results=(['tasks','notes','calendar'] as Kind[]).flatMap(kind=>data[kind].filter(e=>q.trim()&&matches(e,q.trim())).slice(0,5).map(e=>({kind,e})))
  const searchList=()=>q.trim()?results.length?<div className="grid gap-1">{results.map(({kind,e})=><button type="button" className="flex min-h-12 items-center gap-2 rounded-xl px-2 text-left hover:bg-canvas" key={e.id} onClick={()=>{SM('');SS(false);Q('');if(kind==='notes')selectNote(e);else{go(kind);open(kind,e)}}}><TileIcon name={kind} color={kind==='notes'?4:1}/><span><strong>{e.title}</strong><span className="block text-muted">{itemNames[kind]} · {e.category}</span></span></button>)}</div>:<Empty text="Tidak ada tugas, catatan, atau acara yang cocok."/>:<p className="p-2 text-muted">Ketik untuk mencari tugas, catatan, dan acara.</p>
  const navButton=(s:string,l:string)=> <button key={s} type="button" title={l} aria-current={page===s?'page':undefined} aria-label={l} onClick={()=>go(s)} className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl px-2.5 text-left text-[14px] leading-tight transition ${page===s?'bg-[#ede5ff] font-extrabold text-[#6041b3]':'font-semibold text-muted hover:bg-[#f5f1fa] hover:text-ink'} ${collapse?'lg:justify-center':''}`}><Icon name={s} size={17}/><span className={collapse?'lg:hidden':''}>{l}</span>{page===s&&<span aria-hidden className={`ml-auto size-1.5 shrink-0 rounded-full bg-[#8964df] ${collapse?'lg:hidden':''}`}/>}</button>
  const notificationItems=data.bell.filter(e=>e.status!=='Selesai').sort((a,b)=>`${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))
  return <div className="min-h-screen">
    {drawer&&<button type="button" aria-label="Tutup menu navigasi" onClick={()=>SDR(false)} className="fixed inset-0 z-30 bg-ink/25 lg:hidden"/>}
    <aside id="navigation" aria-label="Navigasi utama" className={`fixed inset-y-0 left-0 z-40 flex w-[240px] flex-col border-r border-line bg-white px-3.5 transition-transform ${drawer?'visible translate-x-0':'invisible -translate-x-full'} lg:visible lg:translate-x-0 ${collapse?'lg:w-[76px]':''}`}>
      <div className="flex h-[72px] shrink-0 items-center border-b border-line"><button className={`flex min-h-11 min-w-11 flex-1 items-center gap-2 rounded-lg px-2 text-left ${collapse?'lg:justify-center lg:px-0':''}`} onClick={()=>go('home')} aria-label="Arnyay — Dasbor"><Flower/><span className={`text-[23px] font-extrabold tracking-[-.06em] ${collapse?'lg:hidden':''}`}>Arnyay<span className="text-brand">.</span></span></button><button aria-label="Tutup navigasi" onClick={()=>SDR(false)} className="grid size-11 place-items-center rounded-xl lg:hidden"><Icon name="close"/></button></div>
      <nav className="min-h-0 flex-1 overflow-y-auto pt-4 pb-2">{nav.map(g=><div key={g[0]} className="mb-4"><p className={`mb-1 px-2.5 text-xs font-extrabold tracking-[.085em] text-muted ${collapse?'lg:sr-only':''}`}>{g[0]}</p>{g.slice(1).map(pair=>typeof pair!=='string'&&navButton(pair[0],pair[1]))}</div>)}</nav>
      <div className="shrink-0 border-t border-line pt-2 pb-3">{navButton('settings','Pengaturan')}{navButton('help','Bantuan & Dukungan')}<button onClick={()=>go('profile')} className={`mt-2 flex min-h-[56px] w-full items-center gap-2.5 rounded-xl border border-line bg-[#faf8ff] px-2 text-left hover:bg-[#eee6ff] ${collapse?'lg:justify-center lg:px-0':''}`} aria-label="Profil Saya"><Avatar/><span className={`min-w-0 flex-1 ${collapse?'lg:hidden':''}`}><strong className="block truncate">{name} Pratama</strong><span className="block truncate text-muted">Ruang pribadi</span></span><span className={collapse?'lg:hidden':''}><Icon name="down" size={15}/></span></button></div>
    </aside>
    <div className={`min-w-0 ${collapse?'lg:pl-[76px]':'lg:pl-[240px]'}`}>
      <header className="sticky top-0 z-20 flex min-h-[72px] items-center justify-between gap-2 border-b border-line bg-white px-3 sm:gap-4 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <button className="grid size-11 shrink-0 place-items-center rounded-xl text-muted hover:bg-canvas lg:hidden" aria-label="Buka navigasi" aria-expanded={drawer} aria-controls="navigation" onClick={()=>SDR(!drawer)}><Icon name="panel"/></button>
          <button className="hidden size-11 shrink-0 place-items-center rounded-xl text-muted hover:bg-canvas lg:grid" aria-label={collapse?'Perluas sidebar':'Ciutkan sidebar'} aria-expanded={!collapse} aria-controls="navigation" onClick={()=>SC(!collapse)}><Icon name="panel"/></button>
          <div className="relative hidden w-full max-w-[400px] md:block" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))SS(false)}}>
            <label className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-[#f7f5fb] px-3 text-muted"><Icon name="search" size={18}/><input ref={desktopSearch} aria-label="Pencarian global" placeholder="Cari tugas, catatan, atau acara…" className="w-full min-w-0 bg-transparent py-2 text-ink placeholder:text-muted" value={q} onFocus={()=>SS(true)} onChange={e=>{Q(e.target.value);SS(true)}}/><kbd className="shrink-0 rounded-md border border-line bg-white px-1.5 py-0.5 text-xs font-bold">Ctrl K</kbd></label>
            {searchOpen&&<div className="absolute inset-x-0 top-full mt-2 max-h-[65dvh] overflow-auto rounded-2xl border border-line bg-white p-2 shadow-lg">{searchList()}</div>}
          </div>
          <span className="truncate text-base font-extrabold md:hidden">Arnyay<span className="text-brand">.</span></span>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
          <button className="grid size-11 place-items-center rounded-xl text-muted hover:bg-canvas md:hidden" aria-label="Pencarian global" onClick={()=>SM('search')}><Icon name="search"/></button>
          <button className="relative grid size-11 place-items-center rounded-xl text-muted hover:bg-canvas" aria-label={unread&&notifications?'Notifikasi baru':'Pusat notifikasi'} onClick={()=>{SU(false);SM('notifications')}}><Icon name="bell"/>{unread&&notifications&&<span className="absolute top-2.5 right-2.5 size-2.5 rounded-full border-2 border-white bg-[#c96695]"/>}</button>
          <Button icon="plus" primary label="Tambah cepat" onClick={()=>SM('quick')}><span className="hidden sm:inline">Tambah Cepat</span></Button>
          <button className="grid size-11 place-items-center rounded-full hover:bg-canvas" onClick={()=>go('profile')} aria-label="Buka profil"><Avatar/></button>
        </div>
      </header>
      <main className="mx-auto grid max-w-[1536px] gap-5 px-3 py-5 sm:gap-5 sm:px-6 lg:px-7 lg:py-6">
        {page==='home'&&<Dashboard data={data} go={go} open={open} update={update} note={selectNote} name={name} greeting={greeting}/>}
        {page==='tasks'&&<TaskPage items={data.tasks} open={open} update={update} remove={remove} history={tasksHistory}/>}
        {page==='notes'&&<NotesPage items={data.notes} booksList={booksList} active={activeNote} setActive={SN} open={open} update={update} remove={remove} appendBook={()=>SM('book')}/>}
        {page==='calendar'&&<CalendarPage data={data} open={open} target={target} setTarget={ST}/>}
        {page==='clock'&&<ClockPage items={data.clock} open={open} target={target} setTarget={ST} move={item=>{const issue=validate('clock',item);if(issue)tell(issue);else{update('clock',item);tell('Blok waktu dipindahkan.')}}}/>}
        {page==='habit'&&<HabitPage items={data.habit} open={open} update={update} go={go} remove={remove}/>}
        {page==='focus'&&<FocusPage mode={mode} setMode={s=>{if(s!==mode){SRUN(false);SMODE(s);SL(durations[s]*60)}}} durations={durations} setDuration={n=>{SRUN(false);SDUR(d=>({...d,[mode]:n}));SL(n*60)}} left={left} running={running} setRunning={setRunning} reset={reset} sessions={sessions} distractions={distractions} addDistraction={s=>{SDIS(d=>[s,...d]);tell('Distraksi dicatat.')}}/>}
        {page==='goals'&&<GoalsPage items={data.goals} open={open} update={update} remove={remove}/>}
        {page==='wallet'&&<FinancePage items={data.wallet} open={open} budget={budget} onBudget={()=>SM('budget')}/>}
        {page==='bell'&&<ReminderPage items={data.bell} open={open} update={update} remove={remove} history={notificationHistory}/>}
        {page==='bookmark'&&<LibraryPage items={data.bookmark} open={open} remove={remove}/>}
        {page==='chart'&&<YearPage data={data} sessions={sessions} year={year} setYear={SY} text={reflection} edit={(k,v)=>SREF(s=>({...s,[k]:v}))} report={()=>SM('report')}/>}
        {page==='profile'&&<><Heading title="Profil Saya" sub="Profil contoh untuk ruang kerja pribadimu."/><Panel title="Identitas Tampilan" action={<Avatar/>}><form className="grid max-w-md gap-3" onSubmit={e=>{e.preventDefault();const n=String(new FormData(e.currentTarget).get('name')).trim();if(n){SNAME(n);tell('Nama tampilan diperbarui.')}}}><label className="grid gap-2 font-semibold">Nama panggilan<input name="name" defaultValue={name} className={field} required maxLength={35}/></label><div><Button primary>Simpan nama</Button></div></form></Panel></>}
        {page==='settings'&&<><Heading title="Pengaturan" sub="Sesuaikan tampilan dan pemberitahuan selama sesi ini."/><Panel title="Preferensi"><div className="flex items-center gap-2"><Check label="Tampilkan sapaan" checked={greeting} onChange={()=>SG(!greeting)}/>Tampilkan sapaan di dasbor</div><div className="flex items-center gap-2"><Check label="Tampilkan indikator notifikasi" checked={notifications} onChange={()=>SNOT(!notifications)}/>Tampilkan indikator notifikasi</div><p className="mt-3 text-muted">Perubahan hanya tersimpan selama halaman ini tetap terbuka.</p></Panel></>}
        {page==='help'&&<><Heading title="Bantuan & Dukungan" sub="Panduan singkat menggunakan ruang kerja Arnyay."/><Panel title="Pertanyaan Umum">{[['Bagaimana cara menambah tugas?','Klik Tambah Cepat di bagian atas atau buka Tugas Saya, lalu pilih Tambah Tugas.'],['Apakah data tersimpan permanen?','Tidak. Prototipe ini menyimpan perubahan dalam memori. Memuat ulang halaman akan mengembalikan data contoh.'],['Apakah pengingat dikirim ke perangkat?','Tidak. Pengingat hanya disimulasikan di dalam Arnyay, tanpa notifikasi sistem atau layanan eksternal.']].map(([a,b])=><details key={a} className="border-b border-line"><summary className="min-h-11 py-3 font-bold">{a}</summary><p className="pb-3 text-muted">{b}</p></details>)}</Panel></>}
      </main>
    </div>
    {editor&&<Dialog title={`${editor.fresh?'Tambah':'Ubah'} ${itemNames[editor.kind]}`} close={()=>SE(null)}><EditorForm editor={editor} onSave={save} close={()=>SE(null)} onDelete={()=>remove(editor.kind,editor.item)} booksList={booksList}/></Dialog>}
    {deleting&&<Dialog title={`Hapus ${itemNames[deleting.kind].toLowerCase()}?`} close={()=>SR(null)}><p className="mb-4 text-muted">“{deleting.item.title}” akan dihapus dari sesi ini.</p><div className="flex justify-end gap-2"><Button onClick={()=>SR(null)}>Batal</Button><Button primary onClick={()=>{const {item,kind}=deleting;SD(d=>({...d,[kind]:d[kind].filter(e=>e.id!==item.id)}));if(kind==='tasks')TH(h=>[`${item.title} — Dihapus`,...h]);SR(null);tell(`${itemNames[kind]} dihapus.`)}}>Hapus</Button></div></Dialog>}
    {modal==='quick'&&<Dialog title="Tambah Cepat" close={()=>SM('')}><div className="grid gap-2 sm:grid-cols-2">{kinds.map((k,i)=><button key={k} onClick={()=>open(k,undefined,k==='wallet'?{status:'Pengeluaran'}:k==='habit'?{repeat:'Harian'}:k==='goals'?{repeat:'Bulanan'}:undefined)} className="flex min-h-12 items-center gap-2 rounded-xl border border-line p-2 text-left font-bold hover:bg-canvas"><TileIcon name={k} color={i%6}/>{itemNames[k]}</button>)}</div></Dialog>}
    {modal==='search'&&<Dialog title="Pencarian Global" close={()=>{SM('');Q('')}}><input ref={mobileSearch} autoFocus aria-label="Cari tugas, catatan, atau acara" className={field} value={q} onChange={e=>Q(e.target.value)} placeholder="Cari tugas, catatan, atau acara…"/><div className="mt-2">{searchList()}</div></Dialog>}
    {modal==='notifications'&&<Dialog title="Notifikasi" close={()=>SM('')}><div className="grid gap-2">{notificationItems.length?notificationItems.map(e=><button key={e.id} onClick={()=>{go('bell');open('bell',e)}} className="flex min-h-12 items-center gap-2 rounded-xl border border-line p-2 text-left hover:bg-canvas"><TileIcon name="bell" color={3}/><span><strong>{e.title}</strong><span className="block text-muted">{dateLabel(e.date)} · {e.time}</span></span></button>):<Empty text="Tidak ada notifikasi baru."/>}</div><LinkButton onClick={()=>{SM('');go('bell')}}>Buka pusat pengingat</LinkButton></Dialog>}
    {modal==='book'&&<Dialog title="Buku Catatan Baru" close={()=>SM('')}><form className="grid gap-3" onSubmit={e=>{e.preventDefault();const n=String(new FormData(e.currentTarget).get('book')).trim();if(n&&!booksList.includes(n)){SB(b=>[...b,n]);SM('');tell('Buku catatan ditambahkan.')}else tell('Gunakan nama buku yang berbeda.')}}><label className="grid gap-1 font-semibold">Nama buku<input name="book" className={field} autoFocus required/></label><div className="flex justify-end"><Button primary>Simpan Buku</Button></div></form></Dialog>}
    {modal==='budget'&&<Dialog title="Atur Anggaran Bulanan" close={()=>SM('')}><form className="grid gap-3" onSubmit={e=>{e.preventDefault();SBUD(Number(new FormData(e.currentTarget).get('budget')));SM('');tell('Anggaran bulanan diperbarui.')}}><label className="grid gap-1 font-semibold">Batas pengeluaran (Rp)<input name="budget" type="number" min="1" defaultValue={budget} className={field} autoFocus required/></label><div className="flex justify-end"><Button primary>Simpan Anggaran</Button></div></form></Dialog>}
    {modal==='report'&&<Dialog title={`Laporan Pribadi ${year}`} wide close={()=>SM('')}><div className="mb-4 rounded-xl bg-[#efe6ff] p-5"><Flower/><p className="mt-2 text-lg font-extrabold">Perjalanan {name} sepanjang {year}</p><p className="mt-1 text-muted">{year===initialYear?'Ringkasan dari aktivitas yang tercatat di prototipe ini.':'Simulasi laporan berdasarkan data contoh tahun terpilih.'}</p></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{yearInfo(year,data,sessions).stats.map(([l,v])=><div key={l} className={`${card} p-3`}><p className="text-muted">{l}</p><strong className="break-words">{v}</strong></div>)}</div><div className="mt-4"><Panel title="Pencapaian per Bulan"><Bars labels={months.map(x=>x.slice(0,3))} values={yearInfo(year,data,sessions).monthly}/></Panel></div><div className="mt-4 flex justify-end"><Button primary onClick={()=>downloadReport(year,data,sessions,reflection)}>Unduh Ringkasan</Button></div></Dialog>}
    <div role="status" className={`pointer-events-none fixed right-4 bottom-4 z-50 max-w-[calc(100%-2rem)] rounded-xl bg-ink px-4 py-3 font-semibold text-white shadow-xl ${toast&&!editor&&!modal?'':'sr-only'}`}>{toast}</div>
  </div>
}
