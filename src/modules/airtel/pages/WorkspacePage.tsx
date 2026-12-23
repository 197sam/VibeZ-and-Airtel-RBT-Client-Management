
import { useEffect, useState } from 'react';

import {
  Navigate,
  Link,
  useLocation,
  useNavigate,
  useParams,
} from '../routing';

import {
  ArrowLeft,
  ArrowRight,
  FileBarChart,
  AudioLines,
  CircleMinus,
  Settings,
  Plus,
  List,
  UsersRound,
} from 'lucide-react';

import { PageLayout } from '../components/layout/PageLayout';
import { Container } from '../components/ui/Container';
import { WorkspaceSidebar } from '../components/layout/WorkspaceSidebar';
import { AccountSettings } from '../components/AccountSettings';
import { allowed, authRequest } from '../utils/localAuth';
import { useAirtelAuth } from '../utils/AuthProvider';
import { UserManagement } from '../components/UserManagement';

// ==========================================
// WORKSPACE MODULES
// ==========================================

const modules = [
  {
    id: 'create-client',
    title: 'Create / Edit RBT Client',
    text: 'Register organizations and manage corporate contacts.',
    icon: Plus,
  },
  {
    id: 'list-clients',
    title: 'List of Clients',
    text: 'View, edit and delete saved RBT clients.',
    icon: List,
  },
  {
    id: 'manage-rbt',
    title: 'Manage RBT (Activate/Deactivate)',
    text: 'Choose activation or deactivation for corporate caller tunes.',
    icon: AudioLines,
  },
  {
    id: 'activate',
    title: 'Activate RBT',
    text: 'Upload WAV audio and activate single or bulk numbers.',
    icon: AudioLines,
  },
  {
    id: 'deactivate',
    title: 'Deactivate RBT',
    text: 'Retrieve and remove active caller tunes.',
    icon: CircleMinus,
  },
  {
    id: 'reports',
    title: 'Generate Reports',
    text: 'Generate reports for one or multiple organizations over a selected date range.',
    icon: FileBarChart,
  },
  { id: 'users', title: 'User Management', text: 'Create employee accounts and assign access.', icon: UsersRound },
  {
    id: 'settings',
    title: 'Account Settings',
    text: 'Account details and session controls.',
    icon: Settings,
  },
];

// ==========================================
// DASHBOARD OPTIONS
// ==========================================

const dashboardModules = modules.filter(
  module =>
    !['activate', 'deactivate'].includes(module.id)
);

const rbtModules = modules.filter(
  module =>
    ['activate', 'deactivate'].includes(module.id)
);

// ==========================================
// EXISTING WORKSPACE ENGINE
// ==========================================

type Engine = {
  open: (section: string) => Promise<void>;
  leave: () => void;
  confirm: (fn: () => void) => void;
};

const engine = () =>
  (
    window as Window & {
      ccmWorkspace?: Engine;
    }
  ).ccmWorkspace;

let loading: Promise<void> | undefined;

// ==========================================
// LOAD EXISTING JAVASCRIPT ENGINE
// ==========================================

function loadScript(name: string) {
  return new Promise<void>((resolve, reject) => {
    const el = document.createElement('script');

    el.src = `${import.meta.env.BASE_URL}${name}`;

    el.onload = () => resolve();

    el.onerror = () =>
      reject(
        new Error('Unable to load workspace assets.')
      );

    document.head.append(el);
  });
}

function loadEngine() {
  if (engine()) {
    return Promise.resolve();
  }

  if (!loading) {
    loading = loadScript('ccm-phone.js')
      .then(() => loadScript('ccm-engine.js'));
  }

  return loading;
}

// ==========================================
// EXISTING ENGINE PANEL
// ==========================================

function EnginePanel({
  section,
}: {
  section: string;
}) {
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setError('');

    loadEngine()
      .then(() => {
        if (!cancelled) {
          return engine()?.open(section);
        }
      })
      .catch(e => {
        if (!cancelled) {
          setError(String(e));
        }
      });

    return () => {
      cancelled = true;

      engine()?.leave();
    };
  }, [section]);

  return (
    <div id="ccm-engine">

      <link
        rel="stylesheet"
        href={`${import.meta.env.BASE_URL}ccm-engine.css`}
      />

      <div id="app">
        {error || 'Loading corporate operations…'}
      </div>

      <div
        id="toast"
        role="status"
        aria-live="polite"
      />

    </div>
  );
}

// ==========================================
// MAIN WORKSPACE PAGE
// ==========================================

export function WorkspacePage() {
  const { section } = useParams();

  const navigate = useNavigate();

  const location = useLocation();

  const {user, ready, error: authError, logout: endSession} = useAirtelAuth();
  const signedIn = !!user;
  const permitted = (id?:string) => allowed(user,id);
  const visibleModules=modules.filter(m=>permitted(m.id));

  const current = visibleModules.findIndex(
    module => module.id === section
  );

  const item = visibleModules[current];

  // ========================================
  // EXISTING NAVIGATION CONFIRMATION
  // ========================================

  const go = (path: string) => {
    const fn = () => navigate(path);

    if (
      engine() &&
      document.getElementById('ccm-engine')
    ) {
      engine()?.confirm(fn);
    } else {
      fn();
    }
  };

  // ========================================
  // LOGOUT
  // ========================================

  const handleLogout = () => {
    const logout = async () => {
      try { await endSession(); } catch { window.alert("Logout failed. Please try again."); return; }
      engine()?.leave();

      navigate('/', {
        replace: true,
      });
    };

    if (
      engine() &&
      document.getElementById('ccm-engine')
    ) {
      engine()?.confirm(logout);
    } else {
      logout();
    }
  };

  // ========================================
  // EXISTING ENGINE NAVIGATION EVENTS
  // ========================================

  useEffect(() => {
    const handler = (e: Event) =>
      navigate(
        '/workspace/' +
        (e as CustomEvent<string>).detail
      );

    window.addEventListener(
      'ccm:navigate',
      handler
    );

    return () => {
      window.removeEventListener(
        'ccm:navigate',
        handler
      );
    };
  }, [navigate]);

  // ========================================
  // EXISTING AUTHENTICATION CHECK
  // ========================================

  if (!ready) return <PageLayout title="Workspace"><Container className="py-10">Checking account access…</Container></PageLayout>;
  if (authError) return <PageLayout title="Workspace"><Container className="py-10"><p role="alert">{authError}</p><Link to="/login">Return to Login</Link></Container></PageLayout>;
  if (!signedIn) {
    return (
      <Navigate
        to={`/login?next=${encodeURIComponent(
          location.pathname
        )}`}
        replace
      />
    );
  }

  // ========================================
  // EXISTING DELETE CLIENT REDIRECTION
  // ========================================

  if (section === 'delete-client') {
    return (
      <Navigate
        to="/workspace/list-clients"
        replace
      />
    );
  }

  // ========================================
  // INVALID SECTION REDIRECTION
  // ========================================

  if (section && !permitted(section)) return <Navigate to="/workspace" replace />;
  if (
    section &&
    !item &&
    section !== 'client'
  ) {
    return (
      <Navigate
        to="/workspace"
        replace
      />
    );
  }

  // ========================================
  // PAGE TITLE
  // ========================================

  const title =
  item?.title ||
  (
    section === 'client'
      ? 'Client Management'
      : 'Corporate Client Management Dashboard'
  );
  const navButton =
    'inline-flex items-center gap-2 rounded-md border border-[#d9e0e6] bg-white px-3 py-2 text-sm font-medium text-[#e40000] hover:bg-[#fff1f1]';

  // ========================================
  // PAGE CONTENT
  // ========================================

  return (
    <PageLayout title={title}>

      <Container className="py-6 sm:py-8">

        {/* TOP NAVIGATION */}

        <div className="ccm-route-nav mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">

          <div className="flex flex-wrap items-center gap-2">

            <button
              type="button"
              className={navButton}
              onClick={() =>
                go(section ? '/workspace' : '/')
              }
            >
              <ArrowLeft size={16} />

              {section ? 'Workspace' : 'Home'}
            </button>

            <span className="text-slate-500">
              Home / Workspace

              {section ? ` / ${title}` : ''}
            </span>

          </div>

          <button
            type="button"
            className={navButton}
            onClick={() => go('/')}
          >
            Homepage

            <ArrowRight size={16} />
          </button>

        </div>

        {/* PAGE HEADING */}

        <div className="mb-6">

          <h1 className="text-3xl font-semibold tracking-tight text-(--color-dark)">
            {title}
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            {
              item?.text ||
              'Manage corporate clients, caller tunes and operational reports.'
            }
          </p>

        </div>

        {/* SIDEBAR AND WORKSPACE CONTENT */}

        <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">

          {/* EXISTING SIDEBAR */}

          <WorkspaceSidebar
            section={section}
            onNavigate={go}
            onLogout={handleLogout}
            canAccess={permitted}
          />

          {/* MAIN CONTENT */}

          <div className="min-w-0">

            {/* DASHBOARD AND MANAGE RBT */}

            {!section || section === 'manage-rbt' ? (

              <div className="grid gap-4 sm:grid-cols-2">

                {(
                  section === 'manage-rbt'
                    ? rbtModules
                    : dashboardModules
                ).filter(module=>permitted(module.id)).map(module => (

                  <Link
                    key={module.id}
                    to={'/workspace/' + module.id}
                    className="group flex flex-col gap-3 rounded-lg border border-[#d9e0e6] bg-white p-6 transition hover:border-[#e40000]"
                  >

                    <module.icon
                      className="text-[#e40000]"
                      size={24}
                    />

                    <h2 className="font-semibold text-[#18252F]">
                      {module.title}
                    </h2>

                    <p className="text-sm text-slate-600">
                      {module.text}
                    </p>

                    <ArrowRight
                      size={18}
                      className="mt-auto self-end text-[#e40000]"
                    />

                  </Link>

                ))}

              </div>

            ) : section === 'users' ? (
              <UserManagement />
            ) : section === 'settings' ? (

              /* UPDATED ACCOUNT SETTINGS */

              <AccountSettings
                onLogout={handleLogout}
                onChangePassword={async(currentPassword,password)=>{await authRequest("change-password",{currentPassword,password});}}
              />

            ) : (

              /* ORIGINAL WORKSPACE FUNCTIONALITY */

              <><p className="mb-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Client records are saved in Supabase. Audio, subscriber activations and reports remain local demo operations; do not enter live subscriber data.</p><EnginePanel section={section} /></>

            )}

            {/* PREVIOUS AND NEXT NAVIGATION */}

            {section && section !== 'settings' && (

              <div className="ccm-route-nav mt-6 flex flex-wrap justify-between gap-3">

                <button
                  type="button"
                  className={navButton}
                  onClick={() =>
                    go(
                      current > 0
                        ? '/workspace/' +
                          visibleModules[current - 1].id
                        : '/workspace'
                    )
                  }
                >

                  <ArrowLeft size={16} />

                  {
                    current > 0
                      ? visibleModules[current - 1].title
                      : 'Workspace'
                  }

                </button>

                <button
                  type="button"
                  className={navButton}
                  onClick={() =>
                    go(
                      current >= 0 &&
                      current < visibleModules.length - 1
                        ? '/workspace/' +
                          visibleModules[current + 1].id
                        : '/workspace'
                    )
                  }
                >

                  {
                    current >= 0 &&
                    current < visibleModules.length - 1
                      ? visibleModules[current + 1].title
                      : 'Workspace'
                  }

                  <ArrowRight size={16} />

                </button>

              </div>

            )}

          </div>

        </div>

      </Container>

    </PageLayout>
  );
}
