
import React from 'react';

import {
  ArrowRight,
  AudioLines,
  Users,
  Network,
  Megaphone,
  Building2,
  BarChart3,
  Upload,
  Smartphone,
  BadgeCheck,
  TrendingUp,
  BriefcaseBusiness,
  HeartHandshake,
  Headset,
  ChevronRight,
  Music2,
  CheckCircle2,
  Play,
} from 'lucide-react';

import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';

// ==========================================
// CORPORATE RBT FEATURES
// ==========================================

const features = [
  {
    title: 'Branded Caller Tunes',
    description:
      'Strengthen your brand with customised messages and corporate jingles.',
    icon: AudioLines,
  },
  {
    title: 'Department-Based RBT',
    description:
      'Dedicated caller tunes for different business departments.',
    icon: Users,
  },
  {
    title: 'Cadre-Based RBT',
    description:
      'Customised caller tunes based on employee and management levels.',
    icon: Network,
  },
  {
    title: 'Customer Engagement',
    description:
      'Promote business campaigns, offers and corporate announcements.',
    icon: Megaphone,
  },
  {
    title: 'Centralised Management',
    description:
      'Manage corporate clients, employee numbers and RBT assignments.',
    icon: Building2,
  },
  {
    title: 'Reporting & Analytics',
    description:
      'Corporate-wise, song-wise and mobile number-wise reporting.',
    icon: BarChart3,
  },
];

// ==========================================
// HOW IT WORKS
// ==========================================

const steps = [
  {
    number: '01',
    title: 'Register Client',
    description:
      'Create a corporate client account with organisation, contact and tariff details.',
    icon: Building2,
  },
  {
    number: '02',
    title: 'Upload Audio',
    description:
      'Upload customised corporate RBT audio files in WAV format.',
    icon: Upload,
  },
  {
    number: '03',
    title: 'Activate RBT',
    description:
      'Submit individual or bulk mobile numbers for RBT activation.',
    icon: Smartphone,
  },
  {
    number: '04',
    title: 'Generate Reports',
    description:
      'Monitor corporate RBT activity and generate operational reports.',
    icon: BarChart3,
  },
];

// ==========================================
// CORPORATE RBT BENEFITS
// ==========================================

const benefits = [
  {
    title: 'Enhanced Brand Visibility',
    description:
      'Strengthen your corporate identity by delivering branded audio messages to callers.',
    icon: BadgeCheck,
  },
  {
    title: 'Cost-Effective Promotion',
    description:
      'Use incoming calls as an additional channel to promote your products and services.',
    icon: TrendingUp,
  },
  {
    title: 'Professional Communication',
    description:
      'Deliver consistent corporate announcements and relevant business messages.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Improved Customer Engagement',
    description:
      'Create a more meaningful caller waiting experience through customised audio.',
    icon: HeartHandshake,
  },
];

// ==========================================
// HERO - CORPORATE RBT ILLUSTRATION
// ==========================================

const CorporateRbtIllustration: React.FC = () => {
  return (

    <div
      className="relative mx-auto flex min-h-[350px] w-full max-w-[550px] items-center justify-center overflow-hidden sm:min-h-[420px]"
      aria-hidden="true"
    >

      {/* BACKGROUND CIRCLES */}

      <div className="absolute h-[290px] w-[290px] rounded-full bg-[#fff1f1] sm:h-[350px] sm:w-[350px]" />

      <div className="absolute h-[245px] w-[245px] rounded-full border border-dashed border-[#efcaca] sm:h-[310px] sm:w-[310px]" />

      {/* DECORATIVE BACKGROUND DOTS */}

      <div className="absolute right-[16%] top-[9%] h-3 w-3 rounded-full bg-[#e40000]/20" />

      <div className="absolute bottom-[15%] right-[13%] h-5 w-5 rounded-full bg-[#e40000]/10" />

      <div className="absolute bottom-[5%] left-[28%] h-2 w-2 rounded-full bg-[#e40000]/30" />

      {/* SMARTPHONE */}

      <div className="relative z-10 h-[310px] w-[158px] rounded-[30px] border-[7px] border-[#18252f] bg-white shadow-xl sm:h-[350px] sm:w-[180px]">

        {/* PHONE NOTCH */}

        <div className="absolute left-1/2 top-0 h-[13px] w-[65px] -translate-x-1/2 rounded-b-xl bg-[#18252f]" />

        {/* PHONE CONTENT */}

        <div className="flex h-full flex-col items-center px-3 pt-8 text-center sm:pt-10">

          {/* AUDIO ICON */}

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#fff1f1] text-[#e40000] sm:h-20 sm:w-20">

            <AudioLines
              size={42}
              strokeWidth={1.8}
            />

          </div>

          {/* PHONE HEADING */}

          <h3 className="mt-4 text-sm font-bold text-[#18252f] sm:mt-5 sm:text-base">

            Corporate RBT

          </h3>

          <p className="mt-1 text-[10px] leading-4 text-slate-500">

            Your brand. Your sound.

          </p>

          {/* AUDIO WAVEFORM */}

          <div className="mt-4 flex h-12 shrink-0 items-center justify-center gap-[4px]">

            {[
              12, 23, 35, 18, 42, 29,
              13, 34, 22, 10, 18, 28,
            ].map((height, index) => (

              <span
                key={index}
                className="w-[4px] rounded-full bg-[#e40000]"
                style={{
                  height: `${height}px`,
                }}
              />

            ))}

          </div>

          {/* DECORATIVE PLAY SYMBOL */}

          <div className="mt-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e40000] text-white shadow-md sm:h-12 sm:w-12">

            <Play
              size={20}
              fill="currentColor"
              strokeWidth={1.5}
            />

          </div>

          {/* PHONE FOOTER */}

          <div className="mt-3 flex items-center gap-1 text-[10px] text-slate-500">

            <Music2 size={12} />

            Branded Caller Tune

          </div>

        </div>

      </div>

      {/* FLOATING CARD 1 - CORPORATE BRANDING */}

      <div className="absolute left-0 top-[12%] z-20 flex items-center gap-2 rounded-xl border border-[#e9ecef] bg-white p-2.5 shadow-lg sm:left-[2%] sm:gap-3 sm:p-4">

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff1f1] text-[#e40000] sm:h-11 sm:w-11">

          <Building2 size={22} />

        </div>

        <div>

          <p className="text-[11px] font-semibold text-[#18252f] sm:text-sm">

            Corporate

          </p>

          <p className="text-[10px] text-slate-500 sm:text-xs">

            Branding

          </p>

        </div>

      </div>

      {/* FLOATING CARD 2 - RBT MANAGEMENT */}

      <div className="absolute right-0 top-[42%] z-20 flex items-center gap-2 rounded-xl border border-[#e9ecef] bg-white p-2.5 shadow-lg sm:right-[1%] sm:gap-3 sm:p-4">

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff1f1] text-[#e40000] sm:h-11 sm:w-11">

          <CheckCircle2 size={23} />

        </div>

        <div>

          <p className="text-[11px] font-semibold text-[#18252f] sm:text-sm">

            RBT

          </p>

          <p className="text-[10px] text-slate-500 sm:text-xs">

            Management

          </p>

        </div>

      </div>

      {/* FLOATING CARD 3 - REPORTS AND ANALYTICS */}

      <div className="absolute bottom-[9%] left-0 z-20 flex items-center gap-2 rounded-xl border border-[#e9ecef] bg-white p-2.5 shadow-lg sm:left-[3%] sm:gap-3 sm:p-4">

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff1f1] text-[#e40000] sm:h-11 sm:w-11">

          <BarChart3 size={23} />

        </div>

        <div>

          <p className="text-[11px] font-semibold text-[#18252f] sm:text-sm">

            Reports &amp;

          </p>

          <p className="text-[10px] text-slate-500 sm:text-xs">

            Analytics

          </p>

        </div>

      </div>

    </div>

  );
};

// ==========================================
// MAIN HOMEPAGE
// ==========================================

export const HomePage: React.FC = () => {

  return (

    <PageLayout>

      {/* ==================================
          HERO SECTION
          ORIGINAL CONTENT + NEW ILLUSTRATION
      ================================== */}

      <section className="ccm-hero">

        <Container className="ccm-responsive-container">

          <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-12">

            {/* LEFT SIDE - EXISTING HERO CONTENT */}

            <div className="ccm-hero-content">

              <h1 className="ccm-hero-title">

                RBT Corporate Management System

              </h1>

              <div
                className="ccm-title-line"
                aria-hidden="true"
              />

              <p className="ccm-hero-description">

                Empower your business with customised
                caller tunes, consistent brand communication
                and centralised RBT management.

              </p>

              <div className="ccm-hero-buttons">

                <Button
                  to="/workspace"
                  variant="primary"
                  size="lg"
                >

                  <span>Get Started</span>

                  <ArrowRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />

                </Button>

              </div>

            </div>

            {/* RIGHT SIDE - CORPORATE RBT ILLUSTRATION */}

            <div className="flex min-w-0 items-center justify-center">

              <CorporateRbtIllustration />

            </div>

          </div>

        </Container>

      </section>

      {/* ==================================
          ABOUT CORPORATE RBT
      ================================== */}

      <section
        id="about-corporate-rbt"
        className="bg-white py-10 sm:py-12"
      >

        <Container className="ccm-responsive-container">

          <div className="mx-auto max-w-4xl text-center">

            <div className="ccm-section-heading">

              <h2>About Corporate RBT</h2>

              <div
                className="ccm-title-line ccm-title-line-center"
                aria-hidden="true"
              />

            </div>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-600">

              We specialise in Corporate Ring Back Tone
              (RBT) solutions that transform everyday
              business calls into meaningful brand
              experiences through customised messages,
              corporate jingles and department-specific
              caller tunes.

            </p>

          </div>

        </Container>

      </section>

      {/* ==================================
          SIX CORPORATE RBT FEATURES
      ================================== */}

      <section
        id="corporate-rbt-features"
        className="border-t border-[#e9ecef] bg-[#f8f9fa] py-10 sm:py-12"
      >

        <Container className="ccm-responsive-container">

          {/* SECTION HEADING */}

          <div className="ccm-section-heading">

            <h2>Our Features</h2>

            <div
              className="ccm-title-line ccm-title-line-center"
              aria-hidden="true"
            />

            <p>

              Corporate RBT solutions designed for
              your business.

            </p>

          </div>

          {/* FEATURE CARDS */}

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => {

              const Icon = feature.icon;

              return (

                <article
                  key={feature.title}
                  className="flex h-full flex-col items-center rounded-lg border border-[#dfe3e8] bg-white px-5 py-7 text-center transition-all duration-200 hover:border-[#e40000] hover:shadow-md"
                >

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#fff1f1] text-[#e40000]">

                    <Icon
                      size={25}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />

                  </div>

                  <h3 className="mb-2 text-base font-semibold text-[#18252f]">

                    {feature.title}

                  </h3>

                  <p className="max-w-xs text-sm leading-6 text-slate-600">

                    {feature.description}

                  </p>

                </article>

              );

            })}

          </div>

        </Container>

      </section>

      {/* ==================================
          HOW IT WORKS
      ================================== */}

      <section
        id="how-it-works"
        className="border-t border-[#e9ecef] bg-white py-10 sm:py-12"
      >

        <Container className="ccm-responsive-container">

          <div className="ccm-section-heading">

            <h2>How It Works</h2>

            <div
              className="ccm-title-line ccm-title-line-center"
              aria-hidden="true"
            />

            <p>

              Manage your Corporate RBT services
              in four simple steps.

            </p>

          </div>

          {/* FOUR STEP PROCESS */}

          <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

            {steps.map((step, index) => {

              const Icon = step.icon;

              return (

                <article
                  key={step.number}
                  className="relative flex h-full flex-col items-center px-4 py-3 text-center"
                >

                  {/* STEP ICON */}

                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fff1f1] text-[#e40000]">

                    <Icon
                      size={30}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />

                  </div>

                  {/* STEP NUMBER */}

                  <span className="mt-4 text-xs font-semibold tracking-wider text-[#e40000]">

                    STEP {step.number}

                  </span>

                  {/* STEP TITLE */}

                  <h3 className="mt-2 text-base font-semibold text-[#18252f]">

                    {step.title}

                  </h3>

                  {/* STEP DESCRIPTION */}

                  <p className="mt-2 max-w-[240px] text-sm leading-6 text-slate-600">

                    {step.description}

                  </p>

                  {/* CONNECTING ARROW */}

                  {index < steps.length - 1 && (

                    <ChevronRight
                      size={22}
                      strokeWidth={1.5}
                      className="absolute -right-5 top-8 hidden text-[#a8afb8] lg:block"
                      aria-hidden="true"
                    />

                  )}

                </article>

              );

            })}

          </div>

        </Container>

      </section>

      {/* ==================================
          WHY CORPORATE RBT?
      ================================== */}

      <section
        id="corporate-rbt-benefits"
        className="border-t border-[#e9ecef] bg-[#f8f9fa] py-10 sm:py-12"
      >

        <Container className="ccm-responsive-container">

          {/* SECTION HEADING */}

          <div className="ccm-section-heading">

            <h2>Why Corporate RBT?</h2>

            <div
              className="ccm-title-line ccm-title-line-center"
              aria-hidden="true"
            />

            <p>

              Turn every incoming call into a
              branding opportunity.

            </p>

          </div>

          {/* BENEFIT CARDS */}

          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">

            {benefits.map((benefit) => {

              const Icon = benefit.icon;

              return (

                <article
                  key={benefit.title}
                  className="flex h-full items-start gap-4 rounded-lg border border-[#dfe3e8] bg-white p-5 transition-all duration-200 hover:border-[#e40000] hover:shadow-md sm:p-6"
                >

                  {/* BENEFIT ICON */}

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#fff1f1] text-[#e40000]">

                    <Icon
                      size={25}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />

                  </div>

                  {/* BENEFIT CONTENT */}

                  <div className="min-w-0">

                    <h3 className="text-base font-semibold text-[#18252f]">

                      {benefit.title}

                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">

                      {benefit.description}

                    </p>

                  </div>

                </article>

              );

            })}

          </div>

        </Container>

      </section>

      {/* ==================================
          NEED ASSISTANCE?
      ================================== */}

      <section
        id="corporate-rbt-support"
        className="border-t border-[#e9ecef] bg-white py-10 sm:py-12"
      >

        <Container className="ccm-responsive-container">

          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">

            {/* SUPPORT ICON */}

            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#fff1f1] text-[#e40000]">

              <Headset
                size={30}
                strokeWidth={1.75}
                aria-hidden="true"
              />

            </div>

            {/* SUPPORT HEADING */}

            <div className="ccm-section-heading">

              <h2>Need Assistance?</h2>

              <div
                className="ccm-title-line ccm-title-line-center"
                aria-hidden="true"
              />

            </div>

            {/* SUPPORT DESCRIPTION */}

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">

              Our Corporate RBT support team is here
              to assist you with business enquiries,
              service requirements and technical support.

            </p>

            {/* CONTACT US BUTTON */}

            <div className="mt-6">

              <Button
                to="/contact"
                variant="primary"
                size="lg"
              >

                <span>Contact Us</span>

                <ArrowRight
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />

              </Button>

            </div>

          </div>

        </Container>

      </section>

      {/* ORIGINAL FOOTER PROVIDED BY PAGELAYOUT */}

    </PageLayout>

  );

};
