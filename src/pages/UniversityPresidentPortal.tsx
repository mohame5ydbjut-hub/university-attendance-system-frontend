import React, { useState } from 'react';

export default function UniversityPresidentPortal() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-slate-50 p-6 rtl font-sans" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="bg-white shadow rounded-xl p-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">بوابة رئيس الجامعة</h1>
            <p className="text-sm text-slate-500 mt-1">الإشراف الجامعي، إدارة الكليات، والشكاوى المرفوعة</p>
          </div>
          <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition">
            تسجيل الخروج
          </button>
        </header>

        <div className="flex space-x-4 space-x-reverse border-b border-slate-200">
          <button onClick={() => setActiveTab('dashboard')} className={`pb-2 px-4 font-medium transition ${activeTab === 'dashboard' ? 'border-b-2 border-navy-700 text-navy-800' : 'text-slate-500 hover:text-slate-700'}`}>لوحة القيادة</button>
          <button onClick={() => setActiveTab('colleges')} className={`pb-2 px-4 font-medium transition ${activeTab === 'colleges' ? 'border-b-2 border-navy-700 text-navy-800' : 'text-slate-500 hover:text-slate-700'}`}>إدارة الكليات</button>
          <button onClick={() => setActiveTab('complaints')} className={`pb-2 px-4 font-medium transition ${activeTab === 'complaints' ? 'border-b-2 border-navy-700 text-navy-800' : 'text-slate-500 hover:text-slate-700'}`}>الشكاوى المرفوعة</button>
        </div>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white shadow rounded-xl p-6 border-b-4 border-navy-700">
              <h3 className="text-sm font-medium text-slate-500">عدد الكليات</h3>
              <p className="text-3xl font-bold text-navy-900 mt-2">12</p>
            </div>
            <div className="bg-white shadow rounded-xl p-6 border-b-4 border-navy-700">
              <h3 className="text-sm font-medium text-slate-500">الشكاوى المرفوعة</h3>
              <p className="text-3xl font-bold text-navy-900 mt-2">5</p>
            </div>
            <div className="bg-white shadow rounded-xl p-6 border-b-4 border-navy-700">
              <h3 className="text-sm font-medium text-slate-500">أجهزة الحضور النشطة</h3>
              <p className="text-3xl font-bold text-navy-900 mt-2">84</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
