import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

// Lazy-loaded pages
const Home          = lazy(() => import('./pages/Home.jsx'));
const History       = lazy(() => import('./pages/History.jsx'));
const Districts     = lazy(() => import('./pages/Districts.jsx'));
const DistrictDetail= lazy(() => import('./pages/DistrictDetail.jsx'));
const KannadaLang   = lazy(() => import('./pages/KannadaLanguage.jsx'));
const Poets         = lazy(() => import('./pages/Poets.jsx'));
const PoetDetail    = lazy(() => import('./pages/PoetDetail.jsx'));
const Heritage      = lazy(() => import('./pages/Heritage.jsx'));
const FamousPlaces  = lazy(() => import('./pages/FamousPlaces.jsx'));
const Personalities = lazy(() => import('./pages/Personalities.jsx'));
const Culture       = lazy(() => import('./pages/Culture.jsx'));
const Literature    = lazy(() => import('./pages/Literature.jsx'));
const Gallery       = lazy(() => import('./pages/Gallery.jsx'));
const NotFound      = lazy(() => import('./pages/NotFound.jsx'));

function PageLoader() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '60vh', color: '#C62828', fontSize: 18, fontFamily: 'Inter,sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>🌸</div>
        <div>ಲೋಡ್ ಆಗುತ್ತಿದೆ...</div>
        <div style={{ fontSize: 13, marginTop: 4, color: '#777' }}>Loading...</div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"                       element={<Home />} />
            <Route path="/history"                element={<History />} />
            <Route path="/districts"              element={<Districts />} />
            <Route path="/districts/:slug"        element={<DistrictDetail />} />
            <Route path="/kannada-language"       element={<KannadaLang />} />
            <Route path="/poets"                  element={<Poets />} />
            <Route path="/poets/:slug"            element={<PoetDetail />} />
            <Route path="/heritage"               element={<Heritage />} />
            <Route path="/famous-places"          element={<FamousPlaces />} />
            <Route path="/personalities"          element={<Personalities />} />
            <Route path="/culture"                element={<Culture />} />
            <Route path="/literature"             element={<Literature />} />
            <Route path="/gallery"                element={<Gallery />} />
            <Route path="*"                       element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
