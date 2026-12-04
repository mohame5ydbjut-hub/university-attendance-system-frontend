import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function StudentPortal() {
  const [schedule, setSchedule] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Fetch student timetable and active attendance sessions
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      // Simulated fetch or actual API endpoint
      setActiveSession({ courseName: 'البرمجة متقدمة', status: 'OPEN' });
    } catch (err) {
      console.error(err);
    }
  };

  const handleCheckIn = async () => {
    try {
      // Trigger QR scan and Geolocation verification
      setMessage('قيد مراجعة الدكتور');
    } catch (err) {
      setMessage('حدث خطأ أثناء تسجيل الحضور');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 rtl font-sans" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="bg-white shadow rounded-xl p-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">بوابة الطالب - جامعة بنها</h1>
            <p className="text-sm text-slate-500 mt-1">مرحباً بك، تابع جداولك وسجلات حضورك الدراسية</p>
          </div>
          <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition">
            تسجيل الخروج
          </button>
        </header>

        {/* Active Attendance Section */}
        <div className="bg-white shadow rounded-xl p-6 border-r-4 border-teal-600">
          <h2 className="text-lg font-bold text-slate-800 mb-2">تسجيل الحضور الحالي</h2>
          {activeSession ? (
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-teal-50 p-4 rounded-lg">
              <div>
                <p className="font-semibold text-teal-900">مقرر: {activeSession.courseName}</p>
                <p className="text-xs text-teal-700 mt-1">يوجد جلسة حضور مفتوحة الآن</p>
              </div>
              <button
                onClick={handleCheckIn}
                className="mt-4 md:mt-0 bg-teal-700 hover:bg-teal-800 text-white px-6 py-2 rounded-lg text-sm font-medium transition shadow"
              >
                مسح رمز الاستجابة السريعة (QR)
              </button>
            </div>
          ) : (
            <p className="text-slate-500 text-sm">«ال يوجد تسجيل حضور مفتوح اآلن»</p>
          )}
          {message && <p className="mt-3 text-sm font-medium text-amber-600">{message}</p>}
        </div>

        {/* Interactive Timetable */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-4">الجدول الدراسي الأسبوعي</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-sm">
                  <th className="p-3 rounded-r-lg">المقرر</th>
                  <th className="p-3">اليوم والوقت</th>
                  <th className="p-3">المكان</th>
                  <th className="p-3 rounded-l-lg">الأستاذ</th>
                </tr>
              </thead>
              <tbody className="text-sm text-slate-600">
                <tr className="border-b">
                  <td className="p-3 font-medium text-slate-800">هم برمجيات متقدمة</td>
                  <td className="p-3">الأحد 10:00 ص - 12:00 م</td>
                  <td className="p-3">مدرج 3</td>
                  <td className="p-3">د. محمد أحمد</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
