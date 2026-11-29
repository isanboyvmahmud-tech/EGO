import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  Gift,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, CUSTOMER_REVIEWS, PERFUMES } from '../data/perfumes';
import { ProductCard } from '../components/ProductCard';

export const HomePage: React.FC = () => {
  const { lang, t } = useStore();

  const top8Products = PERFUMES.filter((p) => p.isTop8).slice(0, 8);
  const deliveryIcons = [Clock, Truck, Gift, CreditCard];

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="hero-section">
        <img
          src="/images/hero-banner.jpg"
          alt={t.brand.name}
          className="hero-bg-img"
        />
        <div className="hero-scrim" />

        <div className="container">
          <div className="hero-content">
            <span className="hero-eyebrow">
              <Sparkles size={14} />
              {t.home.heroEyebrow}
            </span>

            <h1 className="hero-title">{t.home.heroTitle}</h1>
            <p className="hero-subtitle">{t.home.heroSubtitle}</p>

            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary btn-lg">
                <span>{t.home.heroCtaPrimary}</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn hero-btn-secondary btn-lg">
                {t.home.heroCtaSecondary}
              </Link>
            </div>

            <div className="hero-trust-row">
              <span className="hero-trust-item">
                <ShieldCheck size={16} />
                {t.home.heroTrust1}
              </span>
              <span className="hero-trust-item">
                <Truck size={16} />
                {t.home.heroTrust2}
              </span>
              <span className="hero-trust-item">
                <Gift size={16} />
                {t.home.heroTrust3}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories in one circular row with background images */}
      <section className="section-block categories-section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">{t.home.categoriesEyebrow}</span>
            <h2 className="section-title">{t.home.categoriesTitle}</h2>
            <p className="section-subtitle">{t.home.categoriesSubtitle}</p>
          </div>

          <div className="categories-row">
            {CATEGORIES.map((category) => {
              const count = PERFUMES.filter(
                (p) =>
                  p.category === category.slug || p.tags.includes(category.slug)
              ).length;
              return (
                <Link
                  key={category.slug}
                  to={`/products?category=${category.slug}`}
                  className="category-circle-card"
                >
                  <div className="category-circle-visual">
                    <img
                      src={category.image}
                      alt={category.name[lang]}
                      className="category-circle-bg"
                      loading="lazy"
                    />
                    <div className="category-circle-overlay" />
                    <span className="category-circle-title">
                      {category.name[lang]}
                    </span>
                  </div>
                  <span className="category-circle-meta">
                    {count} {lang === 'uz' ? 'ta atir' : 'ароматов'}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Top 8 Products & View All Link Button */}
      <section className="section-block">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">{t.home.topProductsEyebrow}</span>
            <h2 className="section-title">{t.home.topProductsTitle}</h2>
            <p className="section-subtitle">{t.home.topProductsSubtitle}</p>
          </div>

          <div className="products-grid">
            {top8Products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="center-cta-wrap">
            <Link to="/products" className="btn btn-outline btn-lg">
              <span>
                {t.home.viewAllProducts} ({PERFUMES.length})
              </span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Delivery Service Section */}
      <section className="section-block delivery-section">
        <div className="container">
          <div className="delivery-layout">
            <div>
              <span className="eyebrow">{t.home.deliveryEyebrow}</span>
              <h2 className="section-title">{t.home.deliveryTitle}</h2>
              <p className="section-subtitle">{t.home.deliverySubtitle}</p>

              <div className="delivery-cards-grid">
                {t.home.deliveryFeatures.map((feature, index) => {
                  const Icon = deliveryIcons[index] ?? Truck;
                  return (
                    <div key={feature.title} className="delivery-feature-card">
                      <div className="delivery-icon-box">
                        <Icon size={20} />
                      </div>
                      <h3>{feature.title}</h3>
                      <p>{feature.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: 26 }}>
                <Link to="/products" className="btn btn-primary btn-lg">
                  <span>{t.home.deliveryCta}</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div className="delivery-visual-card">
              <img
                src="/images/boutique-about.jpg"
                alt={t.home.deliveryTitle}
                loading="lazy"
              />
              <div className="delivery-visual-badge">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                    {t.home.heroTrust2}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(248,242,232,0.82)' }}>
                    {t.home.heroTrust3} • {t.home.heroTrust1}
                  </div>
                </div>
                <Link to="/cart" className="btn btn-primary btn-sm">
                  {t.nav.cart}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Customer Reviews */}
      <section className="section-block">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">{t.home.reviewsEyebrow}</span>
            <h2 className="section-title">{t.home.reviewsTitle}</h2>
            <p className="section-subtitle">{t.home.reviewsSubtitle}</p>
          </div>

          <div className="reviews-grid">
            {CUSTOMER_REVIEWS.map((review) => (
              <article key={review.id} className="review-card">
                <div className="review-stars" aria-label={`${review.rating} out of 5`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} size={15} fill="#d9a03b" color="#d9a03b" />
                  ))}
                </div>

                <p className="review-text">“{review.comment[lang]}”</p>

                <div className="review-author-block">
                  <div className="review-author">{review.author[lang]}</div>
                  <div
                    className="review-city"
                    style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                  >
                    <CheckCircle2 size={13} color="var(--success)" />
                    <span>
                      {review.city[lang]} • {t.home.verifiedBuyer}
                    </span>
                  </div>
                  <span className="review-purchased">
                    {t.home.purchasedLabel} {review.purchasedPerfume}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
