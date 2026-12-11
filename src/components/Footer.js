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

        <div className="flex flex-wrap items-center justify-center gap-4">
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
            {' · '}
            <a
              href="https://github.com/tajemouti"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:text-tealclinical"
            >
              {t.footer.github}
            </a>
          </p>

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
