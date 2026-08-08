/**
 * App Component - Root Application Router
 * 
 * Defines all routes and layouts for the GovConnect platform.
 * Uses React Router v6 with nested layouts:
 * - Public routes: Landing, Login, Register, ForgotPassword, ResetPassword
 * - Protected routes: Dashboard, Complaints, Schemes, Notifications, Profile
 * - 404 catch-all
 */
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';

/* ----- Layout Components ----- */
import Navbar from './components/layout/Navbar.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import Footer from './components/layout/Footer.jsx';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';
import LoadingSpinner from './components/layout/LoadingSpinner.jsx';

/* ----- Public Pages ----- */
import Landing from './pages/Landing/Landing.jsx';
import Login from './pages/Login/Login.jsx';
import Register from './pages/Register/Register.jsx';
import ForgotPassword from './pages/ForgotPassword/ForgotPassword.jsx';
import ResetPassword from './pages/ResetPassword/ResetPassword.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';
import NewsDetail from './pages/News/NewsDetail.jsx';

/* ----- Protected Pages ----- */
import Dashboard from './pages/Dashboard/Dashboard.jsx';
import ComplaintList from './pages/Complaint/ComplaintList.jsx';
import MyComplaints from './pages/Complaint/MyComplaints.jsx';
import CreateComplaint from './pages/Complaint/CreateComplaint.jsx';
import ComplaintDetail from './pages/Complaint/ComplaintDetail.jsx';
import EditComplaint from './pages/Complaint/EditComplaint.jsx';
import GovernmentSchemes from './pages/GovernmentSchemes/GovernmentSchemes.jsx';
import SchemeDetail from './pages/GovernmentSchemes/SchemeDetail.jsx';
import Notifications from './pages/Notifications/Notifications.jsx';
import Profile from './pages/Profile/Profile.jsx';
import FloatingAIAssistant from './components/layout/FloatingAIAssistant.jsx';

import { useState, useEffect } from 'react';
import cleanBg from './assets/clean_bg.jpg';

/**
 * PublicLayout - Layout wrapper for public pages (no sidebar)
 * Shows Navbar and Footer
 */
function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}

/**
 * DashboardLayout - Layout wrapper for authenticated pages.
 * Sidebar starts CLOSED on screens below lg (1024px) to avoid
 * covering content on laptops with smaller/different resolutions.
 */
function DashboardLayout() {
  // Default sidebar state: open only on large screens
  const [sidebarOpen, setSidebarOpen] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024
  );

  // Keep sidebar state in sync when window is resized
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col overflow-x-hidden"
      style={{
        backgroundImage: `url(${cleanBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* ── Layered shading system ───────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Base warm amber tint over the image */}
        <div className="absolute inset-0 bg-amber-400/10" />

        {/* Top vignette: darkens from the navbar downward */}
        <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-[#2d1b0d]/35 via-[#2d1b0d]/10 to-transparent" />

        {/* Bottom vignette: adds depth at the page foot */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#2d1b0d]/25 to-transparent" />

        {/* Left vignette: bleeds from the sidebar into content */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#2d1b0d]/20 to-transparent" />

        {/* Right vignette */}
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#2d1b0d]/15 to-transparent" />

        {/* Ambient amber glow — upper-left */}
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.18) 0%, transparent 70%)', filter: 'blur(60px)' }} />

        {/* Ambient orange glow — lower-right */}
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(234,88,12,0.13) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </div>

      <Navbar onMenuToggle={() => setSidebarOpen((prev) => !prev)} />
      <div className="flex flex-1 relative overflow-x-hidden z-10">
        <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen((prev) => !prev)} />
        <main className="flex-1 min-w-0 overflow-x-hidden">
          <div className="p-3 sm:p-4 md:p-6 lg:p-8 pt-3 sm:pt-4">
            <ProtectedRoute />
          </div>
        </main>
      </div>
      <FloatingAIAssistant />
    </div>
  );
}

/**
 * App - Root component with all application routes
 */
function App() {
  const { loading } = useAuth();

  // Show loading spinner while checking authentication status
  if (loading) {
    return <LoadingSpinner fullScreen size="lg" />;
  }

  return (
    <Routes>
      {/* ===== Public Routes ===== */}
      <Route
        path="/"
        element={
          <PublicLayout>
            <Landing />
          </PublicLayout>
        }
      />
      <Route
        path="/news/:id"
        element={
          <PublicLayout>
            <NewsDetail />
          </PublicLayout>
        }
      />
      <Route
        path="/login"
        element={<Login />}
      />
      <Route
        path="/register"
        element={<Register />}
      />
      <Route
        path="/forgot-password"
        element={
          <PublicLayout>
            <ForgotPassword />
          </PublicLayout>
        }
      />
      <Route
        path="/reset-password"
        element={
          <PublicLayout>
            <ResetPassword />
          </PublicLayout>
        }
      />

      {/* ===== Protected Routes (Dashboard Layout) ===== */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/complaints" element={<ComplaintList />} />
        <Route path="/complaints/create" element={<CreateComplaint />} />
        <Route path="/complaints/:id" element={<ComplaintDetail />} />
        <Route path="/complaints/:id/edit" element={<EditComplaint />} />
        <Route path="/my-complaints" element={<MyComplaints />} />
        <Route path="/schemes" element={<GovernmentSchemes />} />
        <Route path="/schemes/:id" element={<SchemeDetail />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* ===== 404 Catch All ===== */}
      <Route
        path="*"
        element={
          <PublicLayout>
            <NotFound />
          </PublicLayout>
        }
      />
    </Routes>
  );
}

export default App;
