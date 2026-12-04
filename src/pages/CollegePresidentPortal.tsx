import React, { useState } from 'react';

export default function CollegePresidentPortal() {
  const [activeTab, setActiveTab] = useState('accounts');

  return (
    <div className="min-h-screen bg-slate-50 p-6 rtl font-sans" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="bg-white shadow rounded-xl p-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">بوابة رئيس الكلية</h1>
            <p className="text-sm text-slate-500 mt-1">إدارة الحسابات، الجداول الدراسية، والشكاوى على مستوى الكلية</p>
          </div>
          <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition">
            تسجيل الخروج
          </button>
        </header>

        <div className="flex space-x-4 space-x-reverse border-b border-slate-200">
          <button onClick={() => setActiveTab('accounts')} className={`pb-2 px-4 font-medium transition ${activeTab === 'accounts' ? 'border-b-2 border-teal-600 text-teal-700' : 'text-slate-500 hover:text-slate-700'}`}>إدارة الحسابات</button>
          <button onClick={() => setActiveTab('timetable')} className={`pb-2 px-4 font-medium transition ${activeTab === 'timetable' ? 'border-b-2 border-teal-600 text-teal-700' : 'text-slate-500 hover:text-slate-700'}`}>الجداول الدراسية</button>
          <button onClick={() => setActiveTab('complaints')} className={`pb-2 px-4 font-medium transition ${activeTab === 'complaints' ? 'border-b-2 border-teal-600 text-teal-700' : 'text-slate-500 hover:text-slate-700'}`}>الشكاوى</button>
        </div>

        {activeTab === 'accounts' && (
          <div className="bg-white shadow rounded-xl p-6 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-800">إدارة حسابات الكلية</h2>
              <div className="space-x-3 space-x-reverse">
                <button className="bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-800 transition shadow">إضافة حساب جديد</button>
                <button className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-200 transition border border-slate-200">استيراد CSV</button>
              </div>
            </div>
            <div className="overflow-x-auto border rounded-xl">
              <table className="w-full text-right">
                <thead>
                  <tr className="bg-slate-50 text-slate-700 text-sm border-b">
                    <th className="p-4">الاسم</th>
                    <th className="p-4">البريد الإلكتروني</th>
                    <th className="p-4">الدور</th>
                    <th className="p-4">الحالة</th>
                    <th className="p-4">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-600">
                  <tr className="border-b hover:bg-slate-50 transition">
                    <td className="p-4 font-medium text-slate-800">أحمد محمود علي</td>
                    <td className="p-4">ahmed@university.edu</td>
                    <td className="p-4 font-semibold text-teal-700">طالب</td>
                    <td className="p-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">نشط</span></td>
                    <td className="p-4 space-x-2 space-x-reverse">
                      <button className="text-blue-600 hover:underline">تعديل</button>
                      <button className="text-red-600 hover:underline">إيقاف</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
