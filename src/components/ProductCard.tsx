import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PerfumeProduct, VolumeMl } from '../types';
import { formatPrice, getVolumePrice } from '../utils/format';

interface ProductCardProps {
  product: PerfumeProduct;
}

const VOLUMES: VolumeMl[] = [30, 50, 100];

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { lang, t, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedVolume, setSelectedVolume] = useState<VolumeMl>(50);

  const wishlisted = isWishlisted(product.id);
  const activePrice = getVolumePrice(product.basePrice50ml, selectedVolume);
  const activeOldPrice = product.oldPrice50ml
    ? getVolumePrice(product.oldPrice50ml, selectedVolume)
    : undefined;

  const detailUrl = `/products/${product.slug}`;

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={detailUrl} style={{ display: 'block', width: '100%', height: '100%' }}>
          <img
            src={product.image}
            alt={product.name[lang]}
            className="product-img"
            loading="lazy"
          />
        </Link>

        {product.badge && (
          <span className={`product-badge badge-${product.badge}`}>
            {t.product.badges[product.badge]}
          </span>
        )}

        <button
          type="button"
          className={`wishlist-float-btn ${wishlisted ? 'active' : ''}`}
          aria-label={
            wishlisted ? t.product.removeFromWishlist : t.product.addToWishlist
          }
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart size={17} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <span className="product-brand">{product.brand}</span>
          <span className="product-rating">
            <Star size={14} fill="#d9a03b" color="#d9a03b" />
            {product.rating.toFixed(1)} ({product.reviewsCount})
          </span>
        </div>

        <h3 className="product-title">
          <Link to={detailUrl}>{product.name[lang]}</Link>
        </h3>

        <p className="product-desc">{product.shortDesc[lang]}</p>

        <div className="volume-selector" role="group" aria-label={t.product.volume}>
          {VOLUMES.map((vol) => (
            <button
              key={vol}
              type="button"
              className={`volume-chip ${selectedVolume === vol ? 'active' : ''}`}
              onClick={() => setSelectedVolume(vol)}
            >
              {vol} ml
            </button>
          ))}
        </div>

        <div className="product-footer">
          <div className="price-row">
            <span className="price-current">{formatPrice(activePrice, lang)}</span>
            {activeOldPrice && (
              <span className="price-old">{formatPrice(activeOldPrice, lang)}</span>
            )}
          </div>

          <div className="product-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => addToCart(product.id, selectedVolume, 1)}
            >
              <ShoppingBag size={16} />
              <span>{t.product.addToCart}</span>
            </button>
            <Link
              to={detailUrl}
              className="btn btn-soft"
              aria-label={t.product.quickView}
              title={t.product.quickView}
            >
              <Eye size={16} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
