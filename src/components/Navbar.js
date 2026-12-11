import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { TRANSLATIONS, localizeUser } from '../i18n/translations';
import { setLocale, toggleTheme } from '../features/ui/uiSlice';
import { demoLogin, logout } from '../features/user/userSlice';

const NAV_ICONS = {
  directory: 'M17 20h5v-2a4 4 0 00-4-4h-1m-4 6H2v-2a4 4 0 014-4h7a4 4 0 014 4v2zM9 10a4 4 0 100-8 4 4 0 000 8z',
  book: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  appointments: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
  reference: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  ai: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  manage: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
};

const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { locale, theme } = useSelector((state) => state.ui);
  const { user, loading } = useSelector((state) => state.user);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;
  const isRtl = locale === 'ar';

  const navItems = [
    { key: 'directory', to: '/', label: t.nav.directory },
    { key: 'book', to: '/book', label: t.nav.book },
    { key: 'appointments', to: '/appointments', label: t.nav.appointments },
    { key: 'reference', to: '/health-reference', label: t.nav.reference },
    { key: 'ai', to: '/ai-navigator', label: t.nav.ai },
    { key: 'manage', to: '/manage-doctors', label: t.nav.manage },
  ];

  // Auto-close drawer on route navigation
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Lock body scroll & close on Escape key
  useEffect(() => {
    if (!drawerOpen) return undefined;
    document.body.classList.add('overflow-hidden');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const desktopLinkClass = ({ isActive }) => `px-3 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
    isActive
      ? 'bg-tealclinical text-white shadow-sm'
      : 'text-slate-700 dark:text-slate-200 hover:bg-tealclinical-mint/60 dark:hover:bg-nightshift-border'
  }`;

  const drawerLinkClass = ({ isActive }) => `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
    isActive
      ? 'bg-teal-500/15 text-teal-600 dark:text-teal-300'
      : 'text-slate-700 dark:text-slate-200 hover:bg-porcelain dark:hover:bg-nightshift-canvas'
  }`;

  const drawerClosedTransform = isRtl ? 'translate-x-full' : '-translate-x-full';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-mist dark:border-nightshift-border bg-white/90 dark:bg-nightshift-surface/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3">
            <Link to="/" className="flex items-center gap-2.5 shrink-0 whitespace-nowrap">
              <img src="/favicon.svg" alt="Health Clinic" className="w-8 h-8 rounded-xl shadow-sm shrink-0" />
              <span dir="ltr" className="text-lg font-extrabold tracking-tight text-ink dark:text-white whitespace-nowrap">
                Health <span className="text-tealclinical dark:text-tealclinical-luminous">Clinic</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1.5 min-w-0">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={desktopLinkClass}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:flex items-center rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas p-0.5 text-xs font-bold shrink-0">
                {[
                  { code: 'en', label: 'EN' },
                  { code: 'fr', label: 'FR' },
                  { code: 'ar', label: 'عربي' },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => dispatch(setLocale(lang.code))}
                    className={`px-2 py-1 rounded-lg whitespace-nowrap transition-colors ${
                      locale === lang.code
                        ? 'bg-tealclinical text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-tealclinical'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => dispatch(toggleTheme())}
                aria-label="Toggle theme"
                className="p-2 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-slate-700 dark:text-tealclinical-luminous hover:border-tealclinical transition-colors shrink-0"
              >
                {theme === 'dark' ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05L5.636 5.636m12.728 0l-1.414 1.414M7.05 16.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              {user ? (
                <div className="hidden md:flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-tealclinical-mint dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous">
                    {localizeUser(user, locale)}
                  </span>
                  <button
                    type="button"
                    onClick={() => dispatch(logout())}
                    className="px-3 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 border border-mist dark:border-nightshift-border hover:border-coralvital hover:text-coralvital transition-colors"
                  >
                    {t.nav.logout}
                  </button>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => dispatch(demoLogin())}
                    className="px-3 py-1.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 bg-tealclinical hover:bg-tealclinical-dark text-white transition-colors"
                  >
                    {t.nav.demo}
                  </button>
                  <Link
                    to="/login"
                    className="px-3 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 border border-mist dark:border-nightshift-border hover:border-tealclinical transition-colors"
                  >
                    {t.nav.login}
                  </Link>
                </div>
              )}

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                className="lg:hidden p-2 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-ink dark:text-white hover:border-tealclinical transition-colors shrink-0"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-Over Mobile Side Drawer (RTL-aware, z-50 above Leaflet & sticky header) */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          role="presentation"
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`fixed top-0 bottom-0 ${isRtl ? 'right-0' : 'left-0'} w-80 max-w-[85vw] bg-white dark:bg-nightshift-surface border-${isRtl ? 'l' : 'r'} border-mist dark:border-nightshift-border shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
            drawerOpen ? 'translate-x-0' : drawerClosedTransform
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 h-16 border-b border-mist dark:border-nightshift-border shrink-0">
            <Link to="/" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2.5">
              <img src="/favicon.svg" alt="Health Clinic" className="w-8 h-8 rounded-xl shadow-sm" />
              <span dir="ltr" className="text-base font-extrabold tracking-tight text-ink dark:text-white">
                Health <span className="text-tealclinical dark:text-tealclinical-luminous">Clinic</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 rounded-xl border border-mist dark:border-nightshift-border text-slate-600 dark:text-slate-300 hover:border-coralvital hover:text-coralvital transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Drawer Body */}
          <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={drawerLinkClass}
                onClick={() => setDrawerOpen(false)}
              >
                <svg className="w-5 h-5 shrink-0 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={NAV_ICONS[item.key]} />
                </svg>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-mist dark:border-nightshift-border space-y-3 bg-porcelain/60 dark:bg-nightshift-canvas/60 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{t.nav.language}</span>
              <div className="flex items-center rounded-xl border border-mist dark:border-nightshift-border bg-white dark:bg-nightshift-surface p-0.5 text-xs font-bold">
                {[
                  { code: 'en', label: 'EN' },
                  { code: 'fr', label: 'FR' },
                  { code: 'ar', label: 'عربي' },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => dispatch(setLocale(lang.code))}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${
                      locale === lang.code
                        ? 'bg-tealclinical text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => dispatch(toggleTheme())}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-white dark:bg-nightshift-surface text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              <span>{theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}</span>
              <span className="text-tealclinical dark:text-tealclinical-luminous">
                {theme === 'dark' ? '☀' : '☾'}
              </span>
            </button>

            {user ? (
              <div className="space-y-2 pt-1">
                <div className="px-3.5 py-2 rounded-xl bg-tealclinical-mint dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous text-xs font-bold text-center">
                  {localizeUser(user, locale)}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    dispatch(logout());
                    setDrawerOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl border border-coralvital/50 text-coralvital text-sm font-bold hover:bg-coralvital/10 transition-colors"
                >
                  {t.nav.logout}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    dispatch(demoLogin());
                    setDrawerOpen(false);
                  }}
                  className="py-2.5 rounded-xl bg-tealclinical hover:bg-tealclinical-dark text-white text-sm font-bold transition-colors"
                >
                  {t.nav.demo}
                </button>
                <Link
                  to="/login"
                  onClick={() => setDrawerOpen(false)}
                  className="py-2.5 text-center rounded-xl border border-mist dark:border-nightshift-border bg-white dark:bg-nightshift-surface text-sm font-bold hover:border-tealclinical transition-colors"
                >
                  {t.nav.login}
                </Link>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
};

export default Navbar;
