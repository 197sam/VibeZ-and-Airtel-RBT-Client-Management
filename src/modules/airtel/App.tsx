
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { Navigate } from './routing';

import { HomePage } from './pages/HomePage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { GoogleCallbackPage } from './pages/GoogleCallbackPage';
import { WorkspacePage } from './pages/WorkspacePage';

import { HelpCentrePage } from './pages/HelpCentrePage';
import { FaqPage } from './pages/FaqPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const AirtelRoutes: React.FC = () => {
  return (
    <Routes>

      {/* PUBLIC HOMEPAGE */}

      <Route
        path="/"
        element={<HomePage />}
      />

      {/* OPERATOR CONTACT PAGE */}

      <Route
        path="/contact"
        element={<ContactPage />}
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
        element={<SignUpPage />}
      />

      <Route
        path="/forgot-password"
        element={<ForgotPasswordPage />}
      />

      {/* GOOGLE AUTHENTICATION */}

      <Route
        path="/auth/google/callback"
        element={<GoogleCallbackPage />}
      />

      {/* NEW GOOGLE CALLBACK ROUTE */}

      <Route
        path="/google-callback"
        element={<GoogleCallbackPage />}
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

    </Routes>
  );
};

export default AirtelRoutes;
