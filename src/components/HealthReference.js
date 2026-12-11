import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { apiRequest } from '../api/client';
import { TRANSLATIONS } from '../i18n/translations';

const QUICK_MEDS = ['ibuprofen', 'acetaminophen', 'amoxicillin', 'loratadine'];
const QUICK_CONDS = ['migraine', 'hypertension', 'eczema', 'osteoarthritis'];

const HealthReference = () => {
  const { locale } = useSelector((state) => state.ui);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const [tab, setTab] = useState('meds');
  const [query, setQuery] = useState('ibuprofen');
  const [results, setResults] = useState([]);
  const [source, setSource] = useState('');
  const [loading, setLoading] = useState(false);

  const runLookup = async (activeTab, searchTerm) => {
    setLoading(true);
    try {
      const endpoint = activeTab === 'meds'
        ? `/api/v1/health_reference/medications?q=${encodeURIComponent(searchTerm)}`
        : `/api/v1/health_reference/conditions?q=${encodeURIComponent(searchTerm)}`;
      const data = await apiRequest(endpoint);
      setResults(data.results || []);
      setSource(data.source || '');
    } catch (e) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runLookup(tab, query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleSubmit = (e) => {
    e.preventDefault();
    runLookup(tab, query);
  };

  const switchTab = (nextTab) => {
    const defaultQ = nextTab === 'meds' ? 'ibuprofen' : 'migraine';
    setTab(nextTab);
    setQuery(defaultQ);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-ink dark:text-white">{t.reference.title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.reference.subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => switchTab('meds')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
              tab === 'meds'
                ? 'bg-tealclinical text-white'
                : 'bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border'
            }`}
          >
            {t.reference.medsTab}
          </button>
          <button
            type="button"
            onClick={() => switchTab('conds')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
              tab === 'conds'
                ? 'bg-tealclinical text-white'
                : 'bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border'
            }`}
          >
            {t.reference.condsTab}
          </button>
        </div>

        {source && (
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-tealclinical-mint dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous">
            {t.reference.source}: {source}
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tab === 'meds' ? t.reference.medPlaceholder : t.reference.condPlaceholder}
          className="flex-1 px-4 py-3 rounded-2xl border border-mist dark:border-nightshift-border bg-white dark:bg-nightshift-surface text-sm"
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-2xl bg-tealclinical hover:bg-tealclinical-dark text-white font-bold text-sm"
        >
          {t.reference.search}
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        {(tab === 'meds' ? QUICK_MEDS : QUICK_CONDS).map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              setQuery(chip);
              runLookup(tab, chip);
            }}
            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border hover:border-tealclinical capitalize"
          >
            {chip}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-36 rounded-2xl bg-white dark:bg-nightshift-surface animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4">
          {tab === 'meds'
            ? results.map((med, idx) => (
              <article
                key={`${med.brand_name}-${idx}`}
                className="rounded-2xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-5 space-y-3 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-extrabold text-ink dark:text-white">{med.brand_name}</h2>
                    <p className="text-xs font-mono text-tealclinical-dark dark:text-tealclinical-luminous">
                      {med.generic_name}
                    </p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border">
                    {med.manufacturer}
                  </span>
                </div>
                <div className="grid md:grid-cols-3 gap-3 text-xs leading-relaxed">
                  <div className="p-3 rounded-xl bg-porcelain dark:bg-nightshift-canvas">
                    <strong className="block mb-1 text-ink dark:text-white">{t.reference.purpose}</strong>
                    <p className="text-slate-600 dark:text-slate-300">{med.purpose}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-porcelain dark:bg-nightshift-canvas">
                    <strong className="block mb-1 text-ink dark:text-white">{t.reference.dosage}</strong>
                    <p className="text-slate-600 dark:text-slate-300">{med.dosage}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-coralvital/5 border border-coralvital/20">
                    <strong className="block mb-1 text-coralvital">{t.reference.warnings}</strong>
                    <p className="text-slate-700 dark:text-slate-300">{med.warnings}</p>
                  </div>
                </div>
              </article>
            ))
            : results.map((cond, idx) => (
              <article
                key={`${cond.name}-${idx}`}
                className="rounded-2xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
              >
                <div className="space-y-1">
                  <h2 className="text-lg font-extrabold text-ink dark:text-white">{cond.name}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{cond.summary}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1 rounded-xl font-mono text-xs font-bold bg-tealclinical-mint dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous">
                    {t.reference.icdCode}: {cond.icd10}
                  </span>
                </div>
              </article>
            ))}
        </div>
      )}
    </div>
  );
};

export default HealthReference;
