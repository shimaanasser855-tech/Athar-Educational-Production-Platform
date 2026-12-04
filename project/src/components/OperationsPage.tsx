import { useState } from 'react';
import { BarChart3, BookOpen, CheckCircle2, ClipboardCheck, GraduationCap, LayoutDashboard, Settings2, Store, UsersRound } from 'lucide-react';

type Role = 'student' | 'teacher' | 'institution' | 'admin';

const roles: { id: Role; label: string; icon: React.ReactNode }[] = [
  { id: 'student', label: 'طالب', icon: <GraduationCap size={17} /> },
  { id: 'teacher', label: 'مدرب', icon: <BookOpen size={17} /> },
  { id: 'institution', label: 'مؤسسة', icon: <UsersRound size={17} /> },
  { id: 'admin', label: 'إدارة', icon: <Settings2 size={17} /> },
];

const roleData: Record<Role, { title: string; subtitle: string; metrics: [string, string][]; tasks: string[] }> = {
  student: { title: 'لوحة الطالب', subtitle: 'تابع تعلّمك، ورشك، ومنتجاتك في مكان واحد.', metrics: [['3', 'مهارات مسجلة'], ['2', 'ورش مكتملة'], ['1,240', 'ج.م أرباح'], ['68%', 'تقدم الرحلة']], tasks: ['أكمل درس تصوير المنتجات', 'أرسل مشروعك للمراجعة', 'راجع موعد معرض الطلبة'] },
  teacher: { title: 'لوحة المدرب', subtitle: 'راجع أعمال الطلاب وامنحهم الخطوة التالية.', metrics: [['28', 'طالباً نشطاً'], ['12', 'مشروعاً للمراجعة'], ['4', 'ورش قادمة'], ['86%', 'متوسط التقدم']], tasks: ['مراجعة 5 منتجات في الانتظار', 'إضافة جلسة تدريب جديدة', 'إرسال ملاحظات لشيماء'] },
  institution: { title: 'لوحة المؤسسة', subtitle: 'أدر الورش والمعارض والعائد بطريقة واضحة.', metrics: [['124', 'طالباً مشاركاً'], ['8', 'ورش هذا الشهر'], ['3', 'معارض قادمة'], ['18,400', 'ج.م إجمالي المبيعات']], tasks: ['اعتماد معرض ديسمبر', 'ضبط نسبة توزيع العائد', 'دعوة مدرب جديد للمنصة'] },
  admin: { title: 'لوحة الإدارة', subtitle: 'رؤية موحدة للمحتوى والمستخدمين والنشاط.', metrics: [['1,240', 'مستخدم مسجل'], ['86', 'منتجاً منشوراً'], ['48', 'ورشة نشطة'], ['94%', 'رضا المستخدمين']], tasks: ['مراجعة طلبات الانضمام', 'تحديث مهارات الأكاديمية', 'تصدير تقرير النشاط الشهري'] },
};

export default function OperationsPage() {
  const [role, setRole] = useState<Role>('student');
  const data = roleData[role];

  return <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">مساحات العمل</p><h1 className="section-title mt-2">كل دور له لوحة واضحة</h1><p className="muted mt-3 max-w-2xl">تجربة منفصلة لكل شخص في المنظومة، بدون خلط بين التعلّم والإدارة والمراجعة.</p></div><span className="flex items-center gap-2 text-xs font-bold text-[#0e7a68]"><LayoutDashboard size={16} /> صلاحيات حسب الدور</span></div>
    <div className="mt-8 flex gap-2 overflow-x-auto rounded-2xl border border-[#e4e2d8] bg-white p-2">{roles.map((item) => <button key={item.id} onClick={() => setRole(item.id)} className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-3 text-xs font-bold transition ${role === item.id ? 'bg-[#0e7a68] text-white shadow-md' : 'text-[#6d7772] hover:bg-[#f3f7f3]'}`}>{item.icon}{item.label}</button>)}</div>
    <div className="mt-6 rounded-[28px] bg-[#16211f] p-7 text-white md:p-10"><p className="text-xs text-white/55">نظرة اليوم</p><h2 className="mt-2 text-3xl font-extrabold">{data.title}</h2><p className="mt-2 text-sm text-white/65">{data.subtitle}</p><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{data.metrics.map(([value, label]) => <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4"><strong className="block text-2xl font-extrabold text-[#f2c06d]">{value}</strong><span className="mt-1 block text-xs text-white/60">{label}</span></div>)}</div></div>
    <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.8fr]"><div className="soft-card p-6"><div className="flex items-center justify-between"><h3 className="text-lg font-extrabold">المهام المقترحة</h3><span className="tag bg-[#eaf4ef] text-[#0e7a68]">اليوم</span></div><div className="mt-5 space-y-3">{data.tasks.map((task) => <button key={task} className="flex w-full items-center gap-3 rounded-2xl border border-[#efeee8] p-4 text-right transition hover:border-[#c4e0d5] hover:bg-[#f8fcfa]"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#eaf4ef] text-[#0e7a68]"><CheckCircle2 size={16} /></span><span className="flex-1 text-sm font-bold">{task}</span><ClipboardCheck size={16} className="text-[#9aa59f]" /></button>)}</div></div><div className="soft-card p-6"><h3 className="text-lg font-extrabold">اختصارات سريعة</h3><div className="mt-5 grid gap-3"><QuickAction icon={<Store size={18} />} title="المعرض" text="تابع المنتجات والمعارض" /><QuickAction icon={<BarChart3 size={18} />} title="التقارير" text="شاهد مؤشرات الأداء" /><QuickAction icon={<UsersRound size={18} />} title="المستخدمون" text="إدارة المشاركين" /></div></div></div>
  </div>;
}

function QuickAction({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) { return <button className="flex items-center gap-3 rounded-2xl bg-[#f7f8f3] p-4 text-right transition hover:bg-[#eaf4ef]"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#0e7a68] shadow-sm">{icon}</span><span><strong className="block text-sm">{title}</strong><small className="mt-1 block text-[11px] text-[#7d8982]">{text}</small></span></button>; }
