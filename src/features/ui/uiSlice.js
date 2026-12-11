import { createSlice } from '@reduxjs/toolkit';

const savedLocale = (() => {
  try {
    const val = localStorage.getItem('hc_locale');
    return ['en', 'fr', 'ar'].includes(val) ? val : 'en';
  } catch (e) {
    return 'en';
  }
})();

const savedTheme = (() => {
  try {
    const val = localStorage.getItem('hc_theme');
    return val === 'dark' ? 'dark' : 'light';
  } catch (e) {
    return 'light';
  }
})();

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    locale: savedLocale,
    theme: savedTheme,
    wakeUpVisible: false,
    wakeUpDismissed: false,
  },
  reducers: {
    setLocale(state, action) {
      state.locale = action.payload;
      try {
        localStorage.setItem('hc_locale', action.payload);
      } catch (e) {
        // ignore storage errors
      }
    },
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('hc_theme', state.theme);
      } catch (e) {
        // ignore storage errors
      }
    },
    setWakeUpVisible(state, action) {
      state.wakeUpVisible = action.payload;
      if (!action.payload) {
        state.wakeUpDismissed = false;
      }
    },
    dismissWakeUp(state) {
      state.wakeUpDismissed = true;
    },
  },
});

export const {
  setLocale, toggleTheme, setWakeUpVisible, dismissWakeUp,
} = uiSlice.actions;
export default uiSlice.reducer;
