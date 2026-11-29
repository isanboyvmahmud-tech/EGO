import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PERFUMES } from '../data/perfumes';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { t, wishlist, addToCart } = useStore();

  const savedProducts = PERFUMES.filter((p) => wishlist.includes(p.id));

  const moveAllToCart = () => {
    savedProducts.forEach((product) => {
      addToCart(product.id, 50, 1);
    });
  };

  return (
    <div>
      <section className="page-banner">
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div>
            <span className="eyebrow">{t.wishlistPage.eyebrow}</span>
            <h1 className="page-title">{t.wishlistPage.title}</h1>
            <p className="section-subtitle">{t.wishlistPage.subtitle}</p>
          </div>

          {savedProducts.length > 0 && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={moveAllToCart}
            >
              <ShoppingBag size={17} />
              <span>{t.wishlistPage.moveAllToCart}</span>
            </button>
          )}
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          {savedProducts.length > 0 ? (
            <div className="products-grid">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon-wrap">
                <Heart size={28} />
              </div>
              <h2 className="section-title" style={{ fontSize: '1.85rem' }}>
                {t.wishlistPage.emptyTitle}
              </h2>
              <p
                className="section-subtitle"
                style={{ marginInline: 'auto', marginBottom: 24 }}
              >
                {t.wishlistPage.emptyDesc}
              </p>
              <Link to="/products" className="btn btn-primary btn-lg">
                <span>{t.wishlistPage.browseProducts}</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
