import React from 'react';
import Modal from './Modal';

export default function DiscountModal({ isOpen, onClose, discounts, onApplyDiscount }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Pilih Diskon">
      <div className="discount-list">
        {discounts.map(d => (
          <button 
            key={d.id} 
            className="discount-btn"
            onClick={() => {
              onApplyDiscount(d.value);
              onClose();
            }}
          >
            {d.name} {d.value > 0 ? `🔥` : ''}
          </button>
        ))}
      </div>
    </Modal>
  );
}
