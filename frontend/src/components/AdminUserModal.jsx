import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import api from '../utils/api';

export default function AdminUserModal({ isOpen, onClose }) {
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  
  // New Kasir state
  const [newKasir, setNewKasir] = useState({ username: '', password: '', full_name: '' });

  useEffect(() => {
    if (isOpen) {
      fetchUsers();
    }
  }, [isOpen]);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (error) {
      console.error('Failed to fetch users', error);
    }
  };

  const handleChangePassword = async (id) => {
    if (!newPassword) return;
    try {
      await api.put(`/users/${id}/password`, { newPassword });
      alert('Password berhasil diubah!');
      setEditingUserId(null);
      setNewPassword('');
    } catch (error) {
      alert('Gagal mengubah password');
    }
  };

  const handleAddKasir = async (e) => {
    e.preventDefault();
    try {
      await api.post('/users', { ...newKasir, role: 'kasir' });
      alert('Kasir baru berhasil ditambahkan!');
      setNewKasir({ username: '', password: '', full_name: '' });
      fetchUsers();
    } catch (error) {
      alert('Gagal menambahkan kasir (Mungkin username sudah ada)');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Kelola Akses & Password">
      <p style={{ color: 'var(--text-muted)', marginBottom: '15px' }}>
        Sebagai admin, Anda dapat menambah Kasir baru serta mereset/mengganti password semua pengguna.
      </p>

      {/* Form Tambah Kasir */}
      <form onSubmit={handleAddKasir} style={{ marginBottom: '20px', padding: '15px', background: '#f8fafc', borderRadius: '8px' }}>
        <h4 style={{ marginBottom: '10px' }}>Tambah Kasir Baru</h4>
        <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
          <input 
            type="text" placeholder="Nama Lengkap (Misal: Siti)" className="form-input" style={{ width: '100%', marginBottom: 0 }} 
            value={newKasir.full_name} onChange={e => setNewKasir({...newKasir, full_name: e.target.value})} required 
          />
          <input 
            type="text" placeholder="Username (Misal: siti123)" className="form-input" style={{ width: '100%', marginBottom: 0 }} 
            value={newKasir.username} onChange={e => setNewKasir({...newKasir, username: e.target.value})} required 
          />
          <input 
            type="password" placeholder="PIN/Password" className="form-input" style={{ width: '100%', marginBottom: 0 }} 
            value={newKasir.password} onChange={e => setNewKasir({...newKasir, password: e.target.value})} required 
          />
          <button type="submit" className="btn btn-primary" style={{ marginTop: '5px' }}>Daftarkan Kasir</button>
        </div>
      </form>

      <h4>Daftar Pengguna</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '250px', overflowY: 'auto' }}>
        {users.map(u => (
          <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '15px' }}>{u.full_name} (@{u.username})</strong>
              <span className="role-badge" style={{ marginTop: '5px', display: 'inline-block' }}>{u.role.toUpperCase()}</span>
            </div>
            
            {editingUserId === u.id ? (
              <div style={{ display: 'flex', gap: '5px' }}>
                <input 
                  type="password" 
                  placeholder="PIN/Pass Baru" 
                  className="form-input" 
                  style={{ width: '120px', marginBottom: 0 }} 
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  autoFocus
                />
                <button className="btn btn-primary" style={{ padding: '6px 12px', marginBottom: 0 }} onClick={() => handleChangePassword(u.id)}>Simpan</button>
                <button className="btn btn-secondary" style={{ padding: '6px 12px', marginBottom: 0 }} onClick={() => { setEditingUserId(null); setNewPassword(''); }}>Batal</button>
              </div>
            ) : (
              <button className="btn btn-secondary" style={{ width: 'auto', padding: '6px 12px', marginBottom: 0 }} onClick={() => setEditingUserId(u.id)}>
                Ubah Password
              </button>
            )}
          </div>
        ))}
      </div>
    </Modal>
  );
}
