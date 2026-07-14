import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../utils/api';

export default function AdminReportModal({ isOpen, onClose }) {
  const [filter, setFilter] = useState('Mingguan');
  const [chartData, setChartData] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    if (isOpen) {
      fetchReports();
    }
  }, [isOpen, filter]);

  const fetchReports = async () => {
    try {
      const [salesRes, leadRes] = await Promise.all([
        api.get('/reports/sales'),
        api.get('/reports/leaderboard')
      ]);
      setChartData(salesRes.data);
      setLeaderboard(leadRes.data);
    } catch (error) {
      console.error('Failed to fetch reports');
    }
  };

  const getRankBadge = (index) => {
    if (index === 0) return { text: '🏆 Best Seller', color: '#fbbf24', bg: '#fef3c7' };
    if (index === 1) return { text: '🥈 Runner Up', color: '#94a3b8', bg: '#f1f5f9' };
    if (index === 2) return { text: '🥉 Rekomendasi 3', color: '#b45309', bg: '#fef3c7' };
    return null;
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Laporan Penjualan">
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h4 style={{ margin: 0 }}>Grafik Pendapatan</h4>
        <select className="form-input" style={{ width: '150px', marginBottom: 0 }} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="Mingguan">7 Hari Terakhir</option>
          {/* Untuk demonstrasi, kita pakai 7 hari terakhir dari backend. Dropdown bisa di-extend jika backend logic lebih kompleks */}
        </select>
      </div>
      
      <div style={{ width: '100%', height: '250px', marginBottom: '30px', background: '#f8fafc', padding: '10px', borderRadius: '12px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis 
              axisLine={false} 
              tickLine={false}
              tickFormatter={(value) => `Rp${value / 1000}k`}
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              formatter={(value) => [`Rp ${value.toLocaleString('id-ID')}`, 'Pendapatan']}
            />
            <Bar dataKey="sales" fill="var(--color-primary)" radius={[4, 4, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h4>Peringkat Menu (Leaderboard)</h4>
      <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '15px' }}>Berdasarkan total pesanan langsung dari database.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {leaderboard.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>Belum ada data penjualan.</p> : null}
        {leaderboard.map((item, index) => {
          const badge = getRankBadge(index);
          return (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: badge ? badge.bg : '#f1f5f9', color: badge ? badge.color : '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {index + 1}
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '15px' }}>{item.name}</strong>
                  {badge && <span style={{ fontSize: '11px', fontWeight: 'bold', color: badge.color }}>{badge.text}</span>}
                </div>
              </div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                {item.total_sold} <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>terjual</span>
              </div>
            </div>
          );
        })}
      </div>
      
    </Modal>
  );
}
