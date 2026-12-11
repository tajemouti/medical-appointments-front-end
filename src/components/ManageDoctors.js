import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createDoctor, fetchDoctors, toggleRemoveDoctor } from '../features/doctors/doctorsSlice';
import { demoLogin } from '../features/user/userSlice';
import {
  DOCTOR_PORTRAITS, TRANSLATIONS, getDoctorPortrait, localizeDoctor,
} from '../i18n/translations';

const ManageDoctors = () => {
  const dispatch = useDispatch();
  const { locale } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.user);
  const { items: doctors } = useSelector((state) => state.doctors);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const [form, setForm] = useState({
    name: '',
    specialization: 'Cardiology',
    city: 'Casablanca',
    fee: '90',
    clinic_address: '',
    bio: '',
    image_key: 'doctor-cardiology.jpg',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    dispatch(fetchDoctors({ include_removed: true }));
  }, [dispatch]);

  const handleAdd = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!user) {
      setMessage(t.booking.loginRequired);
      return;
    }
    const result = await dispatch(createDoctor({
      ...form,
      fee: Number(form.fee) || 85,
      photo: `/images/doctors/${form.image_key}`,
    }));
    if (createDoctor.fulfilled.match(result)) {
      setForm({
        name: '',
        specialization: 'Cardiology',
        city: 'Casablanca',
        fee: '90',
        clinic_address: '',
        bio: '',
        image_key: 'doctor-cardiology.jpg',
      });
      setMessage(t.manage.addedSuccess);
    } else {
      setMessage(result.payload || t.manage.addError);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-ink dark:text-white">{t.manage.title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.manage.subtitle}</p>
      </div>

      {!user && (
        <div className="p-4 rounded-2xl bg-tealclinical-mint/60 dark:bg-tealclinical/15 border border-tealclinical/30 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span>{t.booking.loginRequired}</span>
          <button
            type="button"
            onClick={() => dispatch(demoLogin())}
            className="px-4 py-2 rounded-xl bg-tealclinical text-white text-xs font-bold"
          >
            {t.nav.demo}
          </button>
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Add Doctor Form */}
        <form
          onSubmit={handleAdd}
          className="lg:col-span-5 rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-6 space-y-4 shadow-sm h-fit"
        >
          <h2 className="text-xl font-extrabold">{t.manage.addTitle}</h2>

          <input
            type="text"
            required
            placeholder={t.manage.name}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              required
              placeholder={t.manage.specialty}
              value={form.specialization}
              onChange={(e) => setForm({ ...form, specialization: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
            />
            <input
              type="text"
              required
              placeholder={t.manage.city}
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              min="0"
              required
              placeholder={t.manage.fee}
              value={form.fee}
              onChange={(e) => setForm({ ...form, fee: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm font-mono"
            />
            <input
              type="text"
              required
              placeholder={t.manage.address}
              value={form.clinic_address}
              onChange={(e) => setForm({ ...form, clinic_address: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
            />
          </div>

          <textarea
            rows={3}
            placeholder={t.manage.bio}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
          />

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.manage.portrait}</span>
            <div className="grid grid-cols-5 gap-2">
              {DOCTOR_PORTRAITS.map((portrait) => (
                <button
                  key={portrait.key}
                  type="button"
                  onClick={() => setForm({ ...form, image_key: portrait.key })}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    form.image_key === portrait.key
                      ? 'border-tealclinical ring-2 ring-tealclinical/40'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={`/images/doctors/${portrait.key}`}
                    alt={portrait.labels[locale] || portrait.labels.en}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                </button>
              ))}
            </div>
          </div>

          {message && <p className="text-xs font-semibold text-tealclinical-dark dark:text-tealclinical-luminous">{message}</p>}

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-tealclinical hover:bg-tealclinical-dark text-white font-bold text-sm"
          >
            {t.manage.addButton}
          </button>
        </form>

        {/* Soft-Delete / Restore List */}
        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-6 space-y-4 shadow-sm">
          <h2 className="text-xl font-extrabold">{t.manage.directoryTitle}</h2>
          <div className="space-y-3">
            {doctors.map((raw) => {
              const doc = localizeDoctor(raw, locale);
              return (
                <div
                  key={doc.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-mist dark:border-nightshift-border bg-porcelain/50 dark:bg-nightshift-canvas/60"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={getDoctorPortrait(doc)}
                      alt={doc.displayName}
                      onError={(e) => {
                        e.currentTarget.src = '/images/doctors/default-doctor.jpg';
                      }}
                      className="w-14 h-14 aspect-square rounded-xl object-cover object-[50%_18%] shrink-0"
                    />
                    <div>
                      <div className="font-bold text-sm flex items-center gap-2">
                        {doc.displayName}
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            doc.removed
                              ? 'bg-coralvital/15 text-coralvital'
                              : 'bg-tealclinical-mint text-tealclinical-dark'
                          }`}
                        >
                          {doc.removed ? t.manage.removedBadge : t.manage.activeBadge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {doc.displaySpecialty} &bull; {doc.displayCity}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!user}
                    onClick={() => dispatch(toggleRemoveDoctor({ id: doc.id, removed: !doc.removed }))}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors disabled:opacity-40 ${
                      doc.removed
                        ? 'border-tealclinical text-tealclinical-dark hover:bg-tealclinical-mint/50'
                        : 'border-coralvital/40 text-coralvital hover:bg-coralvital/10'
                    }`}
                  >
                    {doc.removed ? t.manage.restore : t.manage.remove}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageDoctors;
