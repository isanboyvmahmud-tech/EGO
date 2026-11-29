import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ShieldCheck, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { t } = useStore();
  const icons = [ShieldCheck, Award, Sparkles];

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t.aboutPage.eyebrow}</span>
          <h1 className="page-title">{t.aboutPage.title}</h1>
          <p className="section-subtitle">{t.aboutPage.subtitle}</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-frame">
              <img
                src="/images/boutique-about.jpg"
                alt={t.brand.name}
              />
            </div>

            <div>
              <h2 className="section-title">{t.aboutPage.storyTitle}</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
                {t.aboutPage.storyP1}
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
                {t.aboutPage.storyP2}
              </p>

              <div style={{ marginTop: 26 }}>
                <Link to="/products" className="btn btn-primary btn-lg">
                  <span>{t.aboutPage.ctaButton}</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>

          <div className="stats-grid">
            {t.aboutPage.stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" style={{ background: 'var(--bg-surface)' }}>
        <div className="container">
          <div className="section-header centered">
            <h2 className="section-title">{t.aboutPage.valuesTitle}</h2>
          </div>

          <div className="values-grid">
            {t.aboutPage.values.map((val, idx) => {
              const Icon = icons[idx] ?? Sparkles;
              return (
                <div key={val.title} className="value-card">
                  <div className="delivery-icon-box">
                    <Icon size={20} />
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '1.12rem' }}>
                    {val.title}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="center-cta-wrap" style={{ flexDirection: 'column', gap: 16 }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: '1.1rem' }}>
              {t.aboutPage.ctaTitle}
            </p>
            <Link to="/products" className="btn btn-outline btn-lg">
              <span>{t.aboutPage.ctaButton}</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
