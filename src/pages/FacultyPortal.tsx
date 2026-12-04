import { useEffect, useMemo, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

const DEFAULT_DURATION_HOURS = 1;

function formatRemaining(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, '0'))
    .join(':');
}

export default function FacultyPortal() {
  const [sessionOpen, setSessionOpen] = useState(false);
  const [durationHours, setDurationHours] = useState(DEFAULT_DURATION_HOURS);
  const [remainingSeconds, setRemainingSeconds] = useState(DEFAULT_DURATION_HOURS * 60 * 60);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const qrPanelRef = useRef<HTMLDivElement>(null);

  const qrValue = useMemo(() => {
    if (typeof window === 'undefined') return 'attendance-demo';
    const token = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    return `${window.location.origin}/student/check-in?session=${token}`;
  }, [sessionOpen]);

  useEffect(() => {
    if (!sessionOpen) return undefined;

    const timer = window.setInterval(() => {
      setRemainingSeconds((previous) => {
        if (previous <= 1) {
          setSessionOpen(false);
          setNotice('انتهت مدة المحاضرة تلقائيًا.');
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [sessionOpen]);

  const startSession = () => {
    const safeDuration = durationHours || DEFAULT_DURATION_HOURS;
    setDurationHours(safeDuration);
    setRemainingSeconds(safeDuration * 60 * 60);
    setNotice('تم بدء المحاضرة وفتح تسجيل الحضور.');
    setShareMenuOpen(false);
    setSessionOpen(true);
  };

  const closeSession = () => {
    setSessionOpen(false);
    setShareMenuOpen(false);
    setNotice('تم إغلاق جلسة الحضور.');
  };

  const copyQrLink = async () => {
    try {
      await navigator.clipboard.writeText(qrValue);
      setNotice('تم نسخ رابط الحضور. يمكنك إرساله للطلاب.');
    } catch {
      setNotice('تعذر النسخ تلقائيًا. استخدم مشاركة الجهاز أو زر التنزيل.');
    }
    setShareMenuOpen(false);
  };

  const shareQrLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'رمز حضور المحاضرة',
          text: 'افتح الرابط لتسجيل الحضور في المحاضرة.',
          url: qrValue,
        });
        setNotice('تم فتح قائمة مشاركة الجهاز.');
      } catch {
        // The user may close the native share sheet; no error is needed.
      }
    } else {
      await copyQrLink();
    }
    setShareMenuOpen(false);
  };

  const downloadQr = () => {
    const svg = qrPanelRef.current?.querySelector('svg');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'attendance-qr-code.svg';
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice('تم تنزيل صورة QR لمشاركتها أو عرضها على أي جهاز.');
    setShareMenuOpen(false);
  };

  const toggleFullscreen = async () => {
    if (!qrPanelRef.current) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await qrPanelRef.current.requestFullscreen();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 rtl font-sans" dir="rtl">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex items-center justify-between rounded-xl bg-white p-6 shadow">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">بوابة عضو هيئة التدريس</h1>
            <p className="mt-1 text-sm text-slate-500">إدارة المحاضرات، فتح جلسات الحضور، ومراجعة حضور الطلاب</p>
          </div>
          <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }} className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100">
            تسجيل الخروج
          </button>
        </header>

        {notice && (
          <div className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-900" role="status">
            {notice}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-2 text-lg font-bold text-slate-800">إدارة المحاضرة الحالية</h2>
            <p className="mb-6 text-sm text-slate-500">مقرر: هندسة برمجيات متقدمة - مدرج 3</p>

            {!sessionOpen ? (
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700" htmlFor="lecture-duration">
                  مدة المحاضرة
                </label>
                <select
                  id="lecture-duration"
                  value={durationHours}
                  onChange={(event) => setDurationHours(Number(event.target.value) || DEFAULT_DURATION_HOURS)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                >
                  <option value={1}>ساعة واحدة</option>
                  <option value={2}>ساعتان</option>
                  <option value={3}>ثلاث ساعات</option>
                </select>
                <p className="text-xs text-slate-500">إذا لم تغيّر الاختيار، تبدأ المحاضرة تلقائيًا لمدة ساعة واحدة.</p>
                <button onClick={startSession} className="w-full rounded-lg bg-teal-700 py-3 font-medium text-white shadow transition hover:bg-teal-800">
                  بدء المحاضرة وفتح الحضور
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg bg-teal-50 p-4 text-center text-teal-900">
                  <p className="text-sm font-semibold">المحاضرة مفتوحة لمدة {durationHours} {durationHours === 1 ? 'ساعة' : 'ساعات'}</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">{formatRemaining(remainingSeconds)}</p>
                </div>
                <button onClick={closeSession} className="w-full rounded-lg bg-red-600 py-3 font-medium text-white shadow transition hover:bg-red-700">
                  إغلاق جلسة الحضور
                </button>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-2 text-lg font-bold text-slate-800">رمز الحضور QR</h2>
            <p className="mb-4 text-sm text-slate-500">اعرض الرمز على الشاشة أو شاركه مع الطلاب من أي جهاز.</p>

            {sessionOpen ? (
              <div ref={qrPanelRef} className="rounded-xl border border-teal-200 bg-teal-50 p-5 text-center">
                <div className="mx-auto flex w-fit items-center justify-center rounded-lg bg-white p-4 shadow-inner">
                  <QRCodeSVG value={qrValue} size={220} level="H" includeMargin aria-label="رمز QR لتسجيل الحضور" />
                </div>
                <p className="mt-3 text-xs font-semibold text-teal-800">رمز الحضور صالح حتى انتهاء مدة المحاضرة</p>
                <div className="relative mt-4 flex flex-wrap justify-center gap-2">
                  <button onClick={() => setShareMenuOpen((open) => !open)} className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800" aria-expanded={shareMenuOpen}>
                    مشاركة QR
                  </button>
                  <button onClick={toggleFullscreen} className="rounded-lg border border-teal-700 bg-white px-4 py-2 text-sm font-medium text-teal-800 hover:bg-teal-50">
                    ملء الشاشة
                  </button>
                  {shareMenuOpen && (
                    <div className="absolute top-12 z-10 w-56 rounded-lg border border-slate-200 bg-white p-2 text-right shadow-xl">
                      <button onClick={shareQrLink} className="block w-full rounded px-3 py-2 text-sm hover:bg-slate-100">مشاركة عبر الجهاز</button>
                      <button onClick={copyQrLink} className="block w-full rounded px-3 py-2 text-sm hover:bg-slate-100">نسخ رابط الحضور</button>
                      <button onClick={downloadQr} className="block w-full rounded px-3 py-2 text-sm hover:bg-slate-100">تنزيل صورة QR</button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex min-h-64 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                ابدأ المحاضرة أولًا ليظهر رمز الحضور وخيارات المشاركة.
              </div>
            )}
          </div>

          <div className="rounded-xl bg-white p-6 shadow md:col-span-2">
            <h2 className="mb-2 text-lg font-bold text-slate-800">سجل الحضور والغياب (قيد المراجعة)</h2>
            <p className="mb-4 text-sm text-slate-500">الطلاب المسجلون الذين ينتظرون الاعتماد</p>
            <div className="rounded-lg border bg-slate-50 p-4 text-center text-sm text-slate-500">لا توجد طلبات معلقة بانتظار المراجعة حاليًا.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
