import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctorAvailability, fetchDoctors } from '../features/doctors/doctorsSlice';
import { createReservation } from '../features/appointments/appointmentsSlice';
import { demoLogin } from '../features/user/userSlice';
import { TRANSLATIONS, localizeDoctor } from '../i18n/translations';

const tomorrowIso = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

const BookAppointment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { locale } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.user);
  const { items: doctors, availability, availabilityLoading } = useSelector((state) => state.doctors);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const [doctorId, setDoctorId] = useState(searchParams.get('doctorId') || '');
  const [visitType, setVisitType] = useState('in_person');
  const [date, setDate] = useState(tomorrowIso());
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (doctors.length === 0) {
      dispatch(fetchDoctors());
    }
  }, [dispatch, doctors.length]);

  useEffect(() => {
    if (!doctorId && doctors.length > 0) {
      setDoctorId(String(doctors[0].id));
    }
  }, [doctorId, doctors]);

  useEffect(() => {
    if (doctorId && date) {
      setTimeSlot('');
      dispatch(fetchDoctorAvailability({ doctorId, date }));
    }
  }, [dispatch, doctorId, date]);

  const selectedDoc = doctors.find((d) => String(d.id) === String(doctorId));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!user) {
      setError(t.booking.loginRequired);
      return;
    }
    if (!doctorId || !date || !timeSlot) {
      setError('Please select a specialist, date, and available time slot.');
      return;
    }

    setSubmitting(true);
    const result = await dispatch(createReservation({
      doctor_id: Number(doctorId),
      date,
      time_slot: timeSlot,
      visit_type: visitType,
      city: selectedDoc?.city || 'Casablanca',
      notes: notes.trim(),
    }));
    setSubmitting(false);

    if (createReservation.fulfilled.match(result)) {
      setSuccess(t.booking.success);
      setTimeout(() => navigate('/appointments'), 1100);
    } else {
      setError(result.payload || 'Could not confirm reservation.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white">{t.booking.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.booking.subtitle}</p>
        </div>

        {!user && (
          <div className="p-4 rounded-2xl bg-tealclinical-mint/60 dark:bg-tealclinical/15 border border-tealclinical/30 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="font-medium">{t.booking.loginRequired}</span>
            <button
              type="button"
              onClick={() => dispatch(demoLogin())}
              className="px-4 py-2 rounded-xl bg-tealclinical text-white text-xs font-bold"
            >
              {t.nav.demo}
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5" htmlFor="booking-doctor">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.booking.selectDoctor}</span>
              <select
                id="booking-doctor"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm font-medium"
              >
                {doctors.map((raw) => {
                  const d = localizeDoctor(raw, locale);
                  return (
                    <option key={d.id} value={d.id}>
                      {d.displayName} — {d.displaySpecialty} (${Number(d.fee || 80).toFixed(0)})
                    </option>
                  );
                })}
              </select>
            </label>

            <label className="block space-y-1.5" htmlFor="booking-date">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.booking.date}</span>
              <input
                id="booking-date"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm font-mono"
              />
            </label>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.booking.visitType}</span>
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: 'in_person', label: t.booking.inPerson },
                { key: 'telehealth', label: t.booking.telehealth },
              ].map((mode) => (
                <button
                  key={mode.key}
                  type="button"
                  onClick={() => setVisitType(mode.key)}
                  className={`py-3 px-4 rounded-xl border text-sm font-bold transition-colors ${
                    visitType === mode.key
                      ? 'bg-tealclinical text-white border-tealclinical'
                      : 'bg-porcelain dark:bg-nightshift-canvas border-mist dark:border-nightshift-border hover:border-tealclinical'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.booking.timeSlots}</span>
            {availabilityLoading ? (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <div key={n} className="h-10 rounded-xl bg-porcelain dark:bg-nightshift-canvas animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {(availability?.slots || []).map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setTimeSlot(slot.time)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-mono font-bold border transition-all ${
                      !slot.available
                        ? 'bg-slate-100 dark:bg-slate-800/60 text-slate-400 border-transparent cursor-not-allowed line-through'
                        : timeSlot === slot.time
                          ? 'bg-tealclinical text-white border-tealclinical shadow-sm'
                          : 'bg-porcelain dark:bg-nightshift-canvas border-mist dark:border-nightshift-border hover:border-tealclinical'
                    }`}
                  >
                    {slot.time} {!slot.available ? `(${t.booking.booked})` : ''}
                  </button>
                ))}
              </div>
            )}
          </div>

          <label className="block space-y-1.5" htmlFor="booking-notes">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.booking.notes}</span>
            <textarea
              id="booking-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.booking.notesPlaceholder}
              className="w-full px-4 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
            />
          </label>

          {error && <p className="text-sm font-semibold text-coralvital">{error}</p>}
          {success && <p className="text-sm font-semibold text-tealclinical-dark dark:text-tealclinical-luminous">{success}</p>}

          <button
            type="submit"
            disabled={submitting || !timeSlot}
            className="w-full py-3.5 rounded-2xl bg-tealclinical hover:bg-tealclinical-dark disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-colors"
          >
            {t.booking.confirm}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;
