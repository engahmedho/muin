import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AccessibilityProvider } from '@/context/AccessibilityContext';
import { AppProvider, useApp } from '@/context/AppContext';
import { NotificationProvider } from '@/context/NotificationContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import '@/lib/i18n';

const WelcomePage = lazy(() => import('@/pages/WelcomePage'));
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const CreateRequestPage = lazy(() => import('@/pages/CreateRequestPage'));
const MatchingPage = lazy(() => import('@/pages/MatchingPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const AdminPage = lazy(() => import('@/pages/AdminPage'));
const HelpPage = lazy(() => import('@/pages/HelpPage'));

function SkeletonLoader() {
  return (
    <div className="min-h-screen pt-[72px] px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F8F7F4' }}>
      <div className="max-w-[1200px] mx-auto py-8 space-y-4">
        <div className="h-8 w-48 rounded-lg shimmer" />
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-28 rounded-2xl shimmer" />)}
        </div>
        <div className="h-64 rounded-2xl shimmer" />
      </div>
    </div>
  );
}

function FloatingActionButton() {
  const navigate = useNavigate();
  const { role } = useApp();
  const { language } = useAccessibility();
  const isAr = language === 'ar';

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => navigate(role === 'requester' ? '/request/new' : '/dashboard')}
      className="fixed bottom-6 z-40 w-14 h-14 rounded-full text-white flex items-center justify-center"
      style={{
        backgroundColor: '#0F4C5C',
        boxShadow: '0 4px 16px rgba(15,76,92,0.35)',
        [isAr ? 'left' : 'right']: '1.5rem',
      }}
      aria-label={role === 'requester' ? (isAr ? 'طلب جديد' : 'New Request') : (isAr ? 'ساعد الآن' : 'Help Now')}
    >
      {role === 'requester' ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      )}
    </motion.button>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const { onboardingComplete } = useApp();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <Suspense fallback={<SkeletonLoader />}>
                    {!onboardingComplete ? <WelcomePage /> : <Navigate to="/dashboard" replace />}
                  </Suspense>
                </PageWrapper>
              }
            />
            <Route
              path="/dashboard"
              element={
                <PageWrapper>
                  <Suspense fallback={<SkeletonLoader />}>
                    <DashboardPage />
                  </Suspense>
                </PageWrapper>
              }
            />
            <Route
              path="/request/new"
              element={
                <PageWrapper>
                  <Suspense fallback={<SkeletonLoader />}>
                    <CreateRequestPage />
                  </Suspense>
                </PageWrapper>
              }
            />
            <Route
              path="/match/:id"
              element={
                <PageWrapper>
                  <Suspense fallback={<SkeletonLoader />}>
                    <MatchingPage />
                  </Suspense>
                </PageWrapper>
              }
            />
            <Route
              path="/profile"
              element={
                <PageWrapper>
                  <Suspense fallback={<SkeletonLoader />}>
                    <ProfilePage />
                  </Suspense>
                </PageWrapper>
              }
            />
            <Route
              path="/admin"
              element={
                <PageWrapper>
                  <Suspense fallback={<SkeletonLoader />}>
                    <AdminPage />
                  </Suspense>
                </PageWrapper>
              }
            />
            <Route
              path="/help"
              element={
                <PageWrapper>
                  <Suspense fallback={<SkeletonLoader />}>
                    <HelpPage />
                  </Suspense>
                </PageWrapper>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
      <FloatingActionButton />
      <Footer />
    </>
  );
}

function App() {
  return (
    <AccessibilityProvider>
      <AppProvider>
        <NotificationProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </NotificationProvider>
      </AppProvider>
    </AccessibilityProvider>
  );
}

export default App;
