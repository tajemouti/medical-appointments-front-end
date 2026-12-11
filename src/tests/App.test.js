import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import uiReducer, { setLocale, toggleTheme } from '../features/ui/uiSlice';
import userReducer from '../features/user/userSlice';
import doctorsReducer from '../features/doctors/doctorsSlice';
import appointmentsReducer from '../features/appointments/appointmentsSlice';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Home from '../components/Home';
import HealthReference from '../components/HealthReference';
import { getDoctorPortrait, localizeDoctor, localizeUser } from '../i18n/translations';

const createTestStore = (preloadedState = {}) => configureStore({
  reducer: {
    ui: uiReducer,
    user: userReducer,
    doctors: doctorsReducer,
    appointments: appointmentsReducer,
  },
  preloadedState,
});

describe('Health Clinic Frontend', () => {
  beforeEach(() => {
    global.fetch = jest.fn(() => Promise.resolve({
      ok: true,
      headers: { get: () => 'application/json' },
      json: () => Promise.resolve([]),
    }));
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('renders Navbar with concise single-line links and Footer with Swagger & GitHub icon', () => {
    const store = createTestStore();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Navbar />
          <Footer />
        </MemoryRouter>
      </Provider>,
    );

    expect(screen.getAllByText(/Clinic/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Doctors').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Reference').length).toBeGreaterThan(0);
    expect(screen.getByText(/API Docs \(Swagger\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText('GitHub')).toBeInTheDocument();
  });

  test('switches locale to Arabic (RTL) and displays Arabic footer credit', () => {
    const store = createTestStore();
    store.dispatch(setLocale('ar'));

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Footer />
        </MemoryRouter>
      </Provider>,
    );

    expect(screen.getByText(/أجرس التجمعتي/i)).toBeInTheDocument();
  });

  test('toggles dark mode theme cleanly in Redux UI slice', () => {
    const store = createTestStore();
    expect(store.getState().ui.theme).toBe('light');
    store.dispatch(toggleTheme());
    expect(store.getState().ui.theme).toBe('dark');
  });

  test('renders seeded doctor cards on Home and resolves localized fields + portraits', () => {
    const mockDoctor = {
      id: 1,
      name: 'Dr. Nadia Benali',
      specialization: 'Cardiology',
      city: 'Casablanca',
      fee: 95,
      rating: 4.9,
      experience_years: 14,
      image_key: 'doctor-cardiology.jpg',
      translations: {
        fr: { name: 'Dre Nadia Benali', specialization: 'Cardiologie', city: 'Casablanca' },
        ar: { name: 'د. نادية بنعلي', specialization: 'طب القلب', city: 'الدار البيضاء' },
      },
    };

    expect(getDoctorPortrait(mockDoctor)).toBe('/images/doctors/doctor-cardiology.jpg');
    expect(localizeDoctor(mockDoctor, 'ar').displayName).toBe('د. نادية بنعلي');

    const store = createTestStore({
      doctors: {
        items: [mockDoctor],
        selectedDoctor: null,
        availability: null,
        stats: {
          doctors_count: 8, specialties_count: 8, average_rating: 4.9, appointments_count: 4, specialties: ['Cardiology'], cities: ['Casablanca'],
        },
        loading: false,
        availabilityLoading: false,
        error: null,
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </Provider>,
    );

    expect(screen.getByText('Dr. Nadia Benali')).toBeInTheDocument();
    expect(screen.getByText(/Try Live Demo Patient/i)).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Search doctor/i);
    fireEvent.change(searchInput, { target: { value: 'Cardiology' } });
    expect(searchInput.value).toBe('Cardiology');
  });

  test('renders localized Arabic Health Reference chips and user display name', () => {
    const store = createTestStore();
    store.dispatch(setLocale('ar'));

    expect(localizeUser({ username: 'demo_patient', name: 'Samira El Amrani' }, 'ar')).toBe('سميرة العمراني');

    render(
      <Provider store={store}>
        <MemoryRouter>
          <HealthReference />
        </MemoryRouter>
      </Provider>,
    );

    expect(screen.getByText('إيبوبروفين')).toBeInTheDocument();
    expect(screen.getByText('باراسيتامول')).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('locale=ar'),
      expect.any(Object),
    );
  });
});
