import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { API_BASE_URL } from '../api/client';
import { TRANSLATIONS } from '../i18n/translations';

const Footer = () => {
  const { locale } = useSelector((state) => state.ui);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <footer className="mt-16 border-t border-mist dark:border-nightshift-border bg-white dark:bg-nightshift-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="Health Clinic" className="w-7 h-7 rounded-lg" />
          <span dir="ltr" className="font-bold text-ink dark:text-white">Health Clinic</span>
          <span className="text-slate-400">•</span>
          <a
            href={`${API_BASE_URL}/api-docs`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs font-semibold text-tealclinical-dark dark:text-tealclinical-luminous hover:underline"
          >
            {t.footer.swagger}
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <p className="text-center">
            {t.footer.creditPrefix}{' '}
            <a
              href="https://ajrass.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-tealclinical-dark dark:text-tealclinical-luminous hover:underline"
            >
              {t.footer.authorName}
            </a>
          </p>

          <a
            href="https://github.com/tajemouti"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-slate-700 dark:text-slate-200 hover:border-tealclinical hover:text-tealclinical dark:hover:text-tealclinical-luminous transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          {installPrompt && (
            <button
              type="button"
              onClick={handleInstall}
              className="px-3.5 py-1.5 rounded-xl bg-tealclinical hover:bg-tealclinical-dark text-white text-xs font-bold shadow-sm transition-colors"
            >
              {t.footer.installApp}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
