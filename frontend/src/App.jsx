import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AiAssistantModal } from './components/AiAssistantModal';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  AcademicsPage,
  AdmissionsPage,
  CampusLifePage,
  ContactPage,
  DepartmentsPage,
  EventsPage,
  FacilitiesPage,
  PlacementsPage,
  VisionMissionPage,
} from './pages/PublicPages';
import {
  AlumniPage,
  FaqPage,
  GrievancePage,
  LibraryPage,
  LostFoundPage,
  NoticesPage,
} from './pages/CampusServicesPages';
import { LoginPage } from './pages/LoginPage';
import { StudentPortal } from './pages/StudentPortal';
import { FacultyPortal } from './pages/FacultyPortal';
import { AdminPortal } from './pages/AdminPortal';

function ProtectedRoute({ allowedRole, children }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to={`/login?role=${allowedRole}`} replace />;
  }
  if (user.role !== allowedRole) {
    return <Navigate to={`/portal/${user.role.toLowerCase()}`} replace />;
  }
  return children;
}

function AppShell() {
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#060D1E] text-slate-100">
      <Navbar onOpenAi={() => setAiOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenAi={() => setAiOpen(true)} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/vision-mission" element={<VisionMissionPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/placements" element={<PlacementsPage onOpenAi={() => setAiOpen(true)} />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/campus-life" element={<CampusLifePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Additional Campus Services */}
          <Route path="/notices" element={<NoticesPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          <Route path="/grievance" element={<GrievancePage />} />
          <Route path="/lost-found" element={<LostFoundPage />} />
          <Route path="/faq" element={<FaqPage onOpenAi={() => setAiOpen(true)} />} />

          {/* Authentication & Role Portals */}
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/portal/student"
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <StudentPortal onOpenAi={() => setAiOpen(true)} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/portal/faculty"
            element={
              <ProtectedRoute allowedRole="FACULTY">
                <FacultyPortal onOpenAi={() => setAiOpen(true)} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/portal/admin"
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AdminPortal onOpenAi={() => setAiOpen(true)} />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <AiAssistantModal open={aiOpen} onClose={() => setAiOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
