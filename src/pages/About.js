import React from 'react';
import { Rocket, Eye, Award, Users, Lightbulb, HeartHandshake, MapPin, Phone, Mail } from 'lucide-react';
import './About.css';

const TIMELINE = [
  {
    year: '2010',
    label: 'Fondation',
    desc: "CODINEB est créée à Thiès avec la mission d'apporter une expertise technique de haut niveau dans les infrastructures électriques au Sénégal.",
  },
  {
    year: '2015',
    label: 'Expansion régionale',
    desc: "Ouverture de bureaux à Dakar et Saint-Louis. Extension des services aux réseaux télécoms et systèmes de sécurité.",
  },
  {
    year: '2019',
    label: 'Certifications internationales',
    desc: "Obtention des certifications Legrand, Schneider Electric et ABB. Démarrage de projets d'envergure nationale.",
  },
  {
    year: "Aujourd'hui",
    label: 'Leader régional',
    desc: "500+ projets réalisés, 200+ clients fidèles, présence dans 3 pays d'Afrique de l'Ouest. La référence en infrastructure électrique et digitale.",
  },
];

const VALUES = [
  { icon: Award, label: 'Excellence', sub: 'Qualité sans compromis', color: '#f59e0b', desc: "Chaque installation respecte les normes internationales les plus strictes." },
  { icon: Users, label: 'Intégrité', sub: 'Éthique & Transparence', color: '#3b82f6', desc: "Des relations durables basées sur la confiance et l'honnêteté." },
  { icon: Lightbulb, label: 'Innovation', sub: "Avant-garde technologique", color: '#8b5cf6', desc: "Nous adoptons les dernières technologies pour vos infrastructures." },
  { icon: HeartHandshake, label: 'Partenariat', sub: 'Succès collaboratif', color: '#10b981', desc: "Votre succès est notre priorité. Nous construisons ensemble." },
];

const TEAM = [
  {
    name: 'Moussa Diallo',
    role: 'Directeur Général',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
    expertise: '20 ans d\'expérience',
  },
  {
    name: 'Fatou Sow',
    role: 'Directrice Technique',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80',
    expertise: 'Ing. Électrotechnique',
  },
  {
    name: 'Ibrahima Ba',
    role: 'Chef de Projets',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
    expertise: 'Expert Réseaux',
  },
];

export default function About() {
  return (
    <div className="about-page page-wrapper">
      {/* Hero */}
      <div className="about-hero">
        <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80" alt="hero" className="about-hero-bg" />
        <div className="about-hero-overlay" />
        <div className="container about-hero-content">
          <div className="section-label fade-up">À propos de nous</div>
          <h1 className="fade-up-1">
            L'Expertise Technique au<br />
            <span className="gradient-text">Service de l'Afrique</span>
          </h1>
          <p className="fade-up-2">
            Depuis plus de 10 ans, CODINEB conçoit et réalise des infrastructures électriques, digitales et de sécurité pour les entreprises et institutions du Sénégal.
          </p>
        </div>
      </div>

      <div className="container">
        {/* Stats */}
        <div className="about-stats fade-up">
          {[
            { value: '500+', label: 'Projets réalisés' },
            { value: '200+', label: 'Clients fidèles' },
            { value: '10+', label: "Années d'expérience" },
            { value: '3', label: 'Pays couverts' },
          ].map((s, i) => (
            <div key={i} className="about-stat">
              <div className="about-stat-value">{s.value}</div>
              <div className="about-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="about-cards">
          <div className="about-card about-card--mission">
            <div className="about-card-img">
              <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80" alt="mission" />
            </div>
            <div className="about-card-body">
              <div className="about-card-icon" style={{ background: 'rgba(37,99,235,0.15)', color: '#60a5fa' }}>
                <Rocket size={22} />
              </div>
              <h3>Notre Mission</h3>
              <p>Démocratiser l'accès aux infrastructures techniques de qualité pour les entreprises africaines, en apportant une expertise mondiale et une compréhension locale.</p>
            </div>
          </div>
          <div className="about-card about-card--vision">
            <div className="about-card-img">
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80" alt="vision" />
            </div>
            <div className="about-card-body">
              <div className="about-card-icon" style={{ background: 'rgba(6,182,212,0.15)', color: '#22d3ee' }}>
                <Eye size={22} />
              </div>
              <h3>Notre Vision</h3>
              <p>Devenir le partenaire technologique de référence en Afrique de l'Ouest, reconnu pour l'excellence de ses réalisations et l'impact positif sur le développement du continent.</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="about-section">
          <div className="section-label">Notre parcours</div>
          <h2 className="about-section-title">Une histoire de croissance</h2>
          <div className="timeline">
            {TIMELINE.map((item, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-left">
                  <div className="timeline-year">{item.year}</div>
                </div>
                <div className="timeline-connector">
                  <div className="timeline-dot" />
                  {i < TIMELINE.length - 1 && <div className="timeline-line" />}
                </div>
                <div className="timeline-right">
                  <h4>{item.label}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="about-section">
          <div className="section-label">Ce qui nous guide</div>
          <h2 className="about-section-title">Nos Valeurs fondamentales</h2>
          <div className="values-grid">
            {VALUES.map(v => {
              const Icon = v.icon;
              return (
                <div key={v.label} className="value-card">
                  <div className="value-icon" style={{ background: v.color + '22', color: v.color }}>
                    <Icon size={22} />
                  </div>
                  <h4>{v.label}</h4>
                  <p className="value-sub">{v.sub}</p>
                  <p className="value-desc">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="about-section">
          <div className="section-label">Notre équipe</div>
          <h2 className="about-section-title">Les experts CODINEB</h2>
          <div className="team-grid">
            {TEAM.map((member, i) => (
              <div key={i} className="team-card">
                <div className="team-card-img">
                  <img src={member.img} alt={member.name} />
                </div>
                <div className="team-card-body">
                  <h4>{member.name}</h4>
                  <p className="team-role">{member.role}</p>
                  <span className="badge badge-blue">{member.expertise}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
