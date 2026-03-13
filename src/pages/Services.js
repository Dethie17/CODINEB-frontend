import React, { useState, useEffect } from 'react';
import { Shield, Wrench, Network, Tool, Camera, Zap, ChevronRight, ArrowRight } from 'lucide-react';
import { services as servicesAPI } from '../services/api';
import QuoteModal from '../components/QuoteModal';
import './Services.css';

const ICON_MAP = { shield: Shield, wrench: Wrench, network: Network, tools: Wrench, camera: Camera, 'drafting-compass': Zap };

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    servicesAPI.list()
      .then(res => setServices(res.data))
      .catch(() => {
        setServices([]);
        setError('Impossible de charger les services. Vérifiez que le backend est démarré.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="services-page page-wrapper">
      {/* Hero */}
      <div className="services-hero">
        <div className="container">
          <span className="section-label" style={{ display: 'inline-block', marginBottom: 12 }}>EXPERTISE & SÉCURITÉ</span>
          <h1>Nos Solutions<br />d'Infrastructure</h1>
          <p>Des services sur-mesure pour protéger vos infrastructures, vos biens et vos collaborateurs avec les technologies les plus avancées.</p>
        </div>
      </div>

      <div className="container">
        <div className="services-count">
          <h2>Nos Services Expertises</h2>
          <span className="badge badge-blue">{services.length} SERVICES</span>
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: 100 }} />)}
          </div>
        ) : error ? (
          <div className="empty-state">
            <Zap size={48} />
            <h3>Erreur</h3>
            <p>{error}</p>
          </div>
        ) : (
          <div className="services-list">
            {services.map((s, i) => {
              const Icon = ICON_MAP[s.icon] || Zap;
              const features = (() => { try { return JSON.parse(s.features); } catch { return []; } })();
              const isOpen = expanded === s.id;
              return (
                <div key={s.id} className={`service-item ${isOpen ? 'open' : ''}`}>
                  <div className="service-item-header" onClick={() => setExpanded(isOpen ? null : s.id)}>
                    <div className="service-item-icon">
                      <Icon size={20} />
                    </div>
                    <div className="service-item-body">
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                    </div>
                    <ChevronRight size={18} className={`service-chevron ${isOpen ? 'rotated' : ''}`} />
                  </div>
                  {isOpen && features.length > 0 && (
                    <div className="service-features">
                      {features.map((f, fi) => (
                        <div key={fi} className="service-feature">
                          <div className="feature-dot" />
                          {f}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* CTA */}
        <div className="services-cta">
          <h2>Besoin d'un devis gratuit ?</h2>
          <p>Nos experts vous répondent sous 48 heures pour tous vos projets.</p>
          <button className="btn btn-outline" onClick={() => setQuoteOpen(true)}>
            Contacter un conseiller <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {quoteOpen && <QuoteModal onClose={() => setQuoteOpen(false)} defaultSubject="Demande de service" />}
    </div>
  );
}
