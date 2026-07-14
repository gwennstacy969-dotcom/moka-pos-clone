import React, { useState } from 'react';
import Modal from './Modal';
import api from '../utils/api';

export default function AdminMenuModal({ isOpen, onClose, menus, onRefresh }) {
  const [newMenu, setNewMenu] = useState({ name: '', price: '', category: 'Coffee', icon: '☕' });
  const [imageFile, setImageFile] = useState(null);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newMenu.name || !newMenu.price) return;
    
    try {
      const formData = new FormData();
      formData.append('name', newMenu.name);
      formData.append('price', newMenu.price);
      formData.append('category', newMenu.category);
      formData.append('icon', newMenu.icon);
      if (imageFile) {
        formData.append('image', imageFile);
      }

      await api.post('/menus', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setNewMenu({ name: '', price: '', category: 'Coffee', icon: '☕' });
      setImageFile(null);
      alert('Menu berhasil ditambahkan!');
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error(error);
      alert('Gagal menambahkan menu');
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Yakin ingin menghapus menu ini?')) {
      try {
        await api.delete(`/menus/${id}`);
        alert('Menu dihapus');
        if (onRefresh) onRefresh();
      } catch (error) {
        alert('Gagal menghapus menu');
      }
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Kelola Menu & Harga">
      <form onSubmit={handleAdd} style={{ marginBottom: '20px', padding: '15px', background: '#f8fafc', borderRadius: '8px' }}>
        <h4 style={{ marginBottom: '10px' }}>Tambah Menu Baru</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input type="text" placeholder="Nama Menu" className="form-input" value={newMenu.name} onChange={e => setNewMenu({...newMenu, name: e.target.value})} required />
          <input type="number" placeholder="Harga (Rp)" className="form-input" value={newMenu.price} onChange={e => setNewMenu({...newMenu, price: e.target.value})} required />
          
          <select className="form-input" value={newMenu.category} onChange={e => setNewMenu({...newMenu, category: e.target.value})}>
            <option value="Coffee">Coffee</option>
            <option value="Non-Coffee">Non-Coffee</option>
            <option value="Food & Snacks">Food & Snacks</option>
          </select>
          
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <label style={{ fontSize: '14px', flex: 1 }}>Atau Upload Foto Produk:</label>
            <input type="file" accept="image/*" onChange={handleImageChange} style={{ flex: 2 }} />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Tambah Menu</button>
        </div>
      </form>

      <h4>Daftar Menu Saat Ini</h4>
      <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {menus.map(m => (
          <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #eee', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', overflow: 'hidden', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
                {m.image ? <img src={m.image} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : m.icon}
              </div>
              <div>
                <strong style={{ fontSize: '15px' }}>{m.name}</strong>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Rp {m.price.toLocaleString('id-ID')}</div>
              </div>
            </div>
            <button className="btn btn-danger" style={{ padding: '6px 12px', width: 'auto', fontSize: '13px' }} onClick={() => handleDelete(m.id)}>Hapus</button>
          </div>
        ))}
      </div>
    </Modal>
  );
}
