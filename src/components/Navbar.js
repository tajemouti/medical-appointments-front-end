import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { API_BASE_URL } from '../api/client';
import { TRANSLATIONS, localizeUser } from '../i18n/translations';
import { setLocale, toggleTheme } from '../features/ui/uiSlice';
import { demoLogin, logout } from '../features/user/userSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const { locale, theme } = useSelector((state) => state.ui);
  const { user, loading } = useSelector((state) => state.user);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const navItems = [
    { to: '/', label: t.nav.directory },
    { to: '/book', label: t.nav.book },
    { to: '/appointments', label: t.nav.appointments },
    { to: '/health-reference', label: t.nav.reference },
    { to: '/ai-navigator', label: t.nav.ai },
    { to: '/manage-doctors', label: t.nav.manage },
  ];

  const linkClass = ({ isActive }) => `px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
    isActive
      ? 'bg-tealclinical text-white shadow-sm'
      : 'text-slate-700 dark:text-slate-200 hover:bg-tealclinical-mint/60 dark:hover:bg-nightshift-border'
  }`;

  return (
    <header className="sticky top-0 z-40 border-b border-mist dark:border-nightshift-border bg-white/90 dark:bg-nightshift-surface/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img src="/favicon.svg" alt="Health Clinic" className="w-9 h-9 rounded-xl shadow-sm" />
            <span dir="ltr" className="text-lg font-extrabold tracking-tight text-ink dark:text-white">
              Health <span className="text-tealclinical dark:text-tealclinical-luminous">Clinic</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
            <a
              href={`${API_BASE_URL}/api-docs`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl text-xs font-mono font-semibold text-tealclinical-dark dark:text-tealclinical-luminous border border-tealclinical/30 hover:bg-tealclinical-mint/50 dark:hover:bg-nightshift-border transition-colors"
            >
              {t.nav.swagger}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas p-0.5 text-xs font-bold">
              {[
                { code: 'en', label: 'EN' },
                { code: 'fr', label: 'FR' },
                { code: 'ar', label: 'عربي' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => dispatch(setLocale(lang.code))}
                  className={`px-2 py-1 rounded-lg transition-colors ${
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
              className="p-2 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-slate-700 dark:text-tealclinical-luminous hover:border-tealclinical transition-colors"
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
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-1.5 rounded-xl bg-tealclinical-mint dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous">
                  {localizeUser(user, locale)}
                </span>
                <button
                  type="button"
                  onClick={() => dispatch(logout())}
                  className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-mist dark:border-nightshift-border hover:border-coralvital hover:text-coralvital transition-colors"
                >
                  {t.nav.logout}
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => dispatch(demoLogin())}
                  className="text-xs font-bold px-3 py-2 rounded-xl bg-tealclinical hover:bg-tealclinical-dark text-white transition-colors"
                >
                  {t.nav.demo}
                </button>
                <Link
                  to="/login"
                  className="text-xs font-semibold px-3 py-2 rounded-xl border border-mist dark:border-nightshift-border hover:border-tealclinical transition-colors"
                >
                  {t.nav.login}
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl border border-mist dark:border-nightshift-border"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden py-3 border-t border-mist dark:border-nightshift-border flex flex-col gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={linkClass}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={`${API_BASE_URL}/api-docs`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl text-sm font-mono font-semibold text-tealclinical-dark dark:text-tealclinical-luminous"
            >
              {t.nav.swagger}
            </a>
            <div className="pt-2 flex items-center gap-2">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    dispatch(logout());
                    setMobileOpen(false);
                  }}
                  className="w-full py-2 rounded-xl border border-coralvital text-coralvital text-sm font-semibold"
                >
                  {t.nav.logout} ({localizeUser(user, locale)})
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(demoLogin());
                      setMobileOpen(false);
                    }}
                    className="flex-1 py-2 rounded-xl bg-tealclinical text-white text-sm font-bold"
                  >
                    {t.nav.demo}
                  </button>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 py-2 text-center rounded-xl border border-mist dark:border-nightshift-border text-sm font-semibold"
                  >
                    {t.nav.login}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
