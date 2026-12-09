import { Navigate, Route, Routes, useLocation } from 'react-router';
import { useEffect } from 'react';

import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

import { CookieBanner } from './components/consent/cookieBanner';
import { HomePage } from './pages/HomePage';
import { LegalInformationPage } from './pages/LegalInformationPage';

function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/informacoes-legais" element={<LegalInformationPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <CookieBanner />
    </>
  );
}

export default App;
