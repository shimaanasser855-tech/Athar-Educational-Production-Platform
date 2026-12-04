import { Component, type ErrorInfo, type ReactNode } from 'react';

export default class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ATHAR interface error', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return <main dir="rtl" className="grid min-h-screen place-items-center bg-[#f7f8f3] px-5 text-center"><div className="max-w-md rounded-[28px] border border-[#e4e2d8] bg-white p-8 shadow-xl"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#eaf4ef] text-xl font-extrabold text-[#0e7a68]">أ</div><h1 className="mt-5 text-2xl font-extrabold text-[#16211f]">حدث عطل مؤقت</h1><p className="mt-3 text-sm leading-7 text-[#6d7772]">لم نتمكن من عرض المساحة الآن. أعد تحميل الصفحة للمتابعة.</p><button onClick={() => window.location.reload()} className="mt-6 rounded-2xl bg-[#0e7a68] px-5 py-3 text-sm font-bold text-white">إعادة المحاولة</button></div></main>;
  }
}
