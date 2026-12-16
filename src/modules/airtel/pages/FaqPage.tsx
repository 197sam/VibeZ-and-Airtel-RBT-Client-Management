import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';

interface FaqItem {
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    question: 'What is RBT Client Management?',
    answer:
      'RBT Client Management is a dedicated web portal for administering corporate telecom client accounts, coordinating Ring Back Tone (RBT) service provisioning, and maintaining operational reporting records.',
  },
  {
    question: 'Who is the RBT Client Management portal intended for?',
    answer:
      'The platform is designed for corporate telecom administrators and authorized organizational representatives responsible for managing business subscriber lines and RBT configurations.',
  },
  {
    question: 'What RBT operations does the platform support?',
    answer:
      'The platform is structured to coordinate corporate Ring Back Tone (RBT) assignment, activation, deactivation, and configuration tracking across authorized corporate lines.',
  },
  {
    question: 'How does RBT Client Management support operational reporting?',
    answer:
      'RBT Client Management organizes service records, activation histories, and account configuration summaries so corporate administrators can review service status clearly.',
  },
  {
    question: 'How do corporate administrators access the portal?',
    answer:
      'Authorized users access the platform through the Login page using their registered corporate credentials, or initiate registration through the Sign Up page.',
  },
  {
    question: 'What should I do if I forget my portal password?',
    answer:
      'Use the Forgot Password page to submit your registered corporate email address and initiate an account recovery request.',
  },
  {
    question: 'How can I contact support for onboarding assistance?',
    answer:
      'You can reach the support team via the Contact Us page or refer to the configured contact details listed in the website footer.',
  },
];

export const FaqPage: React.FC = () => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const allExpanded = openIndices.length === faqItems.length;

  const toggleItem = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const toggleAll = () => {
    setOpenIndices(allExpanded ? [] : faqItems.map((_, index) => index));
  };

  return (
    <PageLayout title="Frequently Asked Questions">
      <PageHeader
        eyebrow="Support"
        title="Frequently Asked Questions"
        description="Common questions regarding the RBT Client Management platform and portal access."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Help Centre', to: '/help' },
          { label: 'FAQ' },
        ]}
      />

      <Section surface="canvas">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-medium text-[var(--color-text-muted)]">
              {faqItems.length} reference questions
            </p>
            <button
              type="button"
              onClick={toggleAll}
              className="text-xs font-semibold text-[var(--color-primary)] transition-colors duration-150 hover:text-[var(--color-primary-hover)] hover:underline cursor-pointer"
            >
              {allExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          </div>

          <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 shadow-[var(--shadow-xs)] backdrop-blur-sm">
            {faqItems.map((item, index) => {
              const isOpen = openIndices.includes(index);
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-trigger-${index}`;

              return (
                <div key={item.question}>
                  <h2>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[15px] font-semibold text-[var(--color-text-primary)] transition-colors duration-150 hover:bg-[var(--color-surface-subtle)] cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className={`shrink-0 text-[var(--color-primary)] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h2>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-6 py-4 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 p-6 backdrop-blur-sm sm:flex-row sm:items-center">
            <p className="text-sm text-[var(--color-text-secondary)]">
              Have a question not covered above?
            </p>
            <Button to="/contact" variant="secondary" size="sm">
              Contact Support
            </Button>
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};
