import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../api/client';

const loadStoredUser = () => {
  try {
    const raw = localStorage.getItem('hc_user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

const loadStoredToken = () => {
  try {
    return localStorage.getItem('hc_token');
  } catch (e) {
    return null;
  }
};

const persistAuth = (token, user) => {
  try {
    if (token) localStorage.setItem('hc_token', token);
    if (user) localStorage.setItem('hc_user', JSON.stringify(user));
  } catch (e) {
    // ignore storage errors
  }
};

export const loginUser = createAsyncThunk('user/login', async (credentials, { rejectWithValue }) => {
  try {
    const data = await apiRequest('/api/v1/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
      token: null,
    });
    persistAuth(data.token, data.user);
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const signupUser = createAsyncThunk('user/signup', async (payload, { rejectWithValue }) => {
  try {
    const data = await apiRequest('/api/v1/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
      token: null,
    });
    persistAuth(data.token, data.user);
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const demoLogin = createAsyncThunk('user/demoLogin', async (_, { rejectWithValue }) => {
  try {
    const data = await apiRequest('/api/v1/demo_login', {
      method: 'POST',
      token: null,
    });
    persistAuth(data.token, data.user);
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: loadStoredUser(),
    token: loadStoredToken(),
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
      try {
        localStorage.removeItem('hc_token');
        localStorage.removeItem('hc_user');
      } catch (e) {
        // ignore storage errors
      }
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => {
      state.loading = true;
      state.error = null;
    };
    const fulfilled = (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
    };
    const rejected = (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Authentication failed';
    };

    builder
      .addCase(loginUser.pending, pending)
      .addCase(loginUser.fulfilled, fulfilled)
      .addCase(loginUser.rejected, rejected)
      .addCase(signupUser.pending, pending)
      .addCase(signupUser.fulfilled, fulfilled)
      .addCase(signupUser.rejected, rejected)
      .addCase(demoLogin.pending, pending)
      .addCase(demoLogin.fulfilled, fulfilled)
      .addCase(demoLogin.rejected, rejected);
  },
});

export const { logout, clearAuthError } = userSlice.actions;
export default userSlice.reducer;
