import React, { useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { t, showToast } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(t.contactPage.topicOptions[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
    showToast(t.contactPage.successTitle);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t.contactPage.eyebrow}</span>
          <h1 className="page-title">{t.contactPage.title}</h1>
          <p className="section-subtitle">{t.contactPage.subtitle}</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="contact-grid">
            <div className="panel-card">
              <h2 className="section-title" style={{ fontSize: '1.85rem', marginBottom: 18 }}>
                {t.contactPage.branchesTitle}
              </h2>

              {t.contactPage.branches.map((branch) => (
                <div key={branch.name} className="branch-card">
                  <h3>{branch.name}</h3>
                  <div className="branch-info-line">
                    <MapPin size={16} />
                    <span>{branch.address}</span>
                  </div>
                  <div className="branch-info-line">
                    <Clock size={16} />
                    <span>{branch.hours}</span>
                  </div>
                  <div className="branch-info-line" style={{ marginBottom: 0 }}>
                    <Phone size={16} />
                    <a
                      href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                      style={{ fontWeight: 600, color: 'var(--accent)' }}
                    >
                      {branch.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="panel-card">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '36px 16px' }}>
                  <div
                    className="empty-icon-wrap"
                    style={{ background: 'var(--success-soft)', color: 'var(--success)' }}
                  >
                    <CheckCircle2 size={32} />
                  </div>
                  <h2 className="section-title" style={{ fontSize: '1.9rem' }}>
                    {t.contactPage.successTitle}
                  </h2>
                  <p
                    className="section-subtitle"
                    style={{ marginInline: 'auto', marginBottom: 24 }}
                  >
                    {t.contactPage.successDesc}
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={resetForm}
                  >
                    {t.contactPage.sendAnother}
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="section-title" style={{ fontSize: '1.85rem' }}>
                    {t.contactPage.formTitle}
                  </h2>
                  <p
                    className="section-subtitle"
                    style={{ marginBottom: 22, fontSize: '0.92rem' }}
                  >
                    {t.contactPage.formSubtitle}
                  </p>

                  <form onSubmit={handleSubmit} className="form-grid">
                    <div className="form-field">
                      <label htmlFor="contact-name">{t.contactPage.nameLabel}</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        className="form-input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contactPage.namePlaceholder}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-phone">{t.contactPage.phoneLabel}</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        className="form-input"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contactPage.phonePlaceholder}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-topic">{t.contactPage.topicLabel}</label>
                      <select
                        id="contact-topic"
                        className="form-select"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                      >
                        {t.contactPage.topicOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-message">
                        {t.contactPage.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        className="form-textarea"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.contactPage.messagePlaceholder}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg">
                      <Send size={17} />
                      <span>{t.contactPage.submitButton}</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
