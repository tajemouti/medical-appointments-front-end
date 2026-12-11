import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { onSlowRequestChange } from './api/client';
import { setWakeUpVisible } from './features/ui/uiSlice';
import Navbar from './components/Navbar';
import WakeUpBanner from './components/WakeUpBanner';
import Footer from './components/Footer';
import Home from './components/Home';
import DoctorDetails from './components/DoctorDetails';
import BookAppointment from './components/BookAppointment';
import MyAppointments from './components/MyAppointments';
import ManageDoctors from './components/ManageDoctors';
import HealthReference from './components/HealthReference';
import AiNavigator from './components/AiNavigator';
import AuthPage from './components/AuthPage';

const App = () => {
  const dispatch = useDispatch();
  const { locale, theme } = useSelector((state) => state.ui);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => onSlowRequestChange((isSlow) => {
    dispatch(setWakeUpVisible(isSlow));
  }), [dispatch]);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-porcelain dark:bg-nightshift-canvas text-ink dark:text-slate-100">
        <Navbar />
        <WakeUpBanner />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/doctors/:id" element={<DoctorDetails />} />
            <Route path="/book" element={<BookAppointment />} />
            <Route path="/book-appointment" element={<BookAppointment />} />
            <Route path="/appointments" element={<MyAppointments />} />
            <Route path="/my-appointments" element={<MyAppointments />} />
            <Route path="/health-reference" element={<HealthReference />} />
            <Route path="/ai-navigator" element={<AiNavigator />} />
            <Route path="/manage-doctors" element={<ManageDoctors />} />
            <Route path="/add-doctor" element={<ManageDoctors />} />
            <Route path="/delete-doctor" element={<ManageDoctors />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/signup" element={<AuthPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
