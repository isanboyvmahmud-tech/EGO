import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Gift,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PERFUMES } from '../data/perfumes';
import { VolumeMl } from '../types';
import { formatPrice, getVolumePrice } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

const VOLUMES: VolumeMl[] = [30, 50, 100];

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = useMemo(
    () => PERFUMES.find((p) => p.slug === slug || p.id === slug),
    [slug]
  );

  const [volume, setVolume] = useState<VolumeMl>(50);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    setVolume(50);
    setQuantity(1);
  }, [slug]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategoryOrTag = PERFUMES.filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.gender === product.gender)
    );
    const others = PERFUMES.filter(
      (p) => p.id !== product.id && !sameCategoryOrTag.includes(p)
    );
    return [...sameCategoryOrTag, ...others].slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <section className="section-block">
        <div className="container">
          <div className="empty-state">
            <div className="empty-icon-wrap">
              <Sparkles size={28} />
            </div>
            <h1 className="section-title" style={{ fontSize: '2rem' }}>
              {t.productDetail.notFoundTitle}
            </h1>
            <p
              className="section-subtitle"
              style={{ marginInline: 'auto', marginBottom: 24 }}
            >
              {t.productDetail.notFoundDesc}
            </p>
            <Link to="/products" className="btn btn-primary btn-lg">
              <ArrowLeft size={17} />
              <span>{t.productDetail.backToCatalog}</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const unitPrice = getVolumePrice(product.basePrice50ml, volume);
  const oldUnitPrice = product.oldPrice50ml
    ? getVolumePrice(product.oldPrice50ml, volume)
    : undefined;

  return (
    <div>
      <section className="page-banner" style={{ padding: '24px 0' }}>
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/" className="breadcrumb-link">
              {t.nav.home}
            </Link>
            <span>/</span>
            <Link to="/products" className="breadcrumb-link">
              {t.nav.products}
            </Link>
            <span>/</span>
            <span className="breadcrumb-current">{product.name[lang]}</span>
          </div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: 42 }}>
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <Link to="/products" className="btn btn-soft btn-sm">
              <ArrowLeft size={15} />
              <span>{t.productDetail.backToCatalog}</span>
            </Link>
          </div>

          <div className="product-detail-layout">
            {/* Product Image */}
            <div className="product-detail-gallery">
              <img src={product.image} alt={product.name[lang]} />
              {product.badge && (
                <span className={`product-badge badge-${product.badge}`}>
                  {t.product.badges[product.badge]}
                </span>
              )}
            </div>

            {/* Product Details */}
            <div className="product-detail-info">
              <div className="product-meta-row" style={{ marginBottom: 10 }}>
                <span className="product-brand">
                  {product.brand} • {product.concentration}
                </span>
                <span className="product-rating">
                  <Star size={15} fill="#d9a03b" color="#d9a03b" />
                  {product.rating.toFixed(1)} ({product.reviewsCount})
                </span>
              </div>

              <h1 className="page-title" style={{ marginBottom: 14 }}>
                {product.name[lang]}
              </h1>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  margin: '0 0 20px',
                }}
              >
                {product.description[lang]}
              </p>

              {/* Notes Pyramid */}
              <div className="notes-pyramid">
                <div className="notes-row">
                  <strong>{t.product.topNotes}:</strong>
                  {product.notes.top.map((n) => n[lang]).join(', ')}
                </div>
                <div className="notes-row">
                  <strong>{t.product.heartNotes}:</strong>
                  {product.notes.heart.map((n) => n[lang]).join(', ')}
                </div>
                <div className="notes-row">
                  <strong>{t.product.baseNotes}:</strong>
                  {product.notes.base.map((n) => n[lang]).join(', ')}
                </div>
              </div>

              {/* Specifications */}
              <div className="detail-meta-grid">
                <div className="detail-meta-item">
                  <span className="detail-meta-label">{t.product.longevity}</span>
                  <strong>{product.longevity[lang]}</strong>
                </div>
                <div className="detail-meta-item">
                  <span className="detail-meta-label">{t.product.sillage}</span>
                  <strong>{product.sillage[lang]}</strong>
                </div>
                <div className="detail-meta-item">
                  <span className="detail-meta-label">{t.productDetail.genderTarget}</span>
                  <strong>{t.product.genderLabels[product.gender]}</strong>
                </div>
                <div className="detail-meta-item">
                  <span className="detail-meta-label">{t.productDetail.status}</span>
                  <strong
                    style={{
                      color: 'var(--success)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <Check size={15} />
                    {t.product.inStock}
                  </strong>
                </div>
              </div>

              {/* Volume + Quantity */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: 8 }}>
                  {t.product.volume}
                </div>
                <div className="volume-selector" style={{ maxWidth: 340 }}>
                  {VOLUMES.map((vol) => (
                    <button
                      key={vol}
                      type="button"
                      className={`volume-chip ${volume === vol ? 'active' : ''}`}
                      onClick={() => setVolume(vol)}
                    >
                      {vol} ml
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 20,
                  marginBottom: 22,
                }}
              >
                <div className="price-row">
                  <span className="price-current" style={{ fontSize: '1.65rem' }}>
                    {formatPrice(unitPrice * quantity, lang)}
                  </span>
                  {oldUnitPrice && (
                    <span className="price-old" style={{ fontSize: '1rem' }}>
                      {formatPrice(oldUnitPrice * quantity, lang)}
                    </span>
                  )}
                </div>

                <div className="qty-control">
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span style={{ fontWeight: 700, minWidth: 22, textAlign: 'center' }}>
                    {quantity}
                  </span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  style={{ flex: '1 1 220px' }}
                  onClick={() => addToCart(product.id, volume, quantity)}
                >
                  <ShoppingBag size={18} />
                  <span>{t.product.addToCart}</span>
                </button>

                <button
                  type="button"
                  className={`btn btn-outline btn-lg ${wishlisted ? 'active-wishlist-btn' : ''}`}
                  aria-label={
                    wishlisted ? t.product.removeFromWishlist : t.product.addToWishlist
                  }
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart
                    size={18}
                    fill={wishlisted ? 'var(--danger)' : 'none'}
                    color={wishlisted ? 'var(--danger)' : 'currentColor'}
                  />
                  <span>
                    {wishlisted
                      ? t.product.removeFromWishlist
                      : t.product.addToWishlist}
                  </span>
                </button>

                <Link to="/cart" className="btn btn-soft btn-lg">
                  {t.productDetail.goToCart}
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="detail-guarantees">
                <div className="detail-guarantee-item">
                  <ShieldCheck size={18} color="var(--accent)" />
                  <span>{t.productDetail.authenticity}</span>
                </div>
                <div className="detail-guarantee-item">
                  <Truck size={18} color="var(--accent)" />
                  <span>{t.productDetail.fastDelivery}</span>
                </div>
                <div className="detail-guarantee-item">
                  <Gift size={18} color="var(--accent)" />
                  <span>{t.productDetail.freeSample}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Fragrances */}
      <section
        className="section-block"
        style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-subtle)' }}
      >
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">{t.home.topProductsEyebrow}</span>
            <h2 className="section-title">{t.productDetail.relatedTitle}</h2>
            <p className="section-subtitle">{t.productDetail.relatedSubtitle}</p>
          </div>

          <div className="products-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
