import { GoogleAuth } from '../components/ui/GoogleAuth';
import React, { useState } from 'react';
import { Link, useNavigate } from '../routing';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { FormField } from '../components/ui/FormField';
import { Section } from '../components/ui/Section';
import { register } from '../utils/localAuth';
import { isValidEmail } from '../utils/validation';

interface SignUpErrors {
  fullName?: string;
  organization?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
}

export const SignUpPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<SignUpErrors>({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: SignUpErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!organization.trim()) {
      nextErrors.organization = 'Organization name is required.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Work email is required.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid corporate email address.';
    }
    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.';
    }
    if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!acceptedTerms) {
      nextErrors.terms = 'Please accept the Terms & Conditions and Privacy Policy to proceed.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatusMessage('');
      return;
    }

    setErrors({});
    try {
      await register(fullName.trim(), email, password);
      navigate('/login', { replace: true });
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Unable to continue.');
    }
  };

  return (
    <PageLayout title="Sign Up">
      <Section surface="canvas">
        <div className="mx-auto max-w-[480px]">
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] border-t-2 border-t-[var(--color-primary)] bg-white/88 p-6 shadow-[var(--shadow-xs)] backdrop-blur-sm sm:p-8">
            <div>
              <img src={`${import.meta.env.BASE_URL}images/airtel-logo.png`} alt="Airtel" className="ccm-auth-logo mb-4" width={56} height={64} />
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-primary)] uppercase">
                Account Registration
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Create a Corporate Account
              </h1>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                Register an authorized administrator profile for RBT Client Management.
              </p>
            </div>

            {errors.terms && (
              <div
                role="alert"
                className="mt-5 border border-[var(--color-status-error-border)] bg-[var(--color-status-error-bg)] px-4 py-3 text-sm text-[var(--color-status-error)]"
              >
                {errors.terms}
              </div>
            )}

            {statusMessage && (
              <div
                role="status"
                className="mt-5 border border-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-4 py-3 text-sm text-[var(--color-text-primary)]"
              >
                {statusMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <FormField
                id="signup-fullname"
                name="fullName"
                label="Full Name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="Enter your full name"
                required
                autoComplete="name"
                error={errors.fullName}
              />

              <FormField
                id="signup-organization"
                name="organization"
                label="Organization Name"
                value={organization}
                onChange={(e) => {
                  setOrganization(e.target.value);
                  setErrors((prev) => ({ ...prev, organization: undefined }));
                }}
                placeholder="Registered company name"
                required
                autoComplete="organization"
                error={errors.organization}
              />

              <FormField
                id="signup-email"
                name="email"
                label="Work Email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="name@company.com"
                required
                autoComplete="email"
                error={errors.email}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  id="signup-password"
                  name="password"
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  placeholder="Minimum 8 characters"
                  required
                  autoComplete="new-password"
                  error={errors.password}
                />

                <FormField
                  id="signup-confirm-password"
                  name="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                  }}
                  placeholder="Repeat password"
                  required
                  autoComplete="new-password"
                  error={errors.confirmPassword}
                />
              </div>

              <div className="pt-1">
                <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug text-[var(--color-text-secondary)]">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      setErrors((prev) => ({ ...prev, terms: undefined }));
                    }}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded-[2px] border-[var(--color-border-strong)] accent-[var(--color-primary)]"
                  />
                  <span>
                    I acknowledge the{' '}
                    <Link
                      to="/terms-and-conditions"
                      className="font-medium text-[var(--color-primary)] hover:underline"
                    >
                      Terms &amp; Conditions
                    </Link>{' '}
                    and{' '}
                    <Link
                      to="/privacy-policy"
                      className="font-medium text-[var(--color-primary)] hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </div>

              <Button type="submit" variant="primary" size="md" fullWidth>
                Sign Up
              </Button>
            </form>
            <GoogleAuth signup />

            <div className="mt-6 border-t border-[var(--color-border)] pt-5 text-center text-sm text-[var(--color-text-secondary)]">
              <span>Already have an account? </span>
              <Link
                to="/login"
                className="font-medium text-[var(--color-primary)] hover:underline"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};
