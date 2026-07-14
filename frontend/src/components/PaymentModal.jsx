import React, { useState } from 'react';
import Modal from './Modal';

export default function PaymentModal({ isOpen, onClose, cart, total, onComplete }) {
  const [method, setMethod] = useState('cash'); // cash or qris
  
  const handleComplete = () => {
    alert('Pembayaran Berhasil Disimpan ke Database (Simulasi)');
    onComplete();
  };

  const formatPrice = (price) => {
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Selesaikan Pembayaran">
      <div className="payment-modal">
        <h3>Total Tagihan: {formatPrice(total)}</h3>
        
        <div className="payment-methods">
          <button 
            className={`btn-method ${method === 'cash' ? 'active' : ''}`}
            onClick={() => setMethod('cash')}
          >
            💵 Tunai (Cash)
          </button>
          <button 
            className={`btn-method ${method === 'qris' ? 'active' : ''}`}
            onClick={() => setMethod('qris')}
          >
            📱 QRIS
          </button>
        </div>

        {method === 'qris' && (
          <div className="qris-section">
            <p>Scan barcode ini menggunakan aplikasi m-Banking atau e-Wallet:</p>
            {/* Dummy Barcode using CSS/Emoji */}
            <div className="dummy-barcode">
               <div className="qr-box">
                  <div className="qr-inner">🔳🔲🔳<br/>🔲🔳🔲<br/>🔳🔲🔳</div>
               </div>
            </div>
            
            <div className="qris-summary">
               <strong>Rincian Pesanan:</strong>
               <ul style={{ textAlign: 'left', margin: '10px 0', paddingLeft: '20px' }}>
                 {cart.map(item => (
                   <li key={item.id}>{item.qty}x {item.name}</li>
                 ))}
               </ul>
            </div>
          </div>
        )}
        
        <button className="btn btn-success full-width" onClick={handleComplete} style={{ marginTop: '20px', padding: '15px', fontSize: '16px' }}>
          Konfirmasi Pembayaran
        </button>
      </div>
    </Modal>
  );
}
