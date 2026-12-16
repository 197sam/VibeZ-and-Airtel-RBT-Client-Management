import React, { useState } from 'react';
import { Link } from '../routing';
import { ArrowLeft } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { FormField } from '../components/ui/FormField';
import { Section } from '../components/ui/Section';
import { isValidEmail } from '../utils/validation';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Corporate email is required.');
      setSubmitted(false);
      return;
    }
    if (!isValidEmail(email)) {
      setError('Enter a valid corporate email address.');
      setSubmitted(false);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <PageLayout title="Forgot Password">
      <Section surface="canvas">
        <div className="mx-auto max-w-[440px]">
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] border-t-2 border-t-[var(--color-primary)] bg-white/88 p-6 shadow-[var(--shadow-xs)] backdrop-blur-sm sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-primary)] uppercase">
                Account Recovery
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Reset Password
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Enter your registered corporate email address to initiate a password recovery
                request.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                className="mt-5 border border-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-4 py-3 text-sm text-[var(--color-text-primary)]"
              >
                Email validated. Password recovery delivery will be enabled once authentication
                services are integrated.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <FormField
                id="recovery-email"
                name="email"
                label="Corporate Email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                  if (submitted) setSubmitted(false);
                }}
                placeholder="name@company.com"
                required
                autoComplete="email"
                error={error}
              />

              <Button type="submit" variant="primary" size="md" fullWidth>
                Request Password Reset
              </Button>
            </form>

            <div className="mt-6 border-t border-[var(--color-border)] pt-5">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:underline"
              >
                <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Back to Login</span>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};
