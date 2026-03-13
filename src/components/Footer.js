import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, Send } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="logo">
              <div className="logo-icon"><Zap size={16} /></div>
              <span className="logo-text">CODINEB</span>
            </Link>
            <p>Expert en infrastructure électrique et numérique pour professionnels et agences.</p>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4>Navigation</h4>
            <Link to="/">Accueil</Link>
            <Link to="/produits">Produits</Link>
            <Link to="/realisations">Réalisations</Link>
            <Link to="/a-propos">À Propos</Link>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <a href="mailto:codinebsarl@gmail.com"><Mail size={13} /> codinebsarl@gmail.com</a>
            <a href="tel:+221339521212"><Phone size={13} /> +221 33 952 12 12</a>
            <span><MapPin size={13} /> Thiès Nord, Sénégal</span>
          </div>

          {/* Newsletter */}
          <div className="footer-col">
            <h4>Newsletter</h4>
            <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 12 }}>Recevez nos offres et actualités</p>
            <div className="newsletter-input">
              <input type="email" placeholder="Votre email" className="input" style={{ fontSize: 13 }} />
              <button className="btn btn-primary" style={{ padding: '10px 12px' }}><Send size={14} /></button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 CODINEB SARL. Tous droits réservés.</p>
          <p>Thiès, Sénégal</p>
        </div>
      </div>
    </footer>
  );
}