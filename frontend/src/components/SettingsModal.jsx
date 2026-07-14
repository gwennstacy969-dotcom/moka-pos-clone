import React from 'react';
import Modal from './Modal';

export default function SettingsModal({ isOpen, onClose, user, onOpenAdminMenu, onOpenAdminReport, onOpenAdminUser }) {
  if (!user) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Pengaturan Sistem">
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>
          Silakan login sebagai Admin untuk mengakses menu ini.
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Pengaturan Sistem">
      {user.role === 'admin' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <button className="btn btn-primary" onClick={() => { onClose(); onOpenAdminMenu(); }}>📝 Kelola Menu & Harga</button>
          <button className="btn btn-secondary" onClick={() => { onClose(); onOpenAdminReport(); }}>📊 Lihat Laporan Penjualan</button>
          <button className="btn btn-secondary" style={{ background: '#475569', color: '#fff' }} onClick={() => { onClose(); onOpenAdminUser(); }}>🔐 Kelola Akses & Password</button>
        </div>
      ) : (
        <div style={{ textAlign: 'center', color: 'red', margin: '20px' }}>
          Halaman Pengaturan hanya dapat diakses oleh Admin.
        </div>
      )}
    </Modal>
  );
}
