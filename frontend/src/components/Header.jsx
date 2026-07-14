import React from 'react';
import './styles.css';

export default function Header({ onOpenSettings, onOpenProfile, user }) {
  return (
    <header className="header-container">
      <div className="header-left">
        <div className="logo-icon">🗂️</div>
        <h1>Caffe Banyu Biru Gank</h1>
      </div>
      
      <div className="header-center">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Cari Menu..." />
        </div>
      </div>
      
      <div className="header-right">
        {user?.role === 'admin' && (
          <button className="icon-btn" onClick={onOpenSettings}>⚙️</button>
        )}
        <div className="profile-icon" onClick={onOpenProfile}>
          {user ? '👤' : '👨‍💼'}
        </div>
      </div>
    </header>
  );
}
