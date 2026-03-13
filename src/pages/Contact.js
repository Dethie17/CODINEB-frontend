import React, { useMemo, useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle, MessageCircle, ShieldCheck } from 'lucide-react';
import { contact as contactAPI } from '../services/api';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({
    fullname: '',
    email: '',
    phone: '',
    subject: 'Demande de devis',
    message: '',
    send_copy: false,
    consent: true,
    website: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const messageCount = form.message.trim().length;
  const isEmailValid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()), [form.email]);

  const canSubmit =
    !loading &&
    form.fullname.trim().length >= 2 &&
    isEmailValid &&
    form.subject.trim().length >= 2 &&
    messageCount >= 10 &&
    messageCount <= 5000 &&
    form.consent === true;

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError('');

    try {
      await contactAPI.send({
        fullname: form.fullname,
        email: form.email,
        phone: form.phone,
        subject: form.subject,
        message: form.message,
        send_copy: form.send_copy,
        consent: form.consent,
        website: form.website,
      });

      setSuccess(true);
      setForm({
        fullname: '',
        email: '',
        phone: '',
        subject: 'Demande de devis',
        message: '',
        send_copy: false,
        consent: true,
        website: '',
      });
    } catch (err) {
      const msg = err?.response?.data?.detail || 'Erreur lors de l’envoi. Réessayez.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page page-wrapper">
      <div className="container">
        <div className="contact-header">
          <h1>Parlons de votre projet</h1>
          <p>Notre équipe à Thiès est prête à vous accompagner dans vos défis technologiques.</p>
        </div>

        <div className="contact-info-grid">
          <div className="contact-info-item">
            <div className="contact-icon"><MapPin size={18} /></div>
            <div>
              <p className="contact-info-label">ADRESSE</p>
              <p className="contact-info-value">Mbour 3 Extension N°74 Thiès Nord – Sénégal</p>
            </div>
          </div>
          <div className="contact-info-item">
            <div className="contact-icon"><Phone size={18} /></div>
            <div className="contact-info-right">
              <div>
                <p className="contact-info-label">TÉLÉPHONE</p>
                <p className="contact-info-value">+221 33 952 12 12</p>
              </div>
              <a href="tel:+221339521212" className="icon-btn" aria-label="Appeler CODINEB">
                <Phone size={16} />
              </a>
            </div>
          </div>
          <div className="contact-info-item">
            <div className="contact-icon"><Mail size={18} /></div>
            <div>
              <p className="contact-info-label">EMAIL</p>
              <p className="contact-info-value">codinebsarl@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Envoyez-nous un message</h2>

          {success ? (
            <div className="contact-success">
              <CheckCircle size={44} />
              <h3>Message envoyé avec succès !</h3>
              <p>Nous te répondrons dès que possible. Tu peux aussi nous joindre par téléphone si c’est urgent.</p>
              <button className="btn btn-outline" type="button" onClick={() => setSuccess(false)}>Envoyer un autre message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                name="website"
                value={form.website}
                onChange={handleChange}
                autoComplete="off"
                tabIndex={-1}
                style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }}
              />

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullname">Nom complet</label>
                  <input
                    id="fullname"
                    name="fullname"
                    className="input"
                    placeholder="Ex: Moussa Diop"
                    value={form.fullname}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="input"
                    placeholder="moussa@exemple.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Téléphone (optionnel)</label>
                  <input
                    id="phone"
                    name="phone"
                    className="input"
                    placeholder="+221 ..."
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Sujet</label>
                  <select id="subject" name="subject" className="input" value={form.subject} onChange={handleChange}>
                    <option>Demande de devis</option>
                    <option>Installation électrique</option>
                    <option>Vidéosurveillance</option>
                    <option>Audit réseau</option>
                    <option>Maintenance</option>
                    <option>Partenariat</option>
                    <option>Autre</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="input"
                  rows={6}
                  placeholder="Décris ton besoin (objectif, lieu, délai, budget si possible)..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, color: 'var(--text3)', fontSize: 12 }}>
                  <span>{messageCount < 10 ? 'Minimum 10 caractères.' : ' '}</span>
                  <span>{messageCount}/5000</span>
                </div>
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text2)', fontSize: 13 }}>
                  <input type="checkbox" name="send_copy" checked={form.send_copy} onChange={handleChange} />
                  Recevoir une copie par email
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text2)', fontSize: 13 }}>
                  <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} />
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <ShieldCheck size={16} /> J’accepte d’être contacté par CODINEB au sujet de ma demande
                  </span>
                </label>
              </div>

              {error && <p className="form-error">{error}</p>}

              <button type="submit" className="btn btn-primary contact-submit" disabled={!canSubmit}>
                {loading ? <span className="spinner" style={{ width: 18, height: 18 }} /> : <><Send size={16} /> Envoyer</>}
              </button>
            </form>
          )}
        </div>

        <div className="contact-map">
          <p className="map-label">Retrouvez-nous à Thiès</p>
          <div className="map-placeholder">
            <div className="map-dot">
              <MapPin size={20} />
            </div>
            <p>Thiès, Sénégal</p>
          </div>
        </div>
      </div>

      <a href="https://wa.me/221339521212" className="whatsapp-btn" target="_blank" rel="noopener noreferrer">
        <MessageCircle size={24} />
      </a>
    </div>
  );
}

