import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctors, fetchStats } from '../features/doctors/doctorsSlice';
import { demoLogin } from '../features/user/userSlice';
import { TRANSLATIONS, getDoctorPortrait, localizeDoctor } from '../i18n/translations';

const Home = () => {
  const dispatch = useDispatch();
  const { locale } = useSelector((state) => state.ui);
  const { user, loading: authLoading } = useSelector((state) => state.user);
  const { items: doctors, stats, loading } = useSelector((state) => state.doctors);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const [search, setSearch] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [city, setCity] = useState('');
  const [maxFee, setMaxFee] = useState('');
  const [minRating, setMinRating] = useState('');
  const [sort, setSort] = useState('rating_desc');

  useEffect(() => {
    dispatch(fetchStats());
  }, [dispatch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchDoctors({
        search,
        specialization,
        city,
        max_fee: maxFee,
        min_rating: minRating,
        sort,
      }));
    }, 180);
    return () => clearTimeout(timer);
  }, [dispatch, search, specialization, city, maxFee, minRating, sort]);

  const resetFilters = () => {
    setSearch('');
    setSpecialization('');
    setCity('');
    setMaxFee('');
    setMinRating('');
    setSort('rating_desc');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Editorial Clinical Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-7 sm:p-10 shadow-sm">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-tealclinical-mint dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous">
              <span className="w-2 h-2 rounded-full bg-tealclinical" />
              {t.hero.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink dark:text-white leading-tight">
              {t.hero.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {!user && (
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={() => dispatch(demoLogin())}
                  className="px-6 py-3 rounded-2xl bg-tealclinical hover:bg-tealclinical-dark text-white font-bold text-sm shadow-sm transition-colors"
                >
                  {t.hero.tryDemo}
                </button>
              )}
              <Link
                to="/ai-navigator"
                className="px-6 py-3 rounded-2xl bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border hover:border-tealclinical font-bold text-sm text-ink dark:text-white transition-colors"
              >
                {t.hero.askAi}
              </Link>
              <Link
                to="/book"
                className="px-6 py-3 rounded-2xl border border-tealclinical/40 text-tealclinical-dark dark:text-tealclinical-luminous hover:bg-tealclinical-mint/40 font-bold text-sm transition-colors"
              >
                {t.nav.book}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {[
              { value: stats?.doctors_count ?? doctors.length ?? 8, label: t.hero.statsDoctors },
              { value: stats?.specialties_count ?? 8, label: t.hero.statsSpecialties },
              { value: `${stats?.average_rating ?? 4.8} ★`, label: t.hero.statsRating },
              { value: stats?.appointments_count ?? 0, label: t.hero.statsVisits },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border p-5"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-tealclinical-dark dark:text-tealclinical-luminous font-mono">
                  {item.value}
                </div>
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="rounded-2xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-4 sm:p-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.filters.searchPlaceholder}
            className="lg:col-span-2 px-4 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm focus:outline-none focus:ring-2 focus:ring-tealclinical"
          />

          <select
            aria-label={t.filters.allSpecialties}
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
          >
            <option value="">{t.filters.allSpecialties}</option>
            {(stats?.specialties || []).map((spec) => (
              <option key={spec} value={spec}>
                {(stats?.specialties_translations?.[spec]?.[locale]) || spec}
              </option>
            ))}
          </select>

          <select
            aria-label={t.filters.allCities}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
          >
            <option value="">{t.filters.allCities}</option>
            {(stats?.cities || []).map((c) => (
              <option key={c} value={c}>
                {(stats?.cities_translations?.[c]?.[locale]) || c}
              </option>
            ))}
          </select>

          <select
            aria-label={t.filters.maxFee}
            value={maxFee}
            onChange={(e) => setMaxFee(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
          >
            <option value="">{t.filters.maxFee}</option>
            <option value="80">{t.filters.upTo} $80</option>
            <option value="100">{t.filters.upTo} $100</option>
            <option value="120">{t.filters.upTo} $120</option>
          </select>

          <select
            aria-label={t.filters.sortBy}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
          >
            <option value="rating_desc">{t.filters.sortRating}</option>
            <option value="fee_asc">{t.filters.sortFeeAsc}</option>
            <option value="fee_desc">{t.filters.sortFeeDesc}</option>
            <option value="experience_desc">{t.filters.sortExp}</option>
          </select>
        </div>
      </section>

      {/* Specialist Directory Grid */}
      <section>
        {loading && doctors.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((skeleton) => (
              <div
                key={skeleton}
                className="h-96 rounded-2xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border animate-pulse"
              />
            ))}
          </div>
        ) : doctors.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border">
            <p className="text-slate-600 dark:text-slate-300 font-medium mb-4">{t.filters.noResults}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-tealclinical text-white font-bold text-sm"
            >
              {t.filters.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((rawDoc) => {
              const doc = localizeDoctor(rawDoc, locale);
              return (
                <article
                  key={doc.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border shadow-sm hover:shadow-md hover:border-tealclinical/60 transition-all"
                >
                  <div className="relative aspect-[4/3] bg-porcelain dark:bg-nightshift-canvas overflow-hidden">
                    <img
                      src={getDoctorPortrait(doc)}
                      alt={doc.displayName}
                      onError={(e) => {
                        e.currentTarget.src = '/images/doctors/default-doctor.jpg';
                      }}
                      className="w-full h-full object-cover object-[50%_18%] group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-white/95 dark:bg-nightshift-surface/95 text-tealclinical-dark dark:text-tealclinical-luminous shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-coralvital" />
                      {t.filters.availableToday}
                    </span>
                    <span className="absolute top-3 end-3 px-2.5 py-1 rounded-full text-xs font-bold bg-ink/80 text-white font-mono">
                      ★ {Number(doc.rating || 4.8).toFixed(1)}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <span className="inline-block px-2.5 py-0.5 rounded-lg text-xs font-bold bg-tealclinical-mint dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous">
                        {doc.displaySpecialty}
                      </span>
                      <h2 className="text-lg font-extrabold text-ink dark:text-white leading-snug">
                        {doc.displayName}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {doc.displayCity} &bull; {doc.experience_years || 10} {t.filters.yearsExp}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-mist dark:border-nightshift-border flex items-center justify-between gap-2">
                      <div>
                        <span className="text-lg font-extrabold font-mono text-ink dark:text-white">
                          ${Number(doc.fee || 80).toFixed(0)}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400"> {t.filters.perVisit}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/doctors/${doc.id}`}
                          className="px-3 py-1.5 rounded-xl border border-mist dark:border-nightshift-border text-xs font-bold hover:border-tealclinical transition-colors"
                        >
                          {t.filters.viewProfile}
                        </Link>
                        <Link
                          to={`/book?doctorId=${doc.id}`}
                          className="px-3 py-1.5 rounded-xl bg-tealclinical hover:bg-tealclinical-dark text-white text-xs font-bold transition-colors"
                        >
                          {t.filters.bookNow}
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
