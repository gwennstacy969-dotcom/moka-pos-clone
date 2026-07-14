import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import api from '../utils/api';

export default function AdminChatModal({ isOpen, onClose }) {
  const [recipient, setRecipient] = useState('Semua Kasir');
  const [message, setMessage] = useState('');
  const [kasirList, setKasirList] = useState([]);

  useEffect(() => {
    if (isOpen) {
      fetchUsers();
    }
  }, [isOpen]);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      // Filter only kasir
      const kasirs = res.data.filter(u => u.role === 'kasir');
      setKasirList(kasirs);
    } catch (error) {
      console.error('Failed to fetch kasirs', error);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message) return;

    try {
      await api.post('/notifications', { recipient, message });
      setMessage('');
      alert(`Pesan berhasil dikirim ke ${recipient}!`);
      onClose(); // Trigger fetch
    } catch (error) {
      alert('Gagal mengirim pesan');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Kirim Pesan (Notifikasi)">
      <form onSubmit={handleSend}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Kirim Kepada:</label>
          <select className="form-input" value={recipient} onChange={e => setRecipient(e.target.value)}>
            <option value="Semua Kasir">Semua Kasir (Broadcast)</option>
            {kasirList.map(k => (
              <option key={k.id} value={k.full_name}>{k.full_name}</option>
            ))}
          </select>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Pesan:</label>
          <textarea 
            className="form-input" 
            style={{ height: '80px', resize: 'vertical' }}
            placeholder="Ketik instruksi atau pengumuman di sini..."
            value={message}
            onChange={e => setMessage(e.target.value)}
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary">Kirim Notifikasi</button>
      </form>
    </Modal>
  );
}
