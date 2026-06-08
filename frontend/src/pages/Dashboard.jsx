// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStats } from '../api';

const STATUS_COLORS = { New: 'var(--blue)', Contacted: 'var(--amber)', Qualified: 'var(--purple)', Converted: 'var(--green)', Lost: 'var(--red)' };
const STATUS_BG = { New: 'var(--blue-light)', Contacted: 'var(--amber-light)', Qualified: 'var(--purple-light)', Converted: 'var(--green-light)', Lost: 'var(--red-light)' };

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getStats().then(setStats).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">⏳ Loading dashboard...</div>;
  if (!stats) return null;

  const statCards = [
    { label: 'Total Leads', value: stats.total, icon: '👥', bg: 'var(--blue-light)', color: 'var(--blue)' },
    { label: 'Converted', value: stats.by_status?.Converted || 0, icon: '✅', bg: 'var(--green-light)', color: 'var(--green)' },
    { label: 'New This Week', value: stats.by_status?.New || 0, icon: '🆕', bg: 'var(--purple-light)', color: 'var(--purple)' },
    { label: 'Lost', value: stats.by_status?.Lost || 0, icon: '❌', bg: 'var(--red-light)', color: 'var(--red)' },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p>Overview of your lead pipeline</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/leads/new')}>+ Add Lead</button>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {statCards.map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-card-top">
              <div className="stat-icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            </div>
            <div className="stat-num" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
        {/* By Status */}
        <div className="card">
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '14px', marginBottom: '1rem' }}>Leads by Status</div>
          {Object.entries(stats.by_status || {}).map(([status, count]) => (
            <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <span className={`badge badge-${status}`}>{status}</span>
              <div style={{ flex: 1, height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${(count / stats.total) * 100}%`, height: '100%', background: STATUS_COLORS[status], borderRadius: '3px', transition: 'width 0.5s' }} />
              </div>
              <span style={{ fontSize: '13px', fontWeight: 600, minWidth: '24px', textAlign: 'right' }}>{count}</span>
            </div>
          ))}
        </div>

        {/* By Source */}
        <div className="card">
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '14px', marginBottom: '1rem' }}>Leads by Source</div>
          {Object.entries(stats.by_source || {}).map(([source, count]) => (
            <div key={source} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '13px' }}>
              <span style={{ color: 'var(--ink-2)', fontWeight: 500 }}>{source}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, color: 'var(--blue)' }}>{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Leads */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '14px' }}>Recent Leads</div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/leads')}>View all →</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Source</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {stats.recent_leads?.map(lead => (
                <tr key={lead.id} onClick={() => navigate(`/leads/${lead.id}`)}>
                  <td><strong>{lead.name}</strong>{lead.company && <div style={{ fontSize: '11px', color: 'var(--ink-4)', marginTop: '2px' }}>{lead.company}</div>}</td>
                  <td style={{ color: 'var(--ink-3)' }}>{lead.email}</td>
                  <td>{lead.source}</td>
                  <td><span className={`badge badge-${lead.status}`}>{lead.status}</span></td>
                  <td style={{ color: 'var(--ink-4)', whiteSpace: 'nowrap' }}>{new Date(lead.created_at).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
