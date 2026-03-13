import React, { useState } from 'react';
import { ShoppingCart, Star, Eye, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import QuoteModal from './QuoteModal';
import { resolveMediaUrl } from '../services/api';
import './ProductCard.css';

const FALLBACK_IMAGES = {
  'electricite': 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&q=80',
  'reseau': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&q=80',
  'securite': 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=500&q=80',
  'default': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80',
};

export default function ProductCard({ product }) {
  const [showQuote, setShowQuote] = useState(false);
  const { user } = useAuth();

  const imgSrc = resolveMediaUrl(product.image_url) ||
    FALLBACK_IMAGES[product.category?.slug] ||
    FALLBACK_IMAGES['default'];

  return (
    <>
      <div className="product-card">
        <div className="product-card-img">
          <img src={imgSrc} alt={product.name} loading="lazy" />
          <div className="product-card-img-overlay" />
          {product.is_featured && (
            <span className="product-card-badge">
              <Zap size={10} /> Vedette
            </span>
          )}
          <button className="product-card-quick" onClick={() => setShowQuote(true)} title="Demander un devis">
            <ShoppingCart size={16} />
          </button>
        </div>

        <div className="product-card-body">
          {product.brand && (
            <span className="product-card-brand">{product.brand.name}</span>
          )}
          <h3 className="product-card-name">{product.name}</h3>
          {product.description && (
            <p className="product-card-desc">{product.description.substring(0, 80)}...</p>
          )}
          <div className="product-card-footer">
            <div className="product-card-price">
              {product.price ? (
                <>
                  <span className="price-amount">{Number(product.price).toLocaleString('fr-FR')}</span>
                  <span className="price-currency"> FCFA</span>
                </>
              ) : (
                <span className="price-on-request">Sur devis</span>
              )}
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => setShowQuote(true)}>
              Devis
            </button>
          </div>
        </div>
      </div>

      {showQuote && (
        <QuoteModal
          product={product}
          onClose={() => setShowQuote(false)}
        />
      )}
    </>
  );
}
