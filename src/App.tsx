import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import StudentPortal from './pages/StudentPortal';
import FacultyPortal from './pages/FacultyPortal';
import CollegePresidentPortal from './pages/CollegePresidentPortal';
import UniversityPresidentPortal from './pages/UniversityPresidentPortal';

function DemoBanner() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-amber-300 px-4 py-2 text-center text-sm font-bold text-amber-950 shadow-md" dir="rtl">
      نسخة تجريبية — Demo | بيانات وهمية فقط | غير مخصصة للإنتاج
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <DemoBanner />
      <div className="pt-9">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/student/*" element={<StudentPortal />} />
          <Route path="/faculty/*" element={<FacultyPortal />} />
          <Route path="/college-president/*" element={<CollegePresidentPortal />} />
          <Route path="/university-president/*" element={<UniversityPresidentPortal />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
