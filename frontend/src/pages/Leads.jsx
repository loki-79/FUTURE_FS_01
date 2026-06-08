// src/pages/Leads.jsx
import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getLeads, deleteLead } from '../api';
import { useToast } from '../hooks/useToast';
import Toast from '../components/Toast';

const STATUSES = ['', 'New', 'Contacted', 'Qualified', 'Converted', 'Lost'];
const SOURCES = ['', 'Website', 'Referral', 'Social Media', 'Cold Call', 'Email Campaign', 'Other'];

export default function Leads() {
  const [data, setData] = useState({ leads: [], total: 0, pages: 1 });
  const [filters, setFilters] = useState({ status: '', source: '', search: '', page: 1 });
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const { toast, showToast } = useToast();
  const navigate = useNavigate();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getLeads({ ...filters, limit: 10 });
      setData(res);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  function setFilter(key, value) {
    setFilters(p => ({ ...p, [key]: value, page: 1 }));
  }

  async function handleDelete(e, id) {
    e.stopPropagation();
    if (!window.confirm('Delete this lead?')) return;
    setDeleting(id);
    try {
      await deleteLead(id);
      showToast('Lead deleted', 'success');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>All Leads</h2>
          <p>{data.total} leads total</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/leads/new')}>+ Add Lead</button>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="form-input search-input"
            placeholder="Search by name, email, company..."
            value={filters.search}
            onChange={e => setFilter('search', e.target.value)}
          />
        </div>
        <select className="filter-select" value={filters.status} onChange={e => setFilter('status', e.target.value)}>
          {STATUSES.map(s => <option key={s} value={s}>{s || 'All Status'}</option>)}
        </select>
        <select className="filter-select" value={filters.source} onChange={e => setFilter('source', e.target.value)}>
          {SOURCES.map(s => <option key={s} value={s}>{s || 'All Sources'}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Phone</th><th>Source</th><th>Status</th><th>Date</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--ink-4)' }}>Loading...</td></tr>
              ) : data.leads.length === 0 ? (
                <tr><td colSpan={7}>
                  <div className="empty-state">
                    <div className="empty-state-icon">📭</div>
                    <h3>No leads found</h3>
                    <p>Try adjusting your filters or add a new lead.</p>
                  </div>
                </td></tr>
              ) : data.leads.map(lead => (
                <tr key={lead.id} onClick={() => navigate(`/leads/${lead.id}`)}>
                  <td>
                    <strong style={{ display: 'block' }}>{lead.name}</strong>
                    {lead.company && <span style={{ fontSize: '11px', color: 'var(--ink-4)' }}>{lead.company}</span>}
                  </td>
                  <td style={{ color: 'var(--ink-3)' }}>{lead.email}</td>
                  <td style={{ color: 'var(--ink-3)' }}>{lead.phone || '—'}</td>
                  <td>{lead.source}</td>
                  <td><span className={`badge badge-${lead.status}`}>{lead.status}</span></td>
                  <td style={{ color: 'var(--ink-4)', whiteSpace: 'nowrap', fontSize: '12px' }}>
                    {new Date(lead.created_at).toLocaleDateString('en-IN')}
                  </td>
                  <td onClick={e => e.stopPropagation()}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/leads/${lead.id}`)}>View</button>
                      <button className="btn btn-danger btn-sm" disabled={deleting === lead.id} onClick={e => handleDelete(e, lead.id)}>Del</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data.pages > 1 && (
          <div className="pagination" style={{ padding: '1rem' }}>
            <button className="page-btn" disabled={filters.page === 1} onClick={() => setFilters(p => ({ ...p, page: p.page - 1 }))}>‹</button>
            {Array.from({ length: data.pages }, (_, i) => i + 1).map(p => (
              <button key={p} className={`page-btn ${filters.page === p ? 'active' : ''}`} onClick={() => setFilters(prev => ({ ...prev, page: p }))}>{p}</button>
            ))}
            <button className="page-btn" disabled={filters.page === data.pages} onClick={() => setFilters(p => ({ ...p, page: p.page + 1 }))}>›</button>
          </div>
        )}
      </div>
      <Toast toast={toast} />
    </div>
  );
}
