
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { Navigate } from './routing';
import { AuthProvider } from './utils/AuthProvider';

import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { WorkspacePage } from './pages/WorkspacePage';

import { HelpCentrePage } from './pages/HelpCentrePage';
import { FaqPage } from './pages/FaqPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const AirtelRoutes: React.FC = () => {
  return (
    <AuthProvider><Routes>

      {/* PUBLIC HOMEPAGE */}

      <Route
        path="/"
        element={<HomePage />}
      />

      {/* OPERATOR CONTACT PAGE */}

      <Route
        path="/contact"
        element={<Navigate to="/" replace />}
      />

      {/* OLD PAGE REDIRECTS */}

      <Route
        path="/about"
        element={<Navigate to="/" replace />}
      />

      <Route
        path="/services"
        element={<Navigate to="/" replace />}
      />

      {/* AUTHENTICATION */}

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/signup"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/forgot-password"
        element={<ForgotPasswordPage />}
      />

      {/* GOOGLE AUTHENTICATION */}

      <Route
        path="/auth/google/callback"
        element={<Navigate to="/login" replace />}
      />

      {/* NEW GOOGLE CALLBACK ROUTE */}

      <Route
        path="/google-callback"
        element={<Navigate to="/login" replace />}
      />

      {/* CORPORATE CLIENT MANAGEMENT DASHBOARD */}

      <Route
        path="/workspace"
        element={<WorkspacePage />}
      />

      {/* WORKSPACE OPERATIONS */}

      <Route
        path="/workspace/:section"
        element={<WorkspacePage />}
      />

      {/* SUPPORT PAGES */}

      <Route
        path="/help"
        element={<HelpCentrePage />}
      />

      <Route
        path="/faq"
        element={<FaqPage />}
      />

      {/* LEGAL PAGES */}

      <Route
        path="/privacy-policy"
        element={<PrivacyPolicyPage />}
      />

      <Route
        path="/terms-and-conditions"
        element={<TermsPage />}
      />

      {/* PAGE NOT FOUND */}

      <Route
        path="*"
        element={<NotFoundPage />}
      />

    </Routes></AuthProvider>
  );
};

export default AirtelRoutes;
