import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone, QrCode, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/perfumes';
import { getMobileAccessUrl, useQrCodeDataUrl } from '../utils/qr';

export const Footer: React.FC = () => {
  const { lang, t, setQrOpen } = useStore();
  const qrUrl = getMobileAccessUrl('/');
  const qrDataUrl = useQrCodeDataUrl(qrUrl, 160);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: 14 }}>
              <span className="brand-name">{t.brand.name}</span>
              <span className="brand-tagline">{t.brand.tagline}</span>
            </Link>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                maxWidth: 340,
                margin: '0 0 16px',
              }}
            >
              {t.footer.description}
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--accent)',
              }}
            >
              <ShieldCheck size={17} />
              <span>{t.footer.authenticityBadge}</span>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t.footer.navTitle}</h4>
            <div className="footer-links">
              <Link to="/">{t.nav.home}</Link>
              <Link to="/products">{t.nav.products}</Link>
              <Link to="/about">{t.nav.about}</Link>
              <Link to="/contact">{t.nav.contact}</Link>
              <Link to="/wishlist">{t.nav.wishlist}</Link>
              <Link to="/cart">{t.nav.cart}</Link>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t.footer.categoriesTitle}</h4>
            <div className="footer-links">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <Link key={cat.slug} to={`/products?category=${cat.slug}`}>
                  {cat.name[lang]}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t.footer.contactTitle}</h4>
            <div className="footer-links">
              <div className="branch-info-line">
                <MapPin size={16} />
                <span>Toshkent sh., Amir Temur shoh ko‘chasi, 88</span>
              </div>
              <div className="branch-info-line">
                <Phone size={16} />
                <a href="tel:+998712004500">+998 71 200 45 00</a>
              </div>
              <div className="branch-info-line">
                <Clock size={16} />
                <span>{t.footer.workingHours}</span>
              </div>

              <button
                type="button"
                className="footer-qr-card"
                onClick={() => setQrOpen(true)}
                aria-label={t.qr.buttonLabel}
              >
                {qrDataUrl && (
                  <img
                    src={qrDataUrl}
                    alt={t.qr.title}
                    width={72}
                    height={72}
                    className="footer-qr-thumb"
                  />
                )}
                <div className="footer-qr-text">
                  <span className="footer-qr-title">
                    <QrCode size={14} />
                    <span>{t.qr.footerBadge}</span>
                  </span>
                  <span className="footer-qr-url">{qrUrl}</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>Payme • Click • Uzcard • Humo</span>
        </div>
      </div>
    </footer>
  );
};
