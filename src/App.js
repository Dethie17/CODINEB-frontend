import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Brands from './pages/Brands';
import Contact from './pages/Contact';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import MyQuotes from './pages/MyQuotes';
import IntroSplash from './components/IntroSplash';
import ScrollToTop from './components/ScrollToTop';
import ApiHealthPing from './components/ApiHealthPing';
import './index.css';

function AppLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <BottomNav />
    </>
  );
}

function AuthLayout({ children }) {
  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <IntroSplash />
        <ScrollToTop />
        <ApiHealthPing />
        <Routes>
          <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
          <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />
          <Route path="/" element={<AppLayout><Home /></AppLayout>} />
          <Route path="/produits" element={<AppLayout><Products /></AppLayout>} />
          <Route path="/services" element={<AppLayout><Services /></AppLayout>} />
          <Route path="/realisations" element={<AppLayout><Projects /></AppLayout>} />
          <Route path="/marques" element={<AppLayout><Brands /></AppLayout>} />
          <Route path="/contact" element={<AppLayout><Contact /></AppLayout>} />
          <Route path="/a-propos" element={<AppLayout><About /></AppLayout>} />
          <Route path="/mes-devis" element={<AppLayout><MyQuotes /></AppLayout>} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
