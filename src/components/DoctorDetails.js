import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctorById, submitReview } from '../features/doctors/doctorsSlice';
import { demoLogin } from '../features/user/userSlice';
import {
  TRANSLATIONS, getDoctorPortrait, localizeDay, localizeDoctor, localizeLanguage, localizeReview,
} from '../i18n/translations';
import ClinicMap from './ClinicMap';

const DoctorDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { locale } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.user);
  const { selectedDoctor, loading } = useSelector((state) => state.doctors);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    dispatch(fetchDoctorById(id));
  }, [dispatch, id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    setReviewError('');
    const result = await dispatch(submitReview({ doctorId: id, rating, comment: comment.trim() }));
    setSubmitting(false);
    if (submitReview.fulfilled.match(result)) {
      setComment('');
      setRating(5);
    } else {
      setReviewError(result.payload || t.details.reviewError);
    }
  };

  if (loading && !selectedDoctor) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="h-72 rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border animate-pulse" />
      </div>
    );
  }

  if (!selectedDoctor) return null;
  const doc = localizeDoctor(selectedDoctor, locale);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-tealclinical-dark dark:text-tealclinical-luminous hover:underline"
      >
        &larr; {t.details.back}
      </Link>

      <section className="rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border overflow-hidden shadow-sm">
        <div className="grid md:grid-cols-12">
          <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-porcelain dark:bg-nightshift-canvas overflow-hidden">
            <img
              src={getDoctorPortrait(doc)}
              alt={doc.displayName}
              onError={(e) => {
                e.currentTarget.src = '/images/doctors/default-doctor.jpg';
              }}
              className="w-full h-full md:min-h-[340px] max-h-[440px] object-cover object-[50%_18%]"
            />
          </div>
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-tealclinical-mint dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous">
                  {doc.displaySpecialty}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 font-mono">
                  ★ {Number(doc.rating || 4.8).toFixed(1)} ({doc.reviews_count || (doc.reviews || []).length})
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-ink dark:text-white">{doc.displayName}</h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{doc.displayBio}</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.details.experience}</div>
                <div className="font-extrabold font-mono text-base mt-0.5">
                  {doc.experience_years || 10} {t.details.years}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.details.duration}</div>
                <div className="font-extrabold font-mono text-base mt-0.5">
                  {doc.consultation_duration || 30} {t.details.minutes}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.details.fee}</div>
                <div className="font-extrabold font-mono text-base text-tealclinical-dark dark:text-tealclinical-luminous mt-0.5">
                  ${Number(doc.fee || 80).toFixed(0)}
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div>
                <strong>{t.details.languages}:</strong> {(doc.languages || []).map((l) => localizeLanguage(l, locale)).join(' • ')}
              </div>
              <div>
                <strong>{t.details.availableDays}:</strong> {(doc.available_days || []).map((d) => localizeDay(d, locale)).join(', ')}
              </div>
            </div>

            <Link
              to={`/book?doctorId=${doc.id}`}
              className="w-full py-3.5 rounded-2xl bg-tealclinical hover:bg-tealclinical-dark text-white font-bold text-center text-sm shadow-sm transition-colors"
            >
              {t.details.bookWithDoctor}
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Clinic Map */}
      <section className="rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-extrabold text-ink dark:text-white">{t.details.clinicLocation}</h2>
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {doc.displayAddress} — {doc.displayCity}
          </span>
        </div>
        <ClinicMap
          latitude={doc.latitude}
          longitude={doc.longitude}
          doctorName={doc.displayName}
          clinicAddress={doc.displayAddress}
        />
      </section>

      {/* Verified Patient Reviews */}
      <section className="rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-6 space-y-6 shadow-sm">
        <h2 className="text-xl font-extrabold text-ink dark:text-white">{t.details.reviewsTitle}</h2>

        {user ? (
          <form onSubmit={handleReviewSubmit} className="p-5 rounded-2xl bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-bold">{t.details.writeReview}</span>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-500 me-1">{t.details.yourRating}:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-lg ${star <= rating ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={3}
              required
              minLength={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={t.details.yourComment}
              className="w-full px-4 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-white dark:bg-nightshift-surface text-sm"
            />
            {reviewError && <p className="text-xs text-coralvital font-semibold">{reviewError}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-tealclinical hover:bg-tealclinical-dark text-white text-sm font-bold"
            >
              {t.details.submitReview}
            </button>
          </form>
        ) : (
          <div className="p-4 rounded-2xl bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border flex flex-wrap items-center justify-between gap-3 text-sm">
            <span>{t.details.signInToReview}</span>
            <button
              type="button"
              onClick={() => dispatch(demoLogin())}
              className="px-4 py-2 rounded-xl bg-tealclinical text-white text-xs font-bold"
            >
              {t.nav.demo}
            </button>
          </div>
        )}

        <div className="space-y-3">
          {(doc.reviews || []).map((rawRev) => {
            const rev = localizeReview(rawRev, locale);
            return (
              <div
                key={rev.id}
                className="p-4 rounded-2xl border border-mist dark:border-nightshift-border bg-porcelain/50 dark:bg-nightshift-canvas/60 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">{rev.displayAuthor}</span>
                  <span className="text-xs font-mono font-bold text-amber-500">
                    {'★'.repeat(rev.rating)}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">{rev.displayComment}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default DoctorDetails;
