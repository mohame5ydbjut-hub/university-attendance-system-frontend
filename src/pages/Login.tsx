import { useState } from 'react';
import axios from 'axios';

const demoAccounts = [
  { label: 'طالب', email: 'student.demo@university.test', password: 'DemoStudent!2026' },
  { label: 'عضو هيئة تدريس', email: 'faculty.demo@university.test', password: 'DemoFaculty!2026' },
  { label: 'رئيس جامعة', email: 'university.demo@university.test', password: 'DemoUniversity!2026' },
];

function routeForRole(role: string) {
  if (role === 'faculty') return '/faculty';
  if (role === 'college_president') return '/college-president';
  if (role === 'university_president') return '/university-president';
  return '/student';
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL || '/api'}/auth/login`, { email, password });
      localStorage.setItem('token', response.data.access_token);
      window.location.href = routeForRole(response.data.user.role);
    } catch (err) {
      setError(axios.isAxiosError(err) && err.response?.status === 429
        ? 'تم تجاوز عدد المحاولات. انتظر قليلاً ثم حاول مجدداً.'
        : 'بيانات الدخول غير صحيحة أو أن الخلفية غير متاحة.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-slate-100 flex items-center justify-center p-4 font-sans rtl" dir="rtl">
      <div className="bg-white shadow-2xl rounded-2xl flex flex-col md:flex-row w-full max-w-4xl overflow-hidden border border-gray-100">
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-slate-900 to-teal-900 text-white p-12 flex-col justify-between">
          <div><h2 className="text-2xl font-bold">جامعة بنها</h2><p className="text-teal-200 text-sm mt-1">Benha University</p></div>
          <div><h1 className="text-4xl font-extrabold leading-tight mb-4">نظام متابعة الحضور والغياب</h1><p className="text-gray-300 text-sm leading-relaxed">بوابة مراجعة تجريبية ببيانات خيالية.</p></div>
          <div className="text-xs text-amber-300">هذه نسخة Demo وليست نظام إنتاج.</div>
        </div>
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <h2 className="text-2xl font-bold text-slate-800">تسجيل الدخول التجريبي</h2>
          <p className="text-slate-500 text-sm mt-2 mb-6">اختر حساباً وهمياً أو أدخل بياناته يدوياً.</p>
          {error && <div className="bg-red-50 border-r-4 border-red-500 text-red-700 p-3 mb-5 rounded text-sm">{error}</div>}
          <div className="space-y-2 mb-6">
            {demoAccounts.map((account) => (
              <button key={account.email} type="button" onClick={() => { setEmail(account.email); setPassword(account.password); }} className="w-full text-right rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-sm text-teal-900 hover:bg-teal-100">
                استخدام حساب {account.label}: <span dir="ltr">{account.email}</span>
              </button>
            ))}
          </div>
          <form onSubmit={handleLogin} className="space-y-5">
            <div><label className="block text-sm font-medium text-slate-700 mb-1">البريد الإلكتروني</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none" dir="ltr" /></div>
            <div><label className="block text-sm font-medium text-slate-700 mb-1">كلمة المرور</label><input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none" dir="ltr" /></div>
            <button type="submit" disabled={loading} className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-medium py-3 rounded-lg">{loading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول ←'}</button>
          </form>
          <p className="mt-6 text-center text-xs text-slate-500">لا توجد رسائل بريد أو SMS حقيقية في هذه النسخة.</p>
        </div>
      </div>
    </div>
  );
}
