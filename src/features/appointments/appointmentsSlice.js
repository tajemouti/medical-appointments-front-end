import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../api/client';

export const fetchReservations = createAsyncThunk(
  'appointments/fetchAll',
  async (status = '', { rejectWithValue }) => {
    try {
      const suffix = status ? `?status=${encodeURIComponent(status)}` : '';
      return await apiRequest(`/api/v1/reservations${suffix}`);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const createReservation = createAsyncThunk(
  'appointments/create',
  async (payload, { rejectWithValue }) => {
    try {
      return await apiRequest('/api/v1/reservations', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const updateReservation = createAsyncThunk(
  'appointments/update',
  async ({ id, changes }, { rejectWithValue }) => {
    try {
      return await apiRequest(`/api/v1/reservations/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(changes),
      });
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const deleteReservation = createAsyncThunk(
  'appointments/delete',
  async (id, { rejectWithValue }) => {
    try {
      await apiRequest(`/api/v1/reservations/${id}`, { method: 'DELETE' });
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReservations.fulfilled, (state, action) => {
        state.loading = false;
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchReservations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createReservation.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
      })
      .addCase(updateReservation.fulfilled, (state, action) => {
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
      })
      .addCase(deleteReservation.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default appointmentsSlice.reducer;
