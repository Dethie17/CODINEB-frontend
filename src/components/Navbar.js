import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/codineb-logo.svg';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/produits', label: 'Produits' },
  { to: '/services', label: 'Services' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/marques', label: 'Marques' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-icon">
              <img src={logo} alt="CODINEB" style={{ width: 22, height: 22 }} />
            </div>
            <div className="navbar-logo-text">
              <span className="navbar-logo-brand">CODINEB</span>
              <span className="navbar-logo-sub">Infrastructure & Digital</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="navbar-links">
            {NAV_LINKS.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="navbar-right">
            {user ? (
              <div className="navbar-user">
                <div className="navbar-avatar">{user.full_name?.[0]?.toUpperCase() || 'U'}</div>
                <span className="navbar-username">{user.full_name?.split(' ')[0]}</span>
                <button className="btn btn-ghost btn-sm" onClick={logout}>Déconnexion</button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">Connexion</Link>
                <Link to="/contact" className="btn btn-primary btn-sm">Devis gratuit</Link>
              </>
            )}
            <button className="navbar-burger" onClick={() => setOpen(!open)}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="navbar-mobile">
          <div className="navbar-mobile-links">
            {NAV_LINKS.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`navbar-mobile-link ${location.pathname === link.to ? 'active' : ''}`}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="navbar-mobile-actions">
            {user ? (
              <button className="btn btn-ghost" onClick={logout} style={{ width: '100%' }}>Déconnexion</button>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>Connexion</Link>
                <Link to="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Demander un devis</Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

