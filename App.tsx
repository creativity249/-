import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import MainPage from '@/pages/MainPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import TrainingPage from '@/pages/TrainingPage';
import AboutPage from '@/pages/AboutPage';
import Header from '@/components/common/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/layout/Chatbot';
import BackToTopButton from '@/components/layout/BackToTopButton';
import JobsPage from '@/pages/JobsPage';
import JobDetailsPage from '@/pages/JobDetailsPage';
import NewsListPage from '@/pages/NewsListPage';
import NewsArticlePage from '@/pages/NewsArticlePage';
import ContactPage from '@/pages/ContactPage';
import PasswordResetPage from '@/pages/PasswordResetPage';
import TermsPage from '@/pages/TermsPage';
import PrivacyPolicyPage from '@/pages/PrivacyPolicyPage';
import FundingPage from '@/pages/FundingPage';
import DashboardPage from '@/pages/DashboardPage';
import { AuthProvider } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import { ApplicationProvider } from '@/contexts/ApplicationContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import SocialWidget from '@/components/layout/SocialWidget';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <ApplicationProvider>
          <HashRouter>
            <div className="bg-white text-[#2d3748] leading-7 min-h-screen">
              <Header />
              <main>
                <Routes>
                  <Route path="/" element={<MainPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/jobs" element={<JobsPage />} />
                  <Route path="/news" element={<NewsListPage />} />
                  <Route path="/news/:id" element={<NewsArticlePage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/password-reset" element={<PasswordResetPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/privacy" element={<PrivacyPolicyPage />} />
                  
                  {/* Protected Routes */}
                  <Route path="/training" element={<ProtectedRoute><TrainingPage /></ProtectedRoute>} />
                  <Route path="/jobs/:id" element={<ProtectedRoute><JobDetailsPage /></ProtectedRoute>} />
                  <Route path="/funding" element={<ProtectedRoute><FundingPage /></ProtectedRoute>} />
                  <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

                </Routes>
              </main>
              <Footer />
              <Chatbot />
              <BackToTopButton />
              <SocialWidget />
            </div>
          </HashRouter>
        </ApplicationProvider>
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;