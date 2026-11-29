import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Heart,
  Menu,
  Moon,
  QrCode,
  Search,
  ShoppingBag,
  Sun,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PERFUMES } from '../data/perfumes';
import { formatPrice } from '../utils/format';

export const Header: React.FC = () => {
  const {
    lang,
    setLang,
    theme,
    toggleTheme,
    t,
    cartCount,
    wishlist,
    setQrOpen,
  } = useStore();

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PERFUMES.filter((p) => {
      const hay = [
        p.name.uz,
        p.name.ru,
        p.brand,
        p.shortDesc.uz,
        p.shortDesc.ru,
        ...p.notes.top.flatMap((n) => [n.uz, n.ru]),
        ...p.notes.heart.flatMap((n) => [n.uz, n.ru]),
        ...p.notes.base.flatMap((n) => [n.uz, n.ru]),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    }).slice(0, 5);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchFocused(false);
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/products', label: t.nav.products, end: false },
    { to: '/about', label: t.nav.about, end: false },
    { to: '/contact', label: t.nav.contact, end: false },
  ];

  return (
    <>
      <div className="announcement-bar">{t.announcement.text}</div>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
            <span className="brand-name">{t.brand.name}</span>
            <span className="brand-tagline">{t.brand.tagline}</span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-search-wrap" ref={searchWrapRef}>
            <form onSubmit={handleSearchSubmit} className="search-input-box">
              <Search size={16} color="var(--text-muted)" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchFocused(true);
                }}
                onFocus={() => setSearchFocused(true)}
                placeholder={t.nav.searchPlaceholder}
                aria-label={t.nav.searchOpen}
              />
              {query && (
                <button
                  type="button"
                  className="search-clear-btn"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <X size={14} />
                </button>
              )}
            </form>

            {searchFocused && query.trim().length > 0 && (
              <div className="search-dropdown">
                {searchResults.length > 0 ? (
                  <>
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="search-dropdown-item"
                        onClick={() => {
                          setSearchFocused(false);
                          navigate(`/products/${item.slug}`);
                        }}
                      >
                        <img src={item.image} alt={item.name[lang]} />
                        <div className="search-dropdown-info">
                          <div className="search-dropdown-title">{item.name[lang]}</div>
                          <div className="search-dropdown-meta">{item.brand}</div>
                        </div>
                        <span className="search-dropdown-price">
                          {formatPrice(item.basePrice50ml, lang)}
                        </span>
                      </button>
                    ))}
                    <button
                      type="button"
                      className="search-dropdown-footer"
                      onClick={handleSearchSubmit}
                    >
                      {t.nav.searchViewAll} →
                    </button>
                  </>
                ) : (
                  <div className="search-empty-msg">{t.nav.searchNoResults}</div>
                )}
              </div>
            )}
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn mobile-search-trigger"
              aria-label={t.nav.searchOpen}
              onClick={() => {
                setMobileSearchOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
            >
              <Search size={18} />
            </button>

            <div className="lang-switch" role="group" aria-label="Language switch">
              <button
                type="button"
                className={`lang-btn ${lang === 'uz' ? 'active' : ''}`}
                onClick={() => setLang('uz')}
              >
                UZ
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'ru' ? 'active' : ''}`}
                onClick={() => setLang('ru')}
              >
                RU
              </button>
            </div>

            <button
              type="button"
              className="icon-btn header-desktop-action"
              onClick={() => setQrOpen(true)}
              aria-label={t.qr.buttonLabel}
              title={t.qr.buttonLabel}
            >
              <QrCode size={18} />
            </button>

            <button
              type="button"
              className="icon-btn header-desktop-action"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? t.nav.themeDark : t.nav.themeLight}
              title={theme === 'light' ? t.nav.themeDark : t.nav.themeLight}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <Link
              to="/wishlist"
              className="icon-btn header-desktop-action"
              aria-label={t.nav.wishlist}
              title={t.nav.wishlist}
            >
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span className="badge-count">{wishlist.length}</span>
              )}
            </Link>

            <Link
              to="/cart"
              className="icon-btn"
              aria-label={t.nav.cart}
              title={t.nav.cart}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </Link>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label={t.nav.menu}
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setMobileSearchOpen(false);
              }}
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {mobileSearchOpen && (
          <div className="mobile-drawer">
            <form onSubmit={handleSearchSubmit} className="search-input-box">
              <Search size={16} color="var(--text-muted)" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
              />
              {query && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setQuery('')}
                >
                  <X size={14} />
                </button>
              )}
            </form>
            {query.trim().length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="search-dropdown-item"
                      style={{ borderRadius: 10, border: '1px solid var(--border-subtle)' }}
                      onClick={() => {
                        setMobileSearchOpen(false);
                        navigate(`/products/${item.slug}`);
                      }}
                    >
                      <img src={item.image} alt={item.name[lang]} />
                      <div className="search-dropdown-info">
                        <div className="search-dropdown-title">{item.name[lang]}</div>
                        <div className="search-dropdown-meta">{item.brand}</div>
                      </div>
                      <span className="search-dropdown-price">
                        {formatPrice(item.basePrice50ml, lang)}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="search-empty-msg">{t.nav.searchNoResults}</div>
                )}
              </div>
            )}
          </div>
        )}

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <nav className="mobile-drawer-links" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `mobile-drawer-link ${isActive ? 'active' : ''}`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/wishlist"
                className={({ isActive }) =>
                  `mobile-drawer-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.nav.wishlist} ({wishlist.length})
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `mobile-drawer-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.nav.cart} ({cartCount})
              </NavLink>
            </nav>

            <div className="mobile-drawer-tools">
              <button
                type="button"
                className="mobile-drawer-tool-btn"
                onClick={toggleTheme}
              >
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                <span>
                  {theme === 'light' ? t.nav.themeDark : t.nav.themeLight}
                </span>
              </button>

              <button
                type="button"
                className="mobile-drawer-tool-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setQrOpen(true);
                }}
              >
                <QrCode size={16} />
                <span>{t.qr.buttonLabel}</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
