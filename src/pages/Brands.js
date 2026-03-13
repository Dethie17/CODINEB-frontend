import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { brands as brandsAPI, resolveMediaUrl } from '../services/api';
import QuoteModal from '../components/QuoteModal';
import './Brands.css';

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    brandsAPI.list()
      .then(res => setBrands(res.data))
      .catch(() => setBrands([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="brands-page page-wrapper">
      {/* Hero */}
      <div className="brands-hero">
        <div className="container">
          <span className="section-label" style={{ display: 'inline-block', marginBottom: 12 }}>EXPERTISE & QUALITÉ</span>
          <h1>Partenaires Officiels<br />CODINEB</h1>
          <p>Nous collaborons avec les leaders mondiaux de l'électricité et de la sécurité pour vous garantir des installations performantes et durables.</p>
        </div>
      </div>

      <div className="container">
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton" style={{ height: 100 }} />)}
          </div>
        ) : (
          <div className="brands-list">
            {brands.map(brand => (
              <div key={brand.id} className="brand-item">
                <div className="brand-logo-box">
                  {brand.logo_url ? (
                    <>
                      <img
                        className="brand-logo-img"
                        src={resolveMediaUrl(brand.logo_url)}
                        alt={brand.name}
                        loading="lazy"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          if (e.target.nextSibling) e.target.nextSibling.style.display = 'block';
                        }}
                      />
                      <span className="brand-letter brand-letter-fallback" style={{ display: 'none' }}>{brand.name[0]}</span>
                    </>
                  ) : (
                    <span className="brand-letter">{brand.name[0]}</span>
                  )}
                </div>
                <div className="brand-info">
                  <h3>{brand.name}</h3>
                  <p>{brand.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="brands-cta">
          <h3>Un projet spécifique ?</h3>
          <p>Nos experts vous conseillent sur le choix des meilleurs produits pour votre installation.</p>
          <button className="btn btn-primary" onClick={() => setQuoteOpen(true)}>
            <Mail size={16} /> Contactez-nous
          </button>
        </div>
      </div>

      {quoteOpen && <QuoteModal onClose={() => setQuoteOpen(false)} />}
    </div>
  );
}
