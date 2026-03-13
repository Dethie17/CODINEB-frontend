import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, Tag, ArrowRight, Building2, Zap, Wifi, Shield, Cpu } from 'lucide-react';
import { projects as projectsAPI, resolveMediaUrl } from '../services/api';
import './Projects.css';

function normalizeKey(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function projectMatchesCategory(project, activeCategory) {
  if (!activeCategory || activeCategory === 'all') return true;
  const projectKey = normalizeKey(project?.category).replace(/[^a-z]/g, '');
  const activeKey = normalizeKey(activeCategory).replace(/[^a-z]/g, '');
  if (!projectKey || !activeKey) return false;
  return projectKey.includes(activeKey) || projectKey.startsWith(activeKey);
}
const CATEGORIES = [
  { slug: 'all', label: 'Tous' },
  { slug: 'electricite', label: 'Électricité' },
  { slug: 'reseau', label: 'Réseaux' },
  { slug: 'securite', label: 'Sécurité' },
  { slug: 'industrie', label: 'Industrie' },
];

const FALLBACK_PROJECTS = [
  {
    id: 1,
    title: 'Hôtel Radisson Blu',
    location: 'Dakar, Plateau',
    category: 'Électricité',
    year: '2023',
    description: 'Installation électrique complète 5 étoiles : tableau général BTA, câblage, éclairage LED intelligent et groupe électrogène 500kVA.',
    img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80',
    tags: ['HTA/BTA', 'LED', 'Groupe électrogène'],
    featured: true,
  },
  {
    id: 2,
    title: 'Tour de Bureaux Almadies',
    location: 'Dakar, Almadies',
    category: 'Réseaux',
    year: '2023',
    description: 'Câblage structuré Cat6A, fibre optique 10Gb, salle serveur avec système de climatisation de précision.',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80',
    tags: ['Fibre optique', 'Cat6A', 'Data center'],
    featured: true,
  },
  {
    id: 3,
    title: 'Usine SODIDA',
    location: 'Thiès',
    category: 'Industrie',
    year: '2022',
    description: 'Tableau HTA 30kV, automatisation des lignes de production, variateurs de vitesse et supervision SCADA.',
    img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=900&q=80',
    tags: ['HTA 30kV', 'SCADA', 'Automatisation'],
    featured: false,
  },
  {
    id: 4,
    title: 'Résidence Les Palmiers',
    location: 'Saly Portudal',
    category: 'Sécurité',
    year: '2022',
    description: 'Vidéosurveillance 64 caméras 4K, contrôle d\'accès biométrique, interphonie IP et centrale d\'alarme.',
    img: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=900&q=80',
    tags: ['CCTV 4K', 'Biométrie', 'Alarme'],
    featured: false,
  },
  {
    id: 5,
    title: 'Centre Commercial West Africa Mall',
    location: 'Dakar',
    category: 'Électricité',
    year: '2021',
    description: 'Installation complète multi-niveaux : tableaux divisionnaires, éclairage de secours, bornes de recharge EV.',
    img: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=900&q=80',
    tags: ['Multi-niveau', 'EV Charging', 'Secours'],
    featured: false,
  },
  {
    id: 6,
    title: 'Clinique Madeleine',
    location: 'Dakar, Mermoz',
    category: 'Électricité',
    year: '2021',
    description: 'Alimentation sans coupure pour blocs opératoires, réseau médical isolé IT, détection incendie adressable.',
    img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80',
    tags: ['UPS', 'Réseau médical', 'Détection incendie'],
    featured: false,
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [filtered, setFiltered] = useState(FALLBACK_PROJECTS);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    projectsAPI.list()
      .then(res => {
        if (res.data && res.data.length > 0) {
          setProjects(res.data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (activeCategory === 'all') {
      setFiltered(projects);
      return;
    }

    const apiFiltered = projects.filter(p => projectMatchesCategory(p, activeCategory));
    if (apiFiltered.length > 0) {
      setFiltered(apiFiltered);
      return;
    }

    const fallbackFiltered = FALLBACK_PROJECTS.filter(p => projectMatchesCategory(p, activeCategory));
    setFiltered(fallbackFiltered);
  }, [activeCategory, projects]);

  return (
    <div className="projects-page page-wrapper">
      <div className="container">
        <div className="page-header fade-up">
          <div className="section-label">Portfolio</div>
          <h1>Nos Réalisations</h1>
          <p className="page-subtitle">Des projets d'envergure au Sénégal et en Afrique de l'Ouest</p>
        </div>

        <div className="filter-tabs">
          {CATEGORIES.map(cat => (
            <button
              key={cat.slug}
              className={`filter-tab ${activeCategory === cat.slug ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.slug)}>
              {cat.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="projects-grid">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton" style={{ height: 340 }} />)}
          </div>
        ) : (
          <div className="projects-grid">
            {filtered.map((project, i) => (
              <div
                key={project.id || i}
                className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
                onClick={() => setSelected(project)}>
                <div className="project-card-img">
                  <img
                    src={resolveMediaUrl(project.image_url) || project.img || `https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80`}
                    alt={project.title}
                  />
                  <div className="project-card-overlay" />
                  {project.featured && <span className="project-card-featured-badge">À la une</span>}
                </div>
                <div className="project-card-body">
                  <div className="project-card-meta">
                    <span className="badge badge-blue">{project.category}</span>
                    <span className="project-card-year">
                      <Calendar size={12} /> {project.year || '2023'}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <div className="project-card-location">
                    <MapPin size={13} /> {project.location || 'Sénégal'}
                  </div>
                  <p>{project.description?.substring(0, 100)}...</p>
                  {(project.tags || []).length > 0 && (
                    <div className="project-card-tags">
                      {(project.tags || []).slice(0, 3).map((tag, j) => (
                        <span key={j} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  )}
                  <button className="project-card-btn">
                    Voir le détail <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && (
        <div className="project-modal-backdrop" onClick={() => setSelected(null)}>
          <div className="project-modal" onClick={e => e.stopPropagation()}>
            <button className="project-modal-close" onClick={() => setSelected(null)}>✕</button>
            <div className="project-modal-img">
              <img src={resolveMediaUrl(selected.image_url) || selected.img || 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=900&q=80'} alt={selected.title} />
            </div>
            <div className="project-modal-body">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                <span className="badge badge-blue">{selected.category}</span>
                <span className="badge badge-green">{selected.year || '2023'}</span>
              </div>
              <h2>{selected.title}</h2>
              <div className="project-card-location" style={{ marginBottom: 16 }}>
                <MapPin size={14} /> {selected.location || 'Sénégal'}
              </div>
              <p style={{ color: 'var(--text2)', lineHeight: 1.7, marginBottom: 20 }}>{selected.description}</p>
              {(selected.tags || []).length > 0 && (
                <div className="project-card-tags">
                  {(selected.tags || []).map((tag, i) => (
                    <span key={i} className="project-tag">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



