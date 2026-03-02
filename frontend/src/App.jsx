import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import StudentLogin from './pages/auth/StudentLogin';
import CompanyLogin from './pages/auth/CompanyLogin';
import AlumniLogin from './pages/auth/AlumniLogin';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import useAuthStore from './store/authStore';
import StudentDashboard from './pages/student/Dashboard';
import JobList from './pages/student/JobList';
import JobDetail from './pages/student/JobDetail';
import MyApplications from './pages/student/MyApplications';
import MyInterviews from './pages/student/MyInterviews';
import CompanyDashboard from './pages/company/Dashboard';
import CreateJob from './pages/company/CreateJob';
import EditJob from './pages/company/EditJob';
import JobApplications from './pages/company/JobApplications';
import AdminDashboard from './pages/admin/Dashboard';
import AdminApplications from './pages/admin/AdminApplications';
import StudentProfile from './pages/student/Profile';
import MentorshipHub from './pages/student/MentorshipHub';
import CompanyProfile from './pages/company/Profile';
import AlumniDashboard from './pages/alumni/AlumniDashboard';
import AlumniDirectory from './pages/alumni/AlumniDirectory';
import CreateExperience from './pages/alumni/CreateExperience';
import ExperienceFeed from './pages/student/ExperienceFeed';
import WarRoomDashboard from './pages/WarRoomDashboard';
import ResumeOptimizer from './pages/student/ResumeOptimizer';
import AtsChecker from './pages/student/AtsChecker';
import SkillGapAnalytics from './pages/student/SkillGapAnalytics';
import CandidateRanking from './pages/admin/CandidateRanking';
import NotFound from './pages/NotFound';
import ErrorBoundary from './components/ErrorBoundary';
import { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import ChatDrawer from './components/chat/ChatDrawer';
import { useChatStore } from './store/chatStore';
import AiMentorWidget from './components/ai/AiMentorWidget';
import { connectWebSocket, disconnectWebSocket } from './services/socket';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const { isAuthenticated, user, token } = useAuthStore();
  const { openChat, unreadCount } = useChatStore();

  useEffect(() => {
    if (isAuthenticated && token) {
      connectWebSocket(token, (msg) => {
        console.log('Global WebSocket Message:', msg);
      });
    } else {
      disconnectWebSocket();
    }
    return () => disconnectWebSocket();
  }, [isAuthenticated, token]);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router>
          <div className="min-h-screen">
            <Navbar />
            <div className="pt-16">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Landing />} />
                <Route
                  path="/login"
                  element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
                />
                <Route
                  path="/login/student"
                  element={isAuthenticated ? <Navigate to="/" replace /> : <StudentLogin />}
                />
                <Route
                  path="/login/company"
                  element={isAuthenticated ? <Navigate to="/" replace /> : <CompanyLogin />}
                />
                <Route
                  path="/login/alumni"
                  element={isAuthenticated ? <Navigate to="/" replace /> : <AlumniLogin />}
                />
                <Route
                  path="/register"
                  element={isAuthenticated ? <Navigate to="/" replace /> : <Register />}
                />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* Student Routes */}
                <Route
                  path="/student/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <StudentDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/jobs"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <JobList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/jobs/:id"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <JobDetail />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/applications"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <MyApplications />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/profile"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <StudentProfile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/interviews"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <MyInterviews />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/mentorship"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <MentorshipHub />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/resume-optimizer"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <ResumeOptimizer />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/ats-checker"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <AtsChecker />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/skill-gap"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT']}>
                      <SkillGapAnalytics />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/experiences"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT', 'ALUMNI']}>
                      <ExperienceFeed />
                    </ProtectedRoute>
                  }
                />

                {/* Company Routes */}
                <Route
                  path="/company/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['COMPANY']}>
                      <CompanyDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/company/jobs/create"
                  element={
                    <ProtectedRoute allowedRoles={['COMPANY']}>
                      <CreateJob />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/company/jobs/:id/edit"
                  element={
                    <ProtectedRoute allowedRoles={['COMPANY']}>
                      <EditJob />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/company/jobs/:jobId/applications"
                  element={
                    <ProtectedRoute allowedRoles={['COMPANY']}>
                      <JobApplications />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/company/profile"
                  element={
                    <ProtectedRoute allowedRoles={['COMPANY']}>
                      <CompanyProfile />
                    </ProtectedRoute>
                  }
                />

                {/* Alumni Routes */}
                <Route
                  path="/alumni/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['ALUMNI']}>
                      <AlumniDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/alumni/directory"
                  element={
                    <ProtectedRoute allowedRoles={['STUDENT', 'ALUMNI']}>
                      <AlumniDirectory />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/alumni/experiences/new"
                  element={
                    <ProtectedRoute allowedRoles={['ALUMNI']}>
                      <CreateExperience />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Routes */}
                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/applications"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminApplications />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/ranking"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN', 'COMPANY']}>
                      <CandidateRanking />
                    </ProtectedRoute>
                  }
                />

                {/* Shared Routes */}
                <Route
                  path="/war-room"
                  element={
                    <ProtectedRoute>
                      <WarRoomDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
          {isAuthenticated && (
            <>
              {/* Recruiter/Admin/Student Chat Button */}
              <button
                onClick={() => openChat()}
                className={`fixed bottom-6 ${user?.role === 'STUDENT' ? 'right-24' : 'right-6'} p-4 bg-purple-600 text-white rounded-full shadow-lg hover:bg-purple-700 hover:scale-105 transition-all z-40 flex items-center justify-center`}
              >
                <MessageCircle className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 bg-red-500 rounded-full items-center justify-center text-[10px] font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>
              <ChatDrawer />

              {/* AI Career Mentor (Only for Students) */}
              {user?.role === 'STUDENT' && <AiMentorWidget />}
            </>
          )}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'rgba(15, 23, 42, 0.9)',
                backdropFilter: 'blur(12px)',
                color: '#fff',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              },
              success: {
                iconTheme: {
                  primary: '#a855f7',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Router>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
