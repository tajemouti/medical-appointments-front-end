import { configureStore } from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import userReducer from '../features/user/userSlice';
import doctorsReducer from '../features/doctors/doctorsSlice';
import appointmentsReducer from '../features/appointments/appointmentsSlice';

const store = configureStore({
  reducer: {
    ui: uiReducer,
    user: userReducer,
    doctors: doctorsReducer,
    appointments: appointmentsReducer,
  },
});

export default store;
