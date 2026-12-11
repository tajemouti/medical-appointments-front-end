import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../api/client';

export const fetchDoctors = createAsyncThunk('doctors/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.set(key, String(value));
      }
    });
    const suffix = query.toString() ? `?${query.toString()}` : '';
    return await apiRequest(`/api/v1/doctors${suffix}`);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const fetchDoctorById = createAsyncThunk('doctors/fetchById', async (id, { rejectWithValue }) => {
  try {
    return await apiRequest(`/api/v1/doctors/${id}`);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const fetchDoctorAvailability = createAsyncThunk(
  'doctors/fetchAvailability',
  async ({ doctorId, date }, { rejectWithValue }) => {
    try {
      return await apiRequest(`/api/v1/doctors/${doctorId}/availability?date=${encodeURIComponent(date)}`);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const fetchStats = createAsyncThunk('doctors/fetchStats', async (_, { rejectWithValue }) => {
  try {
    return await apiRequest('/api/v1/stats');
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const createDoctor = createAsyncThunk('doctors/create', async (payload, { rejectWithValue }) => {
  try {
    return await apiRequest('/api/v1/doctors', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const toggleRemoveDoctor = createAsyncThunk(
  'doctors/toggleRemove',
  async ({ id, removed }, { rejectWithValue }) => {
    try {
      return await apiRequest(`/api/v1/doctors/${id}/remove`, {
        method: 'PATCH',
        body: JSON.stringify({ removed }),
      });
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const submitReview = createAsyncThunk(
  'doctors/submitReview',
  async ({ doctorId, rating, comment }, { rejectWithValue }) => {
    try {
      return await apiRequest(`/api/v1/doctors/${doctorId}/reviews`, {
        method: 'POST',
        body: JSON.stringify({ rating, comment }),
      });
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const doctorsSlice = createSlice({
  name: 'doctors',
  initialState: {
    items: [],
    selectedDoctor: null,
    availability: null,
    stats: null,
    loading: false,
    availabilityLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.loading = false;
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchDoctorById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctorById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedDoctor = action.payload;
      })
      .addCase(fetchDoctorById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchDoctorAvailability.pending, (state) => {
        state.availabilityLoading = true;
      })
      .addCase(fetchDoctorAvailability.fulfilled, (state, action) => {
        state.availabilityLoading = false;
        state.availability = action.payload;
      })
      .addCase(fetchDoctorAvailability.rejected, (state) => {
        state.availabilityLoading = false;
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      .addCase(createDoctor.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
      })
      .addCase(toggleRemoveDoctor.fulfilled, (state, action) => {
        state.items = state.items.map((doc) => (doc.id === action.payload.id ? action.payload : doc));
      })
      .addCase(submitReview.fulfilled, (state, action) => {
        if (state.selectedDoctor) {
          state.selectedDoctor.rating = action.payload.doctor_rating;
          state.selectedDoctor.reviews_count = action.payload.reviews_count;
          state.selectedDoctor.reviews = [
            action.payload.review,
            ...(state.selectedDoctor.reviews || []),
          ];
        }
      });
  },
});

export default doctorsSlice.reducer;
