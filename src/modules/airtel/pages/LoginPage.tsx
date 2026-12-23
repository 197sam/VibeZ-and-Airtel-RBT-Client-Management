import React, { useState } from 'react';
import { useNavigate, useSearchParams } from '../routing';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { FormField } from '../components/ui/FormField';
import { Section } from '../components/ui/Section';
import { useAirtelAuth } from '../utils/AuthProvider';
import { isValidEmail } from '../utils/validation';
import { EMAIL_US } from '../config/navigation';

interface LoginErrors {
  email?: string;
  password?: string;
}

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAirtelAuth();
  const [busy,setBusy]=useState(false);
  const [params] = useSearchParams();
  const next = params.get('next');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: LoginErrors = {};

    if (!email.trim()) {
      nextErrors.email = 'Corporate email is required.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid corporate email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatusMessage('');
      return;
    }

    setErrors({});
    setBusy(true);
    try {
      await login(email, password);
      navigate(next && /^\/workspace(?:\/[a-z-]+)?$/.test(next) ? next : '/workspace', { replace: true });
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Unable to continue.');
    } finally { setBusy(false); }
  };

  return (
    <PageLayout title="Login">
      <Section surface="canvas">
        <div className="mx-auto max-w-[440px]">
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] border-t-2 border-t-[var(--color-primary)] bg-white/88 p-6 shadow-[var(--shadow-xs)] backdrop-blur-sm sm:p-8">
            <div>
              <img src={`${import.meta.env.BASE_URL}images/airtel-logo.png`} alt="Airtel" className="ccm-auth-logo mb-4" width={56} height={64} />
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-primary)] uppercase">
                Portal Access
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Login to RBT Client Management
              </h1>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                Enter your corporate account credentials to continue.
              </p>
            </div>

            {statusMessage && (
              <div
                role="status"
                className="mt-5 border border-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-4 py-3 text-sm text-[var(--color-text-primary)]"
              >
                {statusMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <FormField
                id="login-email"
                name="email"
                label="Corporate Email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: undefined }));
                  if (statusMessage) setStatusMessage('');
                }}
                placeholder="name@company.com"
                required
                autoComplete="email"
                error={errors.email}
              />

              <div>
                <FormField
                  id="login-password"
                  name="password"
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((prev) => ({ ...prev, password: undefined }));
                    if (statusMessage) setStatusMessage('');
                  }}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  error={errors.password}
                />
                <div className="mt-2 flex justify-end">
                  <a href={EMAIL_US} target="_blank" rel="noopener noreferrer" className="text-[13px] font-medium text-[var(--color-primary)] transition-colors duration-150 hover:text-[var(--color-primary-hover)] hover:underline"
                  >
                    Forgot Password?
                  </a>
                </div>
              </div>

              <Button type="submit" variant="primary" size="md" fullWidth disabled={busy}>
                {busy ? 'Signing in…' : 'Login'}
              </Button>
            </form>
            <div className="mt-6 border-t border-[var(--color-border)] pt-5 text-center text-sm text-[var(--color-text-secondary)]">
              <p>Contact your administrator for account access.</p>
              <a href={EMAIL_US} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-medium text-[var(--color-primary)] hover:underline">Email Us</a>
            </div>
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};
