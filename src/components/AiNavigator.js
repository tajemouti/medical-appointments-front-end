import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { apiRequest } from '../api/client';
import { fetchDoctors } from '../features/doctors/doctorsSlice';
import { TRANSLATIONS, getDoctorPortrait, localizeDoctor } from '../i18n/translations';

const QUICK_SYMPTOMS = [
  'Recurring throbbing migraine headache with light sensitivity',
  'Mild itchy eczema skin rash on forearms',
  'Knee joint pain and stiffness after running',
  'Routine pediatric checkup and fever monitoring for child',
];

const AiNavigator = () => {
  const dispatch = useDispatch();
  const { locale } = useSelector((state) => state.ui);
  const { items: doctors } = useSelector((state) => state.doctors);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const [symptoms, setSymptoms] = useState('');
  const [nihSuggestions, setNihSuggestions] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (doctors.length === 0) {
      dispatch(fetchDoctors());
    }
  }, [dispatch, doctors.length]);

  useEffect(() => {
    if (symptoms.trim().length < 3) {
      setNihSuggestions([]);
      return undefined;
    }
    const timer = setTimeout(async () => {
      try {
        const data = await apiRequest(`/api/v1/health_reference/conditions?q=${encodeURIComponent(symptoms.trim().split(' ').slice(-1)[0])}`);
        setNihSuggestions((data.results || []).slice(0, 4));
      } catch (e) {
        setNihSuggestions([]);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [symptoms]);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/api/v1/ai_triage', {
        method: 'POST',
        body: JSON.stringify({ symptoms: symptoms.trim(), locale }),
      });
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const matchedDoctors = result
    ? doctors.filter((doc) => (result.matchedDoctorIds || []).includes(doc.id))
    : [];

  const urgencyBadge = (level) => {
    if (level === 'urgent') return { label: t.ai.urgencyUrgent, cls: 'bg-coralvital text-white' };
    if (level === 'soon') return { label: t.ai.urgencySoon, cls: 'bg-amber-500 text-white' };
    return { label: t.ai.urgencyRoutine, cls: 'bg-tealclinical text-white' };
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-ink dark:text-white">{t.ai.title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.ai.subtitle}</p>
      </div>

      <form
        onSubmit={handleAnalyze}
        className="rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-6 space-y-4 shadow-sm"
      >
        <label htmlFor="ai-symptoms" className="block text-xs font-bold uppercase tracking-wide text-slate-500">
          {t.ai.label}
        </label>
        <textarea
          id="ai-symptoms"
          rows={4}
          required
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder={t.ai.placeholder}
          className="w-full px-4 py-3 rounded-2xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
        />

        {nihSuggestions.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 font-semibold">NIH:</span>
            {nihSuggestions.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setSymptoms((prev) => `${prev.trim()} (${item.name})`)}
                className="px-2.5 py-1 rounded-full bg-tealclinical-mint/60 dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous font-semibold"
              >
                + {item.name}
              </button>
            ))}
          </div>
        )}

        <div className="space-y-2">
          <span className="text-xs text-slate-500 font-semibold">{t.ai.suggestions}</span>
          <div className="flex flex-wrap gap-2">
            {QUICK_SYMPTOMS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setSymptoms(sample)}
                className="px-3 py-1.5 rounded-xl text-xs bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border hover:border-tealclinical text-start"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="text-sm font-semibold text-coralvital">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-2xl bg-tealclinical hover:bg-tealclinical-dark disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-colors"
        >
          {loading ? t.ai.analyzing : t.ai.analyze}
        </button>
      </form>

      {result && (
        <section className="rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-6 space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.ai.recommended}</span>
              <h2 className="text-2xl font-extrabold text-tealclinical-dark dark:text-tealclinical-luminous">
                {result.recommendedSpecialty}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${urgencyBadge(result.urgencyLevel).cls}`}>
                {urgencyBadge(result.urgencyLevel).label}
              </span>
              <span className="px-2.5 py-1 rounded-lg font-mono text-[11px] bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border">
                {result.source}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-extrabold">{t.ai.tips}</h3>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {(result.careTips || []).map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          {matchedDoctors.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold">{t.ai.matchedDoctors}</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {matchedDoctors.map((raw) => {
                  const doc = localizeDoctor(raw, locale);
                  return (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={getDoctorPortrait(doc)}
                          alt={doc.displayName}
                          className="w-12 h-12 rounded-xl object-cover object-top"
                        />
                        <div>
                          <div className="font-bold text-sm">{doc.displayName}</div>
                          <div className="text-xs text-slate-500">
                            {doc.displaySpecialty} &bull; {doc.displayCity}
                          </div>
                        </div>
                      </div>
                      <Link
                        to={`/book?doctorId=${doc.id}`}
                        className="px-3.5 py-2 rounded-xl bg-tealclinical text-white text-xs font-bold shrink-0"
                      >
                        {t.filters.bookNow}
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <p className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-900 dark:text-amber-200">
            {result.disclaimer}
          </p>
        </section>
      )}
    </div>
  );
};

export default AiNavigator;
