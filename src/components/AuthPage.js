import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearAuthError, demoLogin, loginUser, signupUser,
} from '../features/user/userSlice';
import { TRANSLATIONS } from '../i18n/translations';

const AuthPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { locale } = useSelector((state) => state.ui);
  const { user, loading, error } = useSelector((state) => state.user);
  const t = TRANSLATIONS[locale] || TRANSLATIONS.en;

  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup) {
      dispatch(signupUser({
        username, name, email, password, password_confirmation: password,
      }));
    } else {
      dispatch(loginUser({ username, password }));
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="rounded-3xl bg-white dark:bg-nightshift-surface border border-mist dark:border-nightshift-border p-7 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <img src="/favicon.svg" alt="Health Clinic" className="w-12 h-12 mx-auto rounded-2xl shadow-sm" />
          <h1 className="text-2xl font-extrabold text-ink dark:text-white">
            {isSignup ? t.auth.signupTitle : (
              <>
                {t.auth.loginTitle} {locale === 'ar' && <span dir="ltr">Health Clinic</span>}
              </>
            )}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <input
            type="text"
            required
            placeholder={t.auth.username}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
          />

          {isSignup && (
            <>
              <input
                type="text"
                placeholder={t.auth.name}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
              />
              <input
                type="email"
                placeholder={t.auth.email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
              />
            </>
          )}

          <input
            type="password"
            required
            minLength={6}
            placeholder={t.auth.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-mist dark:border-nightshift-border bg-porcelain dark:bg-nightshift-canvas text-sm"
          />

          {error && <p className="text-xs font-semibold text-coralvital">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-tealclinical hover:bg-tealclinical-dark text-white font-bold text-sm"
          >
            {isSignup ? t.auth.signupBtn : t.auth.loginBtn}
          </button>
        </form>

        <div className="pt-3 border-t border-mist dark:border-nightshift-border text-center space-y-3">
          <p className="text-xs text-slate-500">{t.auth.orDemo}</p>
          <button
            type="button"
            disabled={loading}
            onClick={() => dispatch(demoLogin())}
            className="w-full py-3 rounded-2xl border-2 border-tealclinical text-tealclinical-dark dark:text-tealclinical-luminous hover:bg-tealclinical-mint/40 font-bold text-sm"
          >
            {t.hero.tryDemo}
          </button>
          <button
            type="button"
            onClick={() => {
              dispatch(clearAuthError());
              setIsSignup(!isSignup);
            }}
            className="text-xs font-semibold text-tealclinical-dark dark:text-tealclinical-luminous hover:underline"
          >
            {isSignup ? t.auth.switchToLogin : t.auth.switchToSignup}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
