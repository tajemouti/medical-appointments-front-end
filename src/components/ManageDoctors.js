import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createDoctor, fetchDoctors, toggleRemoveDoctor } from '../features/doctors/doctorsSlice';
import { demoLogin } from '../features/user/userSlice';
import { TRANSLATIONS, getDoctorPortrait, localizeDoctor } from '../i18n/translations';

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_RAW_BYTES = 5 * 1024 * 1024;
const DEFAULT_PORTRAIT = '/images/doctors/default-doctor.jpg';

const compressImageToDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 480;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const width = Math.round(img.width * scale);
      const height = Math.round(img.height * scale);

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = () => reject(new Error('Image decode failed'));
    img.src = reader.result;
  };
  reader.onerror = () => reject(new Error('File read failed'));
  reader.readAsDataURL(file);
});

const ManageDoctors = () => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const { locale } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.user);
  const { items: doctors } = useSelector((state) => state.doctors);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const [photoMode, setPhotoMode] = useState('upload');
  const [photoError, setPhotoError] = useState('');
  const [form, setForm] = useState({
    name: '',
    specialization: '',
    city: '',
    fee: '90',
    clinic_address: '',
    bio: '',
    photo: '',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    dispatch(fetchDoctors({ include_removed: true }));
  }, [dispatch]);

  const handleFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    setPhotoError('');
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setPhotoError(t.manage.invalidFileType);
      return;
    }
    if (file.size > MAX_RAW_BYTES) {
      setPhotoError(t.manage.fileTooLarge);
      return;
    }

    try {
      const dataUrl = await compressImageToDataUrl(file);
      setForm((prev) => ({ ...prev, photo: dataUrl }));
    } catch (err) {
      setPhotoError(t.manage.invalidFileType);
    }
  };

  const resetPhoto = () => {
    setForm((prev) => ({ ...prev, photo: '' }));
    setPhotoError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!user) {
      setMessage(t.booking.loginRequired);
      return;
    }
    const result = await dispatch(createDoctor({
      name: form.name.trim(),
      specialization: form.specialization.trim(),
      city: form.city.trim(),
      fee: Number(form.fee) || 85,
      clinic_address: form.clinic_address.trim(),
      bio: form.bio.trim(),
      photo: form.photo.trim() || DEFAULT_PORTRAIT,
    }));
    if (createDoctor.fulfilled.match(result)) {
      setForm({
        name: '',
        specialization: '',
        city: '',
        fee: '90',
        clinic_address: '',
        bio: '',
        photo: '',
      });
      if (fileInputRef.current) fileInputRef.current.value = '';
      setMessage(t.manage.addedSuccess);
    } else {
      setMessage(result.payload || t.manage.addError);
    }
  };

  const previewSrc = form.photo.trim() || DEFAULT_PORTRAIT;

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

          {/* Doctor Photo Upload / URL Input */}
          <div className="p-4 rounded-2xl bg-porcelain dark:bg-nightshift-canvas border border-mist dark:border-nightshift-border space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.manage.photoTitle}</span>
              {form.photo && (
                <button
                  type="button"
                  onClick={resetPhoto}
                  className="text-xs font-bold text-coralvital hover:underline"
                >
                  {t.manage.removePhoto}
                </button>
              )}
            </div>

            <div className="flex items-center gap-4">
              <img
                src={previewSrc}
                alt={form.name || t.manage.photoTitle}
                onError={(e) => {
                  e.currentTarget.src = DEFAULT_PORTRAIT;
                }}
                className="w-16 h-16 aspect-square rounded-2xl object-cover object-[50%_18%] border border-mist dark:border-nightshift-border shrink-0"
              />
              <div className="flex-1 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setPhotoMode('upload');
                    setPhotoError('');
                  }}
                  className={`flex-1 py-1.5 px-2.5 rounded-xl text-xs font-bold border transition-colors ${
                    photoMode === 'upload'
                      ? 'bg-tealclinical text-white border-tealclinical'
                      : 'bg-white dark:bg-nightshift-surface border-mist dark:border-nightshift-border'
                  }`}
                >
                  {t.manage.uploadTab}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoMode('url');
                    setPhotoError('');
                  }}
                  className={`flex-1 py-1.5 px-2.5 rounded-xl text-xs font-bold border transition-colors ${
                    photoMode === 'url'
                      ? 'bg-tealclinical text-white border-tealclinical'
                      : 'bg-white dark:bg-nightshift-surface border-mist dark:border-nightshift-border'
                  }`}
                >
                  {t.manage.urlTab}
                </button>
              </div>
            </div>

            {photoMode === 'upload' ? (
              <div className="space-y-1.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="block w-full text-xs text-slate-600 dark:text-slate-300 file:me-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-tealclinical-mint file:text-tealclinical-dark hover:file:bg-tealclinical hover:file:text-white file:cursor-pointer"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.manage.uploadHint}</p>
              </div>
            ) : (
              <input
                type="url"
                dir="ltr"
                placeholder={t.manage.urlPlaceholder}
                value={form.photo.startsWith('data:') ? '' : form.photo}
                onChange={(e) => setForm({ ...form, photo: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-mist dark:border-nightshift-border bg-white dark:bg-nightshift-surface text-xs font-mono"
              />
            )}

            {photoError && <p className="text-xs font-semibold text-coralvital">{photoError}</p>}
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
                        e.currentTarget.src = DEFAULT_PORTRAIT;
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
