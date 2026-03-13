import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Package, Wrench, FolderOpen, Phone } from 'lucide-react';
import './BottomNav.css';

const TABS = [
  { to: '/', icon: Home, label: 'Accueil' },
  { to: '/produits', icon: Package, label: 'Produits' },
  { to: '/services', icon: Wrench, label: 'Services' },
  { to: '/realisations', icon: FolderOpen, label: 'Projets' },
  { to: '/contact', icon: Phone, label: 'Contact' },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="bottom-nav">
      {TABS.map(tab => {
        const Icon = tab.icon;
        const active = pathname === tab.to;
        return (
          <Link key={tab.to} to={tab.to} className={`bottom-nav-item ${active ? 'active' : ''}`}>
            <div className="bottom-nav-icon-wrap">
              <Icon size={20} />
              {active && <div className="bottom-nav-active-dot" />}
            </div>
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
