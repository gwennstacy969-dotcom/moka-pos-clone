import React, { useState } from 'react';
import Modal from './Modal';

export default function ProfileModal({ isOpen, onClose, user, onLogin, onLogout }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [loginType, setLoginType] = useState(null); // 'kasir' | 'admin' | null

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginType === 'admin') {
      onLogin({ role: 'admin', name: 'admin', password });
    } else {
      onLogin({ role: 'kasir', name: username || 'kasir', password });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={() => { setLoginType(null); onClose(); }} title={user ? 'Profil Pengguna' : 'Login'}>
      {!user ? (
        !loginType ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Silakan pilih akses login Anda:</p>
            <button className="btn btn-primary" onClick={() => setLoginType('kasir')}>🧑‍🍳 Login sebagai Kasir</button>
            <button className="btn btn-secondary" onClick={() => setLoginType('admin')}>👨‍💼 Login sebagai Admin</button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="login-form">
            <h4 style={{ textAlign: 'center', marginBottom: '10px' }}>
              {loginType === 'admin' ? 'Login Admin Pusat' : 'Login Kasir'}
            </h4>
            
            {loginType === 'kasir' ? (
              <>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Masukkan username dan PIN/Password Anda.</p>
                <input 
                  type="text" 
                  placeholder="Username Kasir (Misal: ayu)" 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)} 
                  className="form-input" 
                  required
                />
                <input 
                  type="password" 
                  placeholder="PIN/Password Kasir" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="form-input" 
                  required
                />
              </>
            ) : (
              <>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Masukkan PIN keamanan Admin.</p>
                <input 
                  type="password" 
                  placeholder="PIN Admin (Bebas untuk tes)" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="form-input" 
                  required
                />
              </>
            )}
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button type="button" className="btn btn-secondary" style={{ flex: 1, marginBottom: 0 }} onClick={() => setLoginType(null)}>Kembali</button>
              <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>Login Masuk</button>
            </div>
          </form>
        )
      ) : (
        <div className="profile-info">
          <div className="profile-avatar">👤</div>
          <h3>{user.name}</h3>
          <p className="role-badge">{user.role}</p>
          
          <button className="btn btn-danger" onClick={onLogout} style={{ marginTop: '20px' }}>
            Logout
          </button>
        </div>
      )}
    </Modal>
  );
}
