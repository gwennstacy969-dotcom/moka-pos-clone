import React, { useState } from 'react';
import Modal from './Modal';
import api from '../utils/api';

export default function AdminDiscountModal({ isOpen, onClose, discounts }) {
  const [newDiscount, setNewDiscount] = useState({ name: '', percentage_value: '' });

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newDiscount.name || !newDiscount.percentage_value) return;
    
    try {
      await api.post('/discounts', {
        name: newDiscount.name,
        percentage_value: parseInt(newDiscount.percentage_value)
      });
      setNewDiscount({ name: '', percentage_value: '' });
      alert('Diskon berhasil ditambahkan!');
      onClose(); // Trigger fetch
    } catch (error) {
      alert('Gagal menambahkan diskon');
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Yakin hapus diskon ini?')) {
      try {
        await api.delete(`/discounts/${id}`);
        alert('Diskon dihapus');
        onClose();
      } catch (error) {
        alert('Gagal menghapus diskon');
      }
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Kelola Daftar Diskon">
      <form onSubmit={handleAdd} style={{ marginBottom: '20px', padding: '15px', background: '#f8fafc', borderRadius: '8px' }}>
        <h4 style={{ marginBottom: '10px' }}>Buat Diskon Baru</h4>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input type="text" placeholder="Nama Event (Misal: Promo Akhir Tahun)" className="form-input" style={{ flex: 2, marginBottom: 0 }} value={newDiscount.name} onChange={e => setNewDiscount({...newDiscount, name: e.target.value})} required />
          <input type="number" placeholder="Persen (%)" className="form-input" style={{ flex: 1, marginBottom: 0 }} value={newDiscount.percentage_value} onChange={e => setNewDiscount({...newDiscount, percentage_value: e.target.value})} required />
          <button type="submit" className="btn btn-primary" style={{ marginBottom: 0 }}>Buat</button>
        </div>
      </form>

      <h4>Diskon Aktif</h4>
      <div>
        {discounts.map(d => (
          <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee', alignItems: 'center' }}>
            <div>
              <strong>{d.name}</strong> <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>{d.percentage_value}%</span>
            </div>
            <button className="btn btn-danger" style={{ padding: '6px 12px', width: 'auto' }} onClick={() => handleDelete(d.id)}>Hapus</button>
          </div>
        ))}
      </div>
    </Modal>
  );
}
