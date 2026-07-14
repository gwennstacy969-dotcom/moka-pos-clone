import React from 'react';
import './styles.css';

export default function MenuItemCard({ item, onAddToCart }) {
  const getCategoryColor = (category) => {
    switch (category) {
      case 'Coffee': return 'var(--color-coffee)';
      case 'Non-Coffee': return 'var(--color-noncoffee)';
      case 'Food & Snacks': return 'var(--color-food)';
      default: return '#ccc';
    }
  };

  const formatPrice = (price) => {
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  return (
    <div className="menu-card" onClick={() => onAddToCart(item)} style={{ cursor: 'pointer' }}>
      <div className="card-top" style={{ backgroundColor: getCategoryColor(item.category) }}>
        {item.image ? (
          <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div className="item-icon-large">{item.icon}</div>
        )}
      </div>
      <div className="card-bottom">
        <div className="item-info">
          <h3>{item.name}</h3>
          <p>{formatPrice(item.price)}</p>
        </div>
        <button className="btn btn-add" onClick={(e) => {
          e.stopPropagation(); // Prevent double triggering
          onAddToCart(item);
        }}>
          Tambah
        </button>
      </div>
    </div>
  );
}
