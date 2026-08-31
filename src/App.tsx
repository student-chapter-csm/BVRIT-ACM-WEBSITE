import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import EventsPage from './pages/EventsPage';
import GalleryPage from './pages/GalleryPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';
import RegistrationPage from './pages/RegistrationPage';
import ScrollToTop from './components/ScrollToTop';
import SmoothScroll from './components/SmoothScroll';

const AppContent: React.FC = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isRegistrationPage = location.pathname.startsWith('/register/');
  const isGalleryPage = location.pathname === '/gallery';

  return (
    <div className="bg-[#f8fafc] text-[#0f172a] dark:bg-[#030712] dark:text-slate-300 transition-colors duration-300 flex flex-col min-h-screen">
      {!isRegistrationPage && <Header />}

      <main className="flex-grow">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:eventId" element={<EventsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/register/:eventId" element={<RegistrationPage />} />
        </Routes>
      </main>

      {!isHomePage && !isRegistrationPage && !isGalleryPage && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <AppContent />
      </SmoothScroll>
    </BrowserRouter>
  );
};

export default App;