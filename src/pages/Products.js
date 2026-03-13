import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { products as productsAPI, categories as categoriesAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Products.css';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');

  useEffect(() => {
    categoriesAPI.list()
      .then(res => setCategories(res.data))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    setError('');
    const params = {};
    if (activeCategory !== 'all') params.category = activeCategory;
    if (search) params.search = search;
    productsAPI.list(params)
      .then(res => setAllProducts(res.data))
      .catch(() => {
        setAllProducts([]);
        setError('Impossible de charger le catalogue. Vérifiez que le backend est démarré.');
      })
      .finally(() => setLoading(false));
  }, [activeCategory, search]);

  const handleCategoryChange = (slug) => {
    setActiveCategory(slug);
    setSearchParams(slug !== 'all' ? { category: slug } : {});
  };

  return (
    <div className="products-page page-wrapper">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Catalogue Produits</h1>
            <p className="page-subtitle">{allProducts.length} articles disponibles</p>
          </div>
        </div>

        <div className="search-bar">
          <Search size={18} className="search-bar-icon" />
          <input
            type="text"
            className="search-bar-input"
            placeholder="Rechercher des produits industriels..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="icon-btn" onClick={() => setSearch('')}><X size={16} /></button>
          )}
        </div>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('all')}>
            Tous
          </button>
          {categories.map(cat => (
            <button
              key={cat.slug}
              className={`filter-tab ${activeCategory === cat.slug ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat.slug)}>
              {cat.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="products-grid-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 320 }} />
            ))}
          </div>
        ) : error ? (
          <div className="empty-state">
            <Search size={48} />
            <h3>Erreur</h3>
            <p>{error}</p>
          </div>
        ) : allProducts.length === 0 ? (
          <div className="empty-state">
            <Search size={48} />
            <h3>Aucun produit trouvé</h3>
            <p>Essayez d'autres termes ou catégories</p>
          </div>
        ) : (
          <div className="products-grid-2">
            {allProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}

