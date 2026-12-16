
import { LanguagePicker } from '../ui/LanguagePicker';

import React, {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from '../../routing';

import {
  Menu,
  X,
  CircleUserRound,
  ChevronDown,
  LayoutDashboard,
  Settings,
  LogOut,
} from 'lucide-react';

import {
  authNavItems,
  primaryNavItems,
} from '../../config/navigation';

import { BrandMark } from '../brand/BrandMark';
import { SESSION } from '../../utils/localAuth';
import { Container } from '../ui/Container';

// ==========================================
// UPDATED PUBLIC NAVIGATION
// HOME AND CONTACT US ONLY
// ==========================================

const publicNavItems = primaryNavItems.filter(
  (item) => item.to === '/' || item.to === '/contact'
);

// ==========================================
// MAIN HEADER
// ==========================================

export const Header: React.FC = () => {

  const [openForPath, setOpenForPath] =
    useState<string | null>(null);

  const [isScrolled, setIsScrolled] =
    useState(false);

  const { pathname } = useLocation();

  const navigate = useNavigate();

  const session = sessionStorage.getItem(SESSION);

  const signedIn = !!session;

  let account: {
    name?: string;
    email?: string;
  } | null = null;

  try {
    account = session ? JSON.parse(session) : null;
  } catch {
    // Invalid local session.
  }

  const [accountPath, setAccountPath] =
    useState<string | null>(null);

  const accountOpen = accountPath === pathname;

  const accountRef = useRef<HTMLDivElement>(null);

  const mobileAccountRef =
    useRef<HTMLDivElement>(null);

  const headerRef = useRef<HTMLElement>(null);

  const mobileMenuOpen = openForPath === pathname;

  // ========================================
  // MENU CONTROLS
  // ========================================

  const closeAccount = () => {
    setAccountPath(null);
  };

  const closeMenu = () => {
    setOpenForPath(null);
  };

  const toggleAccount = () => {
    setOpenForPath(null);

    setAccountPath(
      prev => prev === pathname ? null : pathname
    );
  };

  const toggleMenu = () => {
    closeAccount();

    setOpenForPath(
      prev => prev === pathname ? null : pathname
    );
  };

  // ========================================
  // EXISTING LOGOUT FUNCTIONALITY
  // ========================================

  const logout = () => {

    sessionStorage.removeItem(SESSION);

    closeAccount();

    closeMenu();

    navigate('/', {
      replace: true,
    });

  };

  // ========================================
  // HEADER SCROLL BEHAVIOUR
  // ========================================

  useEffect(() => {

    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    onScroll();

    window.addEventListener(
      'scroll',
      onScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        'scroll',
        onScroll
      );
    };

  }, []);

  // ========================================
  // MOBILE MENU CLOSE EVENTS
  // ========================================

  useEffect(() => {

    if (!mobileMenuOpen) return;

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {

      if (event.key === 'Escape') {
        setOpenForPath(null);
      }

    };

    const handlePointerDown = (
      event: MouseEvent
    ) => {

      if (
        headerRef.current &&
        !headerRef.current.contains(
          event.target as Node
        )
      ) {

        setOpenForPath(null);

      }

    };

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    document.addEventListener(
      'mousedown',
      handlePointerDown
    );

    return () => {

      window.removeEventListener(
        'keydown',
        handleKeyDown
      );

      document.removeEventListener(
        'mousedown',
        handlePointerDown
      );

    };

  }, [mobileMenuOpen]);

  // ========================================
  // ACCOUNT DROPDOWN CLOSE EVENTS
  // ========================================

  useEffect(() => {

    if (!accountOpen) return;

    const outside = (
      event: PointerEvent
    ) => {

      const target = event.target as Node;

      if (
        !accountRef.current?.contains(target) &&
        !mobileAccountRef.current?.contains(target)
      ) {

        setAccountPath(null);

      }

    };

    const escape = (
      event: KeyboardEvent
    ) => {

      if (event.key === 'Escape') {

        setAccountPath(null);

        const buttons = [
          accountRef.current,
          mobileAccountRef.current,
        ];

        buttons
          .find(
            el => el && el.getClientRects().length
          )
          ?.querySelector('button')
          ?.focus();

      }

    };

    document.addEventListener(
      'pointerdown',
      outside
    );

    document.addEventListener(
      'keydown',
      escape
    );

    return () => {

      document.removeEventListener(
        'pointerdown',
        outside
      );

      document.removeEventListener(
        'keydown',
        escape
      );

    };

  }, [accountOpen]);

  useEffect(() => {

    setAccountPath(null);

  }, [pathname]);

  // ========================================
  // EXISTING ACCOUNT CONTROL
  // ========================================

  const accountControl = (
    mobile = false
  ) => (

    <div
      ref={mobile ? mobileAccountRef : accountRef}
      className="relative"
    >

      <button
        type="button"
        aria-label="My account"
        aria-expanded={accountOpen}
        onClick={toggleAccount}
        className="flex min-h-11 items-center gap-1.5 rounded-md px-2 text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary-subtle)] cursor-pointer"
      >

        <CircleUserRound
          size={28}
          strokeWidth={1.6}
        />

        <ChevronDown
          size={14}
          className={`transition-transform ${
            accountOpen ? 'rotate-180' : ''
          }`}
        />

      </button>

      {accountOpen && (

        <div className="absolute right-0 top-full z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-[var(--color-border)] bg-white shadow-lg">

          {/* ACCOUNT DETAILS */}

          <div className="flex items-center gap-3 border-b border-[var(--color-border)] p-4">

            <CircleUserRound
              size={36}
              className="shrink-0 text-[var(--color-primary)]"
            />

            <div className="min-w-0">

              <p className="truncate text-sm font-semibold text-[#18252F]">

                {account?.name || 'My Account'}

              </p>

              {account?.email && (

                <p className="truncate text-xs text-slate-500">

                  {account.email}

                </p>

              )}

            </div>

          </div>

          {/* CORPORATE WORKSPACE */}

          <Link
            to="/workspace"
            onClick={closeAccount}
            className="flex items-center gap-3 px-4 py-3 text-sm text-[#18252F] hover:bg-[#F5F6F8]"
          >

            <LayoutDashboard size={18} />

            Corporate Workspace

          </Link>

          {/* ACCOUNT SETTINGS */}

          <Link
            to="/workspace/settings"
            onClick={closeAccount}
            className="flex items-center gap-3 px-4 py-3 text-sm text-[#18252F] hover:bg-[#F5F6F8]"
          >

            <Settings size={18} />

            Account Settings

          </Link>

          {/* LOGOUT */}

          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 border-t border-[var(--color-border)] px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
          >

            <LogOut size={18} />

            Logout

          </button>

        </div>

      )}

    </div>

  );

  const isTransparentTop =
    !isScrolled &&
    !mobileMenuOpen &&
    !accountOpen;

  // ========================================
  // HEADER UI
  // ========================================

  return (

    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b transition-colors duration-200 backdrop-blur-md ${
        isTransparentTop
          ? 'border-[var(--color-border)] bg-white'
          : 'border-[var(--color-border)] bg-white'
      }`}
    >

      <Container>

        <div className="ccm-header-grid">

          {/* ==================================
              ORIGINAL AIRTEL LOGO - UNCHANGED
          ================================== */}

          <div className="ccm-header-brand flex items-center justify-start min-w-0">

            <Link
              to="/"
              className="inline-flex items-center rounded-[var(--radius-xs)] py-1 focus-visible:outline-2"
              aria-label="RBT Client Management Home"
            >

              <BrandMark variant="light" />

            </Link>

          </div>

          {/* ==================================
              DESKTOP NAVIGATION
              HOME AND CONTACT US ONLY
          ================================== */}

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex xl:items-center xl:gap-1"
          >

            {publicNavItems.map((item) => (

              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative inline-flex h-[var(--header-height)] items-center px-4 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--color-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                  }`
                }
              >

                {({ isActive }) => (

                  <>

                    <span>

                      {item.label}

                    </span>

                    <span
                      aria-hidden="true"
                      className={`absolute right-3 bottom-0 left-3 h-[2px] transition-opacity duration-150 ${
                        isActive
                          ? 'bg-[var(--color-primary)] opacity-100'
                          : 'bg-[var(--color-border-strong)] opacity-0'
                      }`}
                    />

                  </>

                )}

              </NavLink>

            ))}

          </nav>

          {/* ==================================
              DESKTOP AUTHENTICATION CONTROLS
          ================================== */}

          <div className="ccm-desktop-actions hidden xl:flex xl:items-center xl:justify-end xl:gap-2.5">

            <LanguagePicker />

            {signedIn ? (

              accountControl()

            ) : (

              <>

                {/* LOGIN */}

                <NavLink
                  to={authNavItems[0].to}
                  className={({ isActive }) =>
                    `inline-flex min-h-[38px] items-center rounded-[var(--radius-sm)] border px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'border-[var(--color-primary)] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]'
                        : 'border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text-primary)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-subtle)] hover:text-[var(--color-primary)]'
                    }`
                  }
                >

                  {authNavItems[0].label}

                </NavLink>

                {/* SIGN UP */}

                <NavLink
                  to={authNavItems[1].to}
                  className={({ isActive }) =>
                    `inline-flex min-h-[38px] items-center rounded-[var(--radius-sm)] border px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'border-[var(--color-primary-active)] bg-[var(--color-primary-active)] text-white'
                        : 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)]'
                    }`
                  }
                >

                  {authNavItems[1].label}

                </NavLink>

              </>

            )}

          </div>

          {/* ==================================
              MOBILE HEADER CONTROLS
          ================================== */}

          <div className="ccm-mobile-actions flex items-center justify-end gap-1 xl:hidden">

            <LanguagePicker />

            {signedIn && accountControl(true)}

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] transition-colors duration-150 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer"
            >

              {mobileMenuOpen ? (

                <X
                  size={20}
                  strokeWidth={1.75}
                />

              ) : (

                <Menu
                  size={20}
                  strokeWidth={1.75}
                />

              )}

            </button>

          </div>

        </div>

      </Container>

      {/* ====================================
          MOBILE RESPONSIVE NAVIGATION
      ==================================== */}

      {mobileMenuOpen && (

        <div
          id="mobile-navigation-panel"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] xl:hidden"
        >

          <Container className="py-4">

            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col space-y-1"
            >

              {publicNavItems.map((item) => (

                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center border-l-2 px-3.5 py-2.5 text-[15px] font-medium transition-colors duration-150 ${
                      isActive
                        ? 'border-[var(--color-primary)] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]'
                        : 'border-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-text-primary)]'
                    }`
                  }
                >

                  {item.label}

                </NavLink>

              ))}

            </nav>

            {/* MOBILE AUTHENTICATION */}

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--color-border)] pt-4">

              {signedIn ? (

                <>

                  <Link
                    to="/workspace"
                    onClick={closeMenu}
                    className="px-3 py-3 text-sm"
                  >

                    Workspace

                  </Link>

                  <button
                    type="button"
                    onClick={logout}
                    className="rounded-md bg-[#e40000] px-4 py-2 text-sm text-white"
                  >

                    Logout

                  </button>

                </>

              ) : (

                <>

                  <NavLink
                    to="/login"
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] border px-4 text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]'
                          : 'border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                      }`
                    }
                  >

                    Login

                  </NavLink>

                  <NavLink
                    to="/signup"
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] border px-4 text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? 'border-[var(--color-primary-active)] bg-[var(--color-primary-active)] text-white'
                          : 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]'
                      }`
                    }
                  >

                    Sign Up

                  </NavLink>

                </>

              )}

            </div>

          </Container>

        </div>

      )}

    </header>

  );

};
