import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TRANSLATIONS } from '../i18n/translations';
import { dismissWakeUp } from '../features/ui/uiSlice';

const WakeUpBanner = () => {
  const dispatch = useDispatch();
  const { locale, wakeUpVisible, wakeUpDismissed } = useSelector((state) => state.ui);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  if (!wakeUpVisible || wakeUpDismissed) return null;

  return (
    <div
      role="status"
      className="bg-tealclinical-mint/90 dark:bg-nightshift-surface border-b border-tealclinical/30 px-4 py-3"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="inline-block w-3 h-3 rounded-full bg-tealclinical animate-ping shrink-0" />
          <div>
            <p className="font-bold text-tealclinical-dark dark:text-tealclinical-luminous">
              {t.wakeUp.title}
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              {t.wakeUp.body}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => dispatch(dismissWakeUp())}
          className="px-3 py-1 rounded-lg text-xs font-semibold border border-tealclinical/40 text-tealclinical-dark dark:text-tealclinical-luminous hover:bg-white/60 dark:hover:bg-nightshift-border"
        >
          {t.wakeUp.dismiss}
        </button>
      </div>
    </div>
  );
};

export default WakeUpBanner;
