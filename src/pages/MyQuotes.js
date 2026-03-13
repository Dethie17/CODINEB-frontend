import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Clock, CheckCircle, MessageCircle } from 'lucide-react';
import { quotes as quotesAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import './MyQuotes.css';

const STATUS_CONFIG = {
  pending: { label: 'En attente', icon: Clock, color: 'var(--blue3)', bg: 'rgba(59,130,246,0.1)' },
  viewed: { label: 'Vu', icon: CheckCircle, color: '#34d399', bg: 'rgba(16,185,129,0.1)' },
  replied: { label: 'Répondu', icon: MessageCircle, color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' },
};

export default function MyQuotes() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [quotesList, setQuotesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    setError('');
    quotesAPI.list()
      .then(res => setQuotesList(res.data))
      .catch(() => {
        setQuotesList([]);
        setError('Impossible de charger vos devis. Vérifiez que le backend est démarré.');
      })
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <div className="my-quotes page-wrapper">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Mes Devis</h1>
            <p className="page-subtitle">{quotesList.length} demande(s)</p>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[...Array(3)].map((_, i) => <div key={i} className="skeleton" style={{ height: 100 }} />)}
          </div>
        ) : error ? (
          <div className="empty-state">
            <FileText size={48} />
            <h3>Erreur</h3>
            <p>{error}</p>
          </div>
        ) : quotesList.length === 0 ? (
          <div className="empty-state">
            <FileText size={48} />
            <h3>Aucune demande</h3>
            <p>Vous n'avez pas encore envoyé de demande de devis.</p>
          </div>
        ) : (
          <div className="quotes-list">
            {quotesList.map(q => {
              const conf = STATUS_CONFIG[q.status] || STATUS_CONFIG.pending;
              const Icon = conf.icon;
              return (
                <div key={q.id} className="quote-item">
                  <div className="quote-icon"><FileText size={18} /></div>
                  <div className="quote-body">
                    <div className="quote-top">
                      <h3>{q.subject}</h3>
                      <span className="quote-status" style={{ color: conf.color, background: conf.bg }}>
                        <Icon size={12} /> {conf.label}
                      </span>
                    </div>
                    <p className="quote-msg">{q.message}</p>
                    <p className="quote-date">{new Date(q.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
