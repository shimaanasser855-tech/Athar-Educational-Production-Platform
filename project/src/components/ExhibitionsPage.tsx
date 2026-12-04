import { useState } from 'react';
import { ArrowLeft, CalendarDays, Check, MapPin, Plus, Store, UsersRound } from 'lucide-react';

const exhibitions = [
  { id: 1, title: 'المعرض السنوي للطلبة', date: '15 ديسمبر 2026', location: 'قاعة الأنشطة · جامعة النور', products: '24 منتجاً', tone: 'from-[#d89a3b] to-[#f0c878]' },
  { id: 2, title: 'سوق المدرسة الإبداعي', date: '22 ديسمبر 2026', location: 'مدرسة الأمل · الفناء الرئيسي', products: '18 منتجاً', tone: 'from-[#0e7a68] to-[#35ae96]' },
  { id: 3, title: 'أسبوع الابتكار الطلابي', date: '08 يناير 2027', location: 'مركز ريادة الأعمال · القاهرة', products: '40 منتجاً', tone: 'from-[#6d62a0] to-[#9a8ac5]' },
];

export default function ExhibitionsPage() {
  const [registered, setRegistered] = useState<number[]>([]);

  return <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div><p className="eyebrow">من الورشة إلى أرض الواقع</p><h1 className="section-title mt-2">المعارض الفعلية</h1><p className="muted mt-3 max-w-2xl">مساحات آمنة ومنظمة يشارك فيها الطالب بمنتجه، يشرح قصته، ويتعلم كيف يعرض ويبيع.</p></div>
      <div className="flex items-center gap-2 rounded-2xl border border-[#dcece5] bg-[#eaf7f1] px-4 py-3 text-xs font-bold text-[#0e7a68]"><Store size={17} /> تحت إشراف المؤسسة التعليمية</div>
    </div>
    <div className="mt-8 rounded-[28px] bg-gradient-to-l from-[#0e7a68] to-[#28a48c] p-7 text-white shadow-[0_20px_45px_rgba(14,122,104,0.18)] md:p-10">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]"><div><p className="text-xs text-white/65">أقرب فعالية</p><h2 className="mt-2 text-2xl font-extrabold md:text-3xl">المعرض السنوي للطلبة</h2><p className="mt-3 text-sm leading-7 text-white/75">يوم كامل لعرض المنتجات، لقاء الزوار، وتبادل الخبرات بين الطلاب.</p></div><div className="rounded-2xl bg-white/15 p-5 text-center backdrop-blur"><strong className="block text-3xl font-extrabold">15</strong><span className="text-xs text-white/75">ديسمبر</span></div></div>
    </div>
    <div className="mt-8 grid gap-5 lg:grid-cols-3">{exhibitions.map((exhibition) => { const isRegistered = registered.includes(exhibition.id); return <article key={exhibition.id} className="soft-card overflow-hidden"><div className={`relative h-36 bg-gradient-to-br ${exhibition.tone} p-5 text-white`}><div className="absolute -left-5 -top-10 h-32 w-32 rounded-full bg-white/10" /><div className="relative flex h-full flex-col justify-between"><span className="flex items-center gap-2 text-xs font-bold"><CalendarDays size={15} /> {exhibition.date}</span><h3 className="text-xl font-extrabold">{exhibition.title}</h3></div></div><div className="p-5"><p className="flex items-center gap-2 text-xs text-[#6d7772]"><MapPin size={15} className="text-[#0e7a68]" /> {exhibition.location}</p><p className="mt-3 flex items-center gap-2 text-xs text-[#6d7772]"><UsersRound size={15} className="text-[#0e7a68]" /> {exhibition.products} متوقع</p><button onClick={() => setRegistered((current) => isRegistered ? current.filter((id) => id !== exhibition.id) : [...current, exhibition.id])} className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold transition ${isRegistered ? 'bg-[#eaf4ef] text-[#0e7a68]' : 'bg-[#0e7a68] text-white hover:bg-[#096653]'}`}>{isRegistered ? <><Check size={15} /> تم حجز المساحة</> : <><Plus size={15} /> احجز مساحة لمنتجك</>}</button></div></article>; })}</div>
    <div className="mt-8 grid gap-4 md:grid-cols-3"><ExhibitionTip title="جهّز وصوّر" text="صورة واضحة وقصة قصيرة تجعل منتجك أسهل في الاكتشاف." /><ExhibitionTip title="سعّر بوعي" text="راجع التكلفة مع المدرب قبل تثبيت سعر البيع." /><ExhibitionTip title="احكِ قصتك" text="اشرح للزوار كيف بدأت الفكرة وكيف صنعت المنتج." /></div>
  </div>;
}

function ExhibitionTip({ title, text }: { title: string; text: string }) { return <div className="soft-card p-5"><div className="flex items-center gap-2 text-sm font-extrabold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#eaf4ef] text-[#0e7a68]"><ArrowLeft size={15} /></span>{title}</div><p className="mt-3 text-xs leading-6 text-[#748078]">{text}</p></div>; }
