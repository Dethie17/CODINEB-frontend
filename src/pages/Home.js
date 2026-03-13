import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Award, Users, ChevronRight, Star, TrendingUp, Cpu, Wifi } from 'lucide-react';
import { products as productsAPI, projects as projectsAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const STATS = [
  { value: '500+', label: 'Projets livrés', icon: TrendingUp },
  { value: '12+', label: "Années d'expérience", icon: Award },
  { value: '200+', label: 'Clients satisfaits', icon: Users },
  { value: '24/7', label: 'Support technique', icon: Zap },
];

const SERVICES = [
  {
    icon: Zap,
    title: 'Installations Électriques',
    desc: 'Infrastructures HTA/BTA, tableaux électriques industriels et résidentiels aux normes internationales.',
    color: '#f59e0b',
    img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80',
  },
  {
    icon: Wifi,
    title: 'Réseaux & Télécoms',
    desc: 'Câblage structuré, fibre optique, VoIP et infrastructure réseau pour entreprises.',
    color: '#3b82f6',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80',
  },
  {
    icon: Shield,
    title: 'Sécurité & Surveillance',
    desc: 'Vidéosurveillance CCTV, contrôle d\'accès biométrique et systèmes d\'alarme intelligents.',
    color: '#10b981',
    img: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&q=80',
  },
  {
    icon: Cpu,
    title: 'Automatisation',
    desc: 'Domotique, GTB, automatismes industriels et solutions IoT sur mesure.',
    color: '#8b5cf6',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
  },
];

const REALIZATIONS = [
  {
    title: 'Hôtel Radisson Blu Dakar',
    category: 'Hôtellerie',
    img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    desc: 'Installation électrique complète 5 étoiles',
  },
  {
    title: 'Immeuble de bureaux Plateau',
    category: 'Tertiaire',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    desc: 'Câblage structuré & réseau fibre optique',
  },
  {
    title: 'Usine de production SODIDA',
    category: 'Industrie',
    img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80',
    desc: 'Tableau HTA & automatisation complète',
  },
];

const BRANDS = [
  { name: 'Legrand', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Legrand_logo.svg/200px-Legrand_logo.svg.png' },
  { name: 'Schneider Electric', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Schneider_Electric.svg/200px-Schneider_Electric.svg.png' },
  { name: 'ABB', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/ABB_logo.svg/200px-ABB_logo.svg.png' },
  { name: 'Hikvision', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Hikvision_logo.svg/200px-Hikvision_logo.svg.png' },
  { name: 'Nexans', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Nexans_logo.svg/200px-Nexans_logo.svg.png' },
];

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    productsAPI.list({ featured: true })
      .then(res => setFeaturedProducts(res.data.slice(0, 4)))
      .catch(() => setFeaturedProducts([]))
      .finally(() => setLoadingProducts(false));
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1400&q=80" alt="hero" className="hero-bg-img" />
          <div className="hero-overlay" />
          <div className="hero-grid" />
        </div>
        <div className="container hero-content">
          <div className="hero-badge fade-up">
            <span className="hero-badge-dot" />
            Entreprise certifiée · Sénégal
          </div>
          <h1 className="hero-title fade-up-1">
            Infrastructure <br />
            <span className="gradient-text">Électrique & Digitale</span><br />
            de Référence
          </h1>
          <p className="hero-desc fade-up-2">
            CODINEB conçoit, installe et maintient vos infrastructures électriques, réseaux et systèmes de sécurité avec l'expertise des plus grandes marques mondiales.
          </p>
          <div className="hero-actions fade-up-3">
            <Link to="/contact" className="btn btn-primary btn-lg">
              Demander un devis <ArrowRight size={18} />
            </Link>
            <Link to="/realisations" className="btn btn-outline btn-lg">
              Nos réalisations
            </Link>
          </div>
        </div>
        {/* Stats bar */}
        <div className="hero-stats fade-up-4">
          <div className="container">
            <div className="hero-stats-grid">
              {STATS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="hero-stat">
                    <Icon size={18} className="hero-stat-icon" />
                    <div>
                      <div className="hero-stat-value">{s.value}</div>
                      <div className="hero-stat-label">{s.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Ce que nous faisons</div>
            <div className="section-title-row">
              <h2>Nos Domaines<br />d'Expertise</h2>
              <Link to="/services" className="see-all">Tous les services <ChevronRight size={15} /></Link>
            </div>
          </div>
          <div className="services-grid">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <Link to="/services" key={i} className="service-card">
                  <div className="service-card-img">
                    <img src={s.img} alt={s.title} />
                    <div className="service-card-overlay" />
                  </div>
                  <div className="service-card-body">
                    <div className="service-card-icon" style={{ background: s.color + '22', color: s.color }}>
                      <Icon size={20} />
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <span className="service-card-link">Découvrir <ArrowRight size={14} /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* RÉALISATIONS */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Portfolio</div>
            <div className="section-title-row">
              <h2>Nos Dernières<br />Réalisations</h2>
              <Link to="/realisations" className="see-all">Voir tout <ChevronRight size={15} /></Link>
            </div>
          </div>
          <div className="realizations-grid">
            {REALIZATIONS.map((r, i) => (
              <Link to="/realisations" key={i} className={`realization-card ${i === 0 ? 'realization-card--featured' : ''}`}>
                <img src={r.img} alt={r.title} className="realization-card-img" />
                <div className="realization-card-overlay" />
                <div className="realization-card-body">
                  <span className="badge badge-blue">{r.category}</span>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUITS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Catalogue</div>
            <div className="section-title-row">
              <h2>Produits en Vedette</h2>
              <Link to="/produits" className="see-all">Tout voir <ChevronRight size={15} /></Link>
            </div>
          </div>
          {loadingProducts ? (
            <div className="products-grid-2">
              {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: 300 }} />)}
            </div>
          ) : (
            <div className="products-grid-2">
              {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* MARQUES */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: 32 }}>Nos Partenaires</div>
          <div className="brands-strip">
            {BRANDS.map((b, i) => (
              <div key={i} className="brand-logo-item">
                <img src={b.logo} alt={b.name} onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
                <span style={{ display: 'none', color: 'var(--text2)', fontWeight: 700 }}>{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-block">
            <div className="cta-glow" />
            <div className="cta-inner">
              <div className="section-label" style={{ justifyContent: 'center' }}>Parlons de votre projet</div>
              <h2>Prêt à transformer<br />votre infrastructure ?</h2>
              <p>Notre équipe d'experts vous accompagne de la conception à la mise en service. Devis gratuit sous 24h.</p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 8 }}>
                <Link to="/contact" className="btn btn-primary btn-lg">Obtenir un devis gratuit <ArrowRight size={18} /></Link>
                <a href="tel:+221338676767" className="btn btn-outline btn-lg">Appeler maintenant</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp */}
      <a href="https://wa.me/221771234567" className="whatsapp-btn" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
