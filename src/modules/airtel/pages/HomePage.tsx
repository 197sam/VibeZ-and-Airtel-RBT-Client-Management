
import React from 'react';
import { Link } from '../routing';
import {
  ArrowRight,
  BarChart3,
  Building2,
  CircleMinus,
  List,
} from 'lucide-react';

import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SESSION } from '../utils/localAuth';

interface ServiceSummaryCard {
  title: string;
  description: string;
  to: string;
  icon: React.ReactNode;
}

const RbtWaveformIcon: React.FC = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect
      x="2.5" y="10" width="2" height="4"
      rx="1" fill="#18252F"
    />
    <rect
      x="6.5" y="7" width="2" height="10"
      rx="1" fill="#18252F"
    />
    <rect
      x="10.5" y="4" width="2.2" height="16"
      rx="1.1" fill="#e40000"
    />
    <rect
      x="14.7" y="7" width="2" height="10"
      rx="1" fill="#18252F"
    />
    <rect
      x="18.7" y="10" width="2" height="4"
      rx="1" fill="#18252F"
    />
  </svg>
);

const serviceCards: ServiceSummaryCard[] = [
  {
    title: 'Create / Edit RBT Client',
    description:
      'Onboard and manage corporate organizations and their business details.',
    to: '/workspace/create-client',
    icon: <Building2 size={22} strokeWidth={1.75} />,
  },
  {
    title: 'Activate RBT',
    description:
      'Activate and manage caller tunes for single or bulk mobile numbers.',
    to: '/workspace/activate',
    icon: <RbtWaveformIcon />,
  },
  {
    title: 'Generate Reports',
    description:
      'Generate date-range reports and track service usage.',
    to: '/workspace/reports',
    icon: <BarChart3 size={22} strokeWidth={1.75} />,
  },
  {
    title: 'List of Clients',
    description:
      'View, edit and delete saved RBT clients.',
    to: '/workspace/list-clients',
    icon: <List size={22} strokeWidth={1.75} />,
  },
  {
    title: 'Deactivate RBT',
    description:
      'Retrieve and deactivate selected caller tunes for single or bulk numbers.',
    to: '/workspace/deactivate',
    icon: <CircleMinus size={22} strokeWidth={1.75} />,
  },
];

const workflowSteps = [
  {
    step: '01',
    title: 'Corporate Account Setup',
    detail:
      'Register enterprise client profiles, business units, and authorized contacts.',
  },
  {
    step: '02',
    title: 'RBT Service Provisioning',
    detail:
      'Assign, activate, or update Ring Back Tones across designated corporate lines.',
  },
  {
    step: '03',
    title: 'Operational Reporting',
    detail:
      'Review activation records, active service summaries, and usage visibility.',
  },
];

export const HomePage: React.FC = () => {
  const signedIn = !!sessionStorage.getItem(SESSION);

  return (
    <PageLayout>

      {/* HERO SECTION */}

      <section className="ccm-hero">
        <Container className="ccm-responsive-container">
          <div className="ccm-hero-content">

            <h1 className="ccm-hero-title">
              RBT Client Management
            </h1>

            <div
              className="ccm-title-line"
              aria-hidden="true"
            />

            <p className="ccm-hero-description">
              A unified platform to manage corporate clients,
              caller tunes (RBT) and telecom service operations.
            </p>

            <div className="ccm-hero-buttons">

              <Button
                to={signedIn ? '/workspace' : '/login'}
                variant="primary"
                size="lg"
              >
                <span>
                  {signedIn ? 'Open Workspace' : 'Get Started'}
                </span>

                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>

              <Button
                to="/services"
                variant="secondary"
                size="lg"
              >
                Explore Services
              </Button>

            </div>
          </div>
        </Container>
      </section>

      {/* OUR SERVICES SECTION */}

      <section className="ccm-section">
        <Container className="ccm-responsive-container">

          <div className="ccm-section-heading">

            <h2>Our Services</h2>

            <div
              className="ccm-title-line ccm-title-line-center"
              aria-hidden="true"
            />

            <p>
              Core solutions for corporate telecom and
              RBT management.
            </p>

          </div>

          <div className="ccm-services-grid">

            {serviceCards.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="ccm-service-card"
              >

                <span
                  className="ccm-service-icon"
                  aria-hidden="true"
                >
                  {card.icon}
                </span>

                <div className="ccm-service-content">

                  <h3>{card.title}</h3>

                  <p>{card.description}</p>

                </div>

                <ArrowRight
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="ccm-service-arrow"
                />

              </Link>
            ))}

          </div>
        </Container>
      </section>

      {/* PLATFORM WORKFLOW */}

      <section className="ccm-section">
        <Container className="ccm-responsive-container">

          <div className="ccm-workflow-grid">

            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="ccm-workflow-item"
              >

                <span className="ccm-workflow-number">
                  {item.step}
                </span>

                <h3>{item.title}</h3>

                <p>{item.detail}</p>

              </div>
            ))}

          </div>

          {/* PORTAL ACCESS */}

          <div className="ccm-portal-access">

            <div className="ccm-portal-content">

              <h2>
                Access the RBT Client Management portal
              </h2>

              <p>
                {signedIn
                  ? 'Manage corporate clients, activation requests, deactivation and monthly reports from your workspace.'
                  : 'Sign in with your corporate credentials, register an organization account, or contact our support team for onboarding guidance.'}
              </p>

            </div>

            <div className="ccm-portal-buttons">

              <Button
                to={signedIn ? '/workspace' : '/login'}
                variant="secondary"
                size="md"
              >
                {signedIn ? 'Open Workspace' : 'Login'}
              </Button>

              <Button
                to="/contact"
                variant="primary"
                size="md"
              >
                Contact Us
              </Button>

            </div>

          </div>

        </Container>
      </section>

    </PageLayout>
  );
};
