import React, { useState } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';
import { quotes as quotesAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import './QuoteModal.css';

export default function QuoteModal({ onClose, defaultSubject = '' }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    fullname: user?.fullname || '',
    email: user?.email || '',
    phone: '',
    subject: defaultSubject || 'Demande de devis',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await quotesAPI.create(form);
      setSuccess(true);
      setTimeout(onClose, 2500);
    } catch {
      setError('Erreur lors de l\'envoi. Réessayez.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Demander un devis</h2>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        {success ? (
          <div className="modal-success">
            <CheckCircle size={48} />
            <h3>Message envoyé !</h3>
            <p>Notre équipe vous contactera dans les 24 heures.</p>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Nom Complet</label>
                <input name="fullname" className="input" placeholder="Ex: Moussa Diop"
                  value={form.fullname} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" className="input" placeholder="moussa@exemple.com"
                  value={form.email} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Téléphone</label>
                <input name="phone" className="input" placeholder="+221 33 951 00 00"
                  value={form.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Sujet</label>
                <select name="subject" className="input" value={form.subject} onChange={handleChange}>
                  <option>Demande de devis</option>
                  <option>Devis - LED Panel 60x60 Backlit 40W</option>
                  <option>Installation électrique</option>
                  <option>Vidéosurveillance</option>
                  <option>Audit réseau</option>
                  <option>Maintenance</option>
                  <option>Autre demande</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea name="message" className="input" rows={4}
                placeholder="Décrivez votre projet ou vos besoins..."
                value={form.message} onChange={handleChange} required />
            </div>
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? <span className="spinner" style={{ width: 18, height: 18 }} /> : <><Send size={16} /> Envoyer le message</>}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}