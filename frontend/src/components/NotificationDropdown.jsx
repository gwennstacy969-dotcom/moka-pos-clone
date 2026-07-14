import React, { useState } from 'react';
import Modal from './Modal';
import api from '../utils/api';

export default function NotificationDropdown({ isOpen, onClose, user, notifications, setNotifications }) {
  const [replyText, setReplyText] = useState('');
  const [replyTo, setReplyTo] = useState(null); // id of message being replied to

  if (!user) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Notifikasi">
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>
          Anda belum login. Silakan login kasir/admin untuk melihat pesan.
        </div>
      </Modal>
    );
  }

  // Filter notifications based on role
  const filteredNotifs = notifications.filter(n => {
    if (user.role === 'admin') {
      return n.recipient === 'Admin';
    } else {
      return !n.recipient || n.recipient === 'Semua Kasir' || n.recipient === user.name;
    }
  });

  const handleReply = async (e, targetSender) => {
    e.preventDefault();
    if (!replyText) return;

    try {
      await api.post('/notifications', { 
        recipient: user.role === 'admin' ? targetSender : 'Admin', 
        message: replyText 
      });
      setReplyText('');
      setReplyTo(null);
      // Let user refresh naturally or call fetch from App.
      // Easiest is alert for now.
      alert('Balasan berhasil dikirim. Tutup dan buka lagi untuk melihat chat terbaru (bisa ditambah polling kedepannya).');
      onClose();
    } catch (error) {
      alert('Gagal mengirim balasan');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={user.role === 'admin' ? "Kotak Masuk Admin" : "Notifikasi Kasir"}>
      <div className="notif-list">
        {filteredNotifs.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Belum ada pesan masuk.</p>
        ) : (
          filteredNotifs.map(n => (
            <div key={n.id} className="notif-item">
              <div className="notif-header">
                <strong>Dari: {n.sender}</strong>
                <span>{n.time}</span>
              </div>
              <p>{n.message}</p>
              
              {replyTo === n.id ? (
                <form onSubmit={(e) => handleReply(e, n.sender)} style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
                  <input 
                    type="text" 
                    className="form-input" 
                    style={{ flex: 1, padding: '8px' }} 
                    placeholder="Ketik balasan..." 
                    value={replyText} 
                    onChange={e => setReplyText(e.target.value)} 
                    autoFocus
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: '8px 12px' }}>Kirim</button>
                  <button type="button" className="btn btn-secondary" style={{ padding: '8px 12px', marginBottom: 0 }} onClick={() => setReplyTo(null)}>X</button>
                </form>
              ) : (
                <button 
                  style={{ background: 'transparent', border: 'none', color: 'var(--color-primary)', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px', padding: 0 }}
                  onClick={() => setReplyTo(n.id)}
                >
                  ↩ Balas
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </Modal>
  );
}
