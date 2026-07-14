import React from 'react';
import './styles.css';

export default function OrderSidebar({ cart, onUpdateQuantity, onOpenPayment }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const formatPrice = (price) => {
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  return (
    <div className="order-sidebar">
      <h2>Setruk Pesanan</h2>
      
      <div className="receipt-container">
        <h3 className="receipt-title">Sample Orders</h3>
        
        <div className="order-items" style={{ flex: 1, overflowY: 'auto' }}>
          {cart.length === 0 ? (
            <p className="empty-cart">Belum ada pesanan</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="order-item" style={{ flexWrap: 'wrap', gap: '5px' }}>
                <div style={{ display: 'flex', width: '100%', alignItems: 'center' }}>
                  <div className="item-qty">{item.qty}x</div>
                  <div className="item-name" style={{ flex: 1 }}>
                    {item.name}
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{formatPrice(item.price * item.qty)}</div>
                  </div>
                  <div className="item-actions">
                    <button className="qty-btn plus" onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
                    <button className="qty-btn minus" onClick={() => onUpdateQuantity(item.id, -1)}>−</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        <div className="receipt-total">
          <span>Total Pembayaran:</span>
          <h2>{formatPrice(total)}</h2>
        </div>
      </div>

      <div className="sidebar-actions">
        <button className="btn btn-pay" onClick={onOpenPayment} disabled={cart.length === 0}>
          Bayar Sekarang <span className="btn-icon">💳</span>
        </button>
      </div>
    </div>
  );
}
