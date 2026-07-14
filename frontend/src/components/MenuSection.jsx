import React from 'react';
import MenuItemCard from './MenuItemCard';
import './styles.css';

export default function MenuSection({ menus, onAddToCart }) {
  return (
    <div className="menu-section">
      <div className="menu-header">
        <h2>Daftar Menu</h2>
      </div>
      <div className="menu-grid">
        {menus.map(item => (
          <MenuItemCard key={item.id} item={item} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}
