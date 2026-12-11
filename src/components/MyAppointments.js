import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { API_BASE_URL, getAuthToken } from '../api/client';
import { fetchReservations, updateReservation } from '../features/appointments/appointmentsSlice';
import { fetchDoctorAvailability } from '../features/doctors/doctorsSlice';
import { demoLogin } from '../features/user/userSlice';
import { TRANSLATIONS, getDoctorPortrait, localizeDoctor } from '../i18n/translations';

const MyAppointments = () => {
  const dispatch = useDispatch();
  const { locale } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.user);
  const { items: reservations, loading } = useSelector((state) => state.appointments);
  const { availability } = useSelector((state) => state.doctors);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const [tab, setTab] = useState('upcoming');
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [newDate, setNewDate] = useState('');
  const [newSlot, setNewSlot] = useState('');

  useEffect(() => {
    if (user) {
      dispatch(fetchReservations());
    }
  }, [dispatch, user]);

  useEffect(() => {
    if (rescheduleTarget && newDate) {
      dispatch(fetchDoctorAvailability({ doctorId: rescheduleTarget.doctor_id, date: newDate }));
    }
  }, [dispatch, rescheduleTarget, newDate]);

  const todayStr = new Date().toISOString().split('T')[0];

  const filtered = reservations.filter((res) => {
    if (tab === 'cancelled') return res.status === 'cancelled';
    if (tab === 'past') return res.status === 'completed' || (res.status === 'confirmed' && res.date < todayStr);
    return res.status === 'confirmed' && res.date >= todayStr;
  });

  const openReschedule = (res) => {
    setRescheduleTarget(res);
    setNewDate(res.date || todayStr);
    setNewSlot(res.time_slot || '');
  };

  const handleRescheduleSave = async () => {
    if (!rescheduleTarget || !newDate || !newSlot) return;
    await dispatch(updateReservation({
      id: rescheduleTarget.id,
      changes: { date: newDate, time_slot: newSlot, status: 'confirmed' },
    }));
    setRescheduleTarget(null);
  };

  const handleCancel = (id) => {
    dispatch(updateReservation({ id, changes: { status: 'cancelled' } }));
  };

  const token = getAuthToken();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-ink dark:text-white">{t.appointments.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.appointments.subtitle}</p>
        </div>
        <Link
          to="/book"
          className="px-5 py-2.5 rounded-2xl bg-tealclinical hover:bg-tealclinical-dark text-white font-bold text-sm"
        >
          {t.appointments.bookFirst}
        </Link>
      </div>

      {!user ? (
        <div className="p-8 rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border text-center space-y-4">
          <p className="text-slate-600 dark:text-slate-300">{t.booking.loginRequired}</p>
          <button
            type="button"
            onClick={() => dispatch(demoLogin())}
            className="px-6 py-3 rounded-2xl bg-tealclinical text-white font-bold text-sm"
          >
            {t.hero.tryDemo}
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 border-b border-mist dark:border-nightshift-border pb-3">
            {[
              { key: 'upcoming', label: t.appointments.upcoming },
              { key: 'past', label: t.appointments.past },
              { key: 'cancelled', label: t.appointments.cancelled },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
                  tab === item.key
                    ? 'bg-tealclinical text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-tealclinical-mint/50 dark:hover:bg-nightshift-border'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((n) => (
                <div key={n} className="h-32 rounded-2xl bg-white dark:bg-nightshift-surface animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border space-y-4">
              <p className="text-slate-500 dark:text-slate-400">{t.appointments.empty}</p>
              <Link
                to="/book"
                className="inline-block px-5 py-2.5 rounded-xl bg-tealclinical text-white font-bold text-sm"
              >
                {t.appointments.bookFirst}
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((res) => {
                const doc = localizeDoctor(res.doctor || { name: res.doctor_name }, locale);
                return (
                  <article
                    key={res.id}
                    className="rounded-2xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={getDoctorPortrait(res.doctor)}
                        alt={doc.displayName}
                        onError={(e) => {
                          e.currentTarget.src = '/images/doctors/default-doctor.jpg';
                        }}
                        className="w-16 h-16 aspect-square rounded-2xl object-cover object-[50%_18%] shrink-0"
                      />
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-extrabold text-base text-ink dark:text-white">{doc.displayName}</h2>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-tealclinical-mint dark:bg-tealclinical/20 text-tealclinical-dark dark:text-tealclinical-luminous">
                            {res.visit_type === 'telehealth' ? t.booking.telehealth : t.booking.inPerson}
                          </span>
                        </div>
                        <p className="text-xs font-mono text-slate-600 dark:text-slate-300">
                          {res.date} &bull; {res.time_slot} &bull; {doc.displayCity || res.city}
                        </p>
                        {res.notes && (
                          <p className="text-xs text-slate-500 dark:text-slate-400">{res.notes}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {res.status === 'confirmed' && (
                        <>
                          <a
                            href={`${API_BASE_URL}/api/v1/reservations/${res.id}/calendar.ics?token=${encodeURIComponent(token || '')}`}
                            className="px-3.5 py-2 rounded-xl border border-tealclinical/40 text-tealclinical-dark dark:text-tealclinical-luminous text-xs font-bold hover:bg-tealclinical-mint/40"
                          >
                            {t.appointments.addToCalendar}
                          </a>
                          <button
                            type="button"
                            onClick={() => openReschedule(res)}
                            className="px-3.5 py-2 rounded-xl border border-mist dark:border-nightshift-border text-xs font-bold hover:border-tealclinical"
                          >
                            {t.appointments.reschedule}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCancel(res.id)}
                            className="px-3.5 py-2 rounded-xl border border-coralvital/40 text-coralvital text-xs font-bold hover:bg-coralvital/10"
                          >
                            {t.appointments.cancel}
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Reschedule Modal */}
      {rescheduleTarget && (
        <div className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-extrabold">{t.appointments.reschedule}</h3>
            <input
              type="date"
              min={todayStr}
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm font-mono"
            />
            <div className="grid grid-cols-3 gap-2">
              {(availability?.slots || []).map((slot) => (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!slot.available}
                  onClick={() => setNewSlot(slot.time)}
                  className={`py-2 rounded-xl text-xs font-mono font-bold border ${
                    !slot.available
                      ? 'opacity-40 cursor-not-allowed line-through'
                      : newSlot === slot.time
                        ? 'bg-tealclinical text-white border-tealclinical'
                        : 'border-mist dark:border-nightshift-border'
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRescheduleTarget(null)}
                className="px-4 py-2 rounded-xl border border-mist dark:border-nightshift-border text-xs font-bold"
              >
                {t.appointments.close}
              </button>
              <button
                type="button"
                onClick={handleRescheduleSave}
                className="px-4 py-2 rounded-xl bg-tealclinical text-white text-xs font-bold"
              >
                {t.appointments.saveChanges}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
