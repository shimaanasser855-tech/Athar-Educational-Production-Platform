import { ExternalLink, PlayCircle, Bookmark, Clock3 } from 'lucide-react';

const resources = [
  { title: 'أساسيات تصوير المنتجات بالموبايل', meta: 'تصوير وتسويق · 18 دقيقة', query: 'تصوير المنتجات بالموبايل للمبتدئين', tone: 'bg-[#e8f5ff]' },
  { title: 'مدخل إلى التصميم ثلاثي الأبعاد', meta: 'تقنية وصناعة · 24 دقيقة', query: 'مدخل التصميم ثلاثي الأبعاد للمبتدئين', tone: 'bg-[#eaf4ef]' },
  { title: 'كيف تسعّر منتجك اليدوي؟', meta: 'ريادة أعمال · 12 دقيقة', query: 'تسعير المنتجات اليدوية وحساب التكلفة', tone: 'bg-[#fff4e2]' },
];

export default function AcademyResources() {
  return <section className="mx-auto mt-10 max-w-7xl px-5 pb-12 lg:px-8"><div className="flex items-end justify-between gap-4"><div><p className="eyebrow">تعلم بصري</p><h2 className="section-title mt-2">موارد تقودك للخطوة التالية</h2></div><span className="hidden text-xs text-[#7d8982] sm:block">روابط بحث يوتيوب مرتبطة بالمهارة</span></div><div className="mt-6 grid gap-4 md:grid-cols-3">{resources.map((resource) => <a key={resource.title} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(resource.query)}`} target="_blank" rel="noreferrer" className="soft-card group flex items-center gap-4 p-4 transition hover:-translate-y-1 hover:border-[#b8d9cf]"><span className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${resource.tone} text-[#0e7a68]`}><PlayCircle size={27} strokeWidth={1.6} /></span><span className="min-w-0 flex-1"><strong className="block text-sm leading-6">{resource.title}</strong><span className="mt-1 flex items-center gap-1 text-[11px] text-[#7d8982]"><Clock3 size={12} /> {resource.meta}</span><span className="mt-2 flex items-center gap-1 text-[11px] font-bold text-[#0e7a68]">افتح الموارد <ExternalLink size={12} /></span></span><Bookmark className="text-[#b4c1bb] transition group-hover:text-[#0e7a68]" size={17} /></a>)}</div></section>;
}
