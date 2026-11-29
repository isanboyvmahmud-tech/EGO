import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, PERFUMES } from '../data/perfumes';
import { CategorySlug, GenderTarget } from '../types';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const ProductsPage: React.FC = () => {
  const { lang, t } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = (searchParams.get('category') as CategorySlug | null) ?? 'all';
  const initialSearch = searchParams.get('q') ?? '';

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(
    initialCategory
  );
  const [selectedGender, setSelectedGender] = useState<GenderTarget | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Keep URL query synchronized when user navigates via category links or header search
  React.useEffect(() => {
    const catParam = (searchParams.get('category') as CategorySlug | null) ?? 'all';
    const qParam = searchParams.get('q') ?? '';
    setSelectedCategory(catParam);
    setSearchQuery(qParam);
  }, [searchParams]);

  const handleCategoryChange = (cat: CategorySlug | 'all') => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedGender('all');
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PERFUMES.filter((product) => {
      const matchesCat =
        selectedCategory === 'all' ||
        product.category === selectedCategory ||
        product.tags.includes(selectedCategory);

      const matchesGender =
        selectedGender === 'all' || product.gender === selectedGender;

      if (!matchesCat || !matchesGender) return false;

      if (!q) return true;
      const searchable = [
        product.name.uz,
        product.name.ru,
        product.brand,
        product.shortDesc.uz,
        product.shortDesc.ru,
        ...product.notes.top.flatMap((n) => [n.uz, n.ru]),
        ...product.notes.heart.flatMap((n) => [n.uz, n.ru]),
        ...product.notes.base.flatMap((n) => [n.uz, n.ru]),
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(q);
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.basePrice50ml - b.basePrice50ml);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.basePrice50ml - a.basePrice50ml);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    } else {
      sorted.sort((a, b) => Number(b.isTop8) - Number(a.isTop8));
    }

    return sorted;
  }, [selectedCategory, selectedGender, searchQuery, sortBy]);

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t.productsPage.eyebrow}</span>
          <h1 className="page-title">{t.productsPage.title}</h1>
          <p className="section-subtitle">{t.productsPage.subtitle}</p>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: 38 }}>
        <div className="container">
          <div className="catalog-toolbar">
            {/* Category filter pills */}
            <div className="filter-pills-row">
              <button
                type="button"
                className={`filter-pill ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                {t.productsPage.allCategories} ({PERFUMES.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  className={`filter-pill ${
                    selectedCategory === cat.slug ? 'active' : ''
                  }`}
                  onClick={() => handleCategoryChange(cat.slug)}
                >
                  {cat.name[lang]}
                </button>
              ))}
            </div>

            {/* Search, gender, sort bar */}
            <div className="catalog-controls-bar">
              <div className="catalog-search-inline">
                <Search size={16} color="var(--text-muted)" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={t.nav.searchPlaceholder}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={() => handleSearchChange('')}
                    aria-label={t.productsPage.clearSearch}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <div className="filter-pills-row">
                {(['all', 'women', 'men', 'unisex'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`filter-pill ${selectedGender === g ? 'active' : ''}`}
                    style={{ padding: '6px 13px', fontSize: '0.8rem' }}
                    onClick={() => setSelectedGender(g)}
                  >
                    {g === 'all'
                      ? t.productsPage.allGenders
                      : t.product.genderLabels[g]}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  <strong>{filteredProducts.length}</strong> {t.productsPage.resultsCount}
                </span>

                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label={t.productsPage.sortLabel}
                >
                  <option value="featured">{t.productsPage.sortFeatured}</option>
                  <option value="price-asc">{t.productsPage.sortPriceAsc}</option>
                  <option value="price-desc">{t.productsPage.sortPriceDesc}</option>
                  <option value="rating">{t.productsPage.sortRating}</option>
                </select>
              </div>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon-wrap">
                <Sparkles size={28} />
              </div>
              <h2 className="section-title" style={{ fontSize: '1.8rem' }}>
                {t.productsPage.emptyTitle}
              </h2>
              <p
                className="section-subtitle"
                style={{ marginInline: 'auto', marginBottom: 22 }}
              >
                {t.productsPage.emptyDesc}
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={resetAllFilters}
              >
                <RotateCcw size={16} />
                <span>{t.productsPage.resetFilters}</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
