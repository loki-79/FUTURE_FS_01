// src/pages/LeadDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getLead, updateLead, deleteLead, addNote, deleteNote, addFollowUp, toggleFollowUp } from '../api';
import LeadForm from '../components/LeadForm';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';

const STATUSES = ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'];

function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast, showToast } = useToast();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [fuForm, setFuForm] = useState({ date: '', note: '' });
  const [showFuForm, setShowFuForm] = useState(false);

  useEffect(() => { load(); }, [id]);

  async function load() {
    setLoading(true);
    try { setLead(await getLead(id)); }
    catch { showToast('Lead not found', 'error'); navigate('/leads'); }
    finally { setLoading(false); }
  }

  async function handleUpdate(form) {
    setSaving(true);
    try {
      setLead(await updateLead(id, form));
      setEditing(false);
      showToast('Lead updated', 'success');
    } catch (err) { showToast(err.message, 'error'); }
    finally { setSaving(false); }
  }

  async function handleStatusChange(e) {
    try { setLead(await updateLead(id, { status: e.target.value })); showToast('Status updated', 'success'); }
    catch (err) { showToast(err.message, 'error'); }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this lead permanently?')) return;
    try { await deleteLead(id); navigate('/leads'); }
    catch (err) { showToast(err.message, 'error'); }
  }

  async function handleAddNote(e) {
    e.preventDefault();
    if (!noteText.trim()) return;
    try { setLead(await addNote(id, noteText)); setNoteText(''); showToast('Note added', 'success'); }
    catch (err) { showToast(err.message, 'error'); }
  }

  async function handleDeleteNote(noteId) {
    try { setLead(await deleteNote(id, noteId)); showToast('Note deleted', 'success'); }
    catch (err) { showToast(err.message, 'error'); }
  }

  async function handleAddFu(e) {
    e.preventDefault();
    if (!fuForm.date || !fuForm.note.trim()) return;
    try { setLead(await addFollowUp(id, fuForm)); setFuForm({ date: '', note: '' }); setShowFuForm(false); showToast('Follow-up added', 'success'); }
    catch (err) { showToast(err.message, 'error'); }
  }

  async function handleToggleFu(fuId) {
    try { setLead(await toggleFollowUp(id, fuId)); }
    catch (err) { showToast(err.message, 'error'); }
  }

  if (loading) return <div className="loading">⏳ Loading lead...</div>;
  if (!lead) return null;

  return (
    <div>
      <button className="back-btn" onClick={() => navigate('/leads')}>← Back to Leads</button>

      {/* Header */}
      <div className="page-header">
        <div>
          <h2>{lead.name}</h2>
          <p>{lead.email} {lead.company && `· ${lead.company}`}</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <select className="status-select" value={lead.status} onChange={handleStatusChange}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-ghost btn-sm" onClick={() => setEditing(!editing)}>
            {editing ? 'Cancel Edit' : '✏️ Edit'}
          </button>
          <button className="btn btn-danger btn-sm" onClick={handleDelete}>🗑 Delete</button>
        </div>
      </div>

      {editing ? (
        <div className="card" style={{ marginBottom: '16px', maxWidth: '640px' }}>
          <LeadForm initial={lead} onSubmit={handleUpdate} onCancel={() => setEditing(false)} loading={saving} />
        </div>
      ) : (
        <div className="detail-grid">
          {/* Left column */}
          <div>
            {/* Details */}
            <div className="detail-card">
              <div className="detail-section-title">Lead Details</div>
              {[
                ['Name', lead.name], ['Email', lead.email],
                ['Phone', lead.phone || '—'], ['Company', lead.company || '—'],
                ['Source', lead.source], ['Status', lead.status],
                ['Message', lead.message || '—'],
                ['Created', fmtDate(lead.created_at)],
              ].map(([label, val]) => (
                <div className="detail-row" key={label}>
                  <span className="detail-label">{label}</span>
                  <span className="detail-val">
                    {label === 'Status' ? <span className={`badge badge-${val}`}>{val}</span> : val}
                  </span>
                </div>
              ))}
            </div>

            {/* Notes */}
            <div className="detail-card">
              <div className="detail-section-title">Notes ({lead.notes.length})</div>
              {lead.notes.length === 0 && (
                <p style={{ fontSize: '13px', color: 'var(--ink-4)', marginBottom: '1rem' }}>No notes yet. Add one below.</p>
              )}
              {lead.notes.map(n => (
                <div className="note-item" key={n.id}>
                  <div>{n.text}</div>
                  <div className="note-meta">{n.added_by} · {fmtDate(n.created_at)}</div>
                  <button className="note-delete" onClick={() => handleDeleteNote(n.id)} title="Delete note">✕</button>
                </div>
              ))}
              <form onSubmit={handleAddNote} style={{ display: 'flex', gap: '8px', marginTop: '0.75rem' }}>
                <input className="form-input" placeholder="Add a note..." value={noteText} onChange={e => setNoteText(e.target.value)} style={{ flex: 1 }} />
                <button type="submit" className="btn btn-primary btn-sm">Add</button>
              </form>
            </div>
          </div>

          {/* Right column */}
          <div>
            {/* Follow-ups */}
            <div className="detail-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div className="detail-section-title" style={{ marginBottom: 0 }}>Follow-ups ({lead.follow_ups.length})</div>
                <button className="btn btn-ghost btn-sm" onClick={() => setShowFuForm(!showFuForm)}>
                  {showFuForm ? 'Cancel' : '+ Add'}
                </button>
              </div>

              {showFuForm && (
                <form onSubmit={handleAddFu} style={{ background: 'var(--bg)', borderRadius: '8px', padding: '12px', marginBottom: '12px' }}>
                  <div className="form-field">
                    <label className="form-label">Date</label>
                    <input type="date" className="form-input" min={new Date().toISOString().split('T')[0]} value={fuForm.date} onChange={e => setFuForm(p => ({ ...p, date: e.target.value }))} />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Note</label>
                    <input className="form-input" placeholder="What to follow up on?" value={fuForm.note} onChange={e => setFuForm(p => ({ ...p, note: e.target.value }))} />
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm">Save Follow-up</button>
                </form>
              )}

              {lead.follow_ups.length === 0 && !showFuForm && (
                <p style={{ fontSize: '13px', color: 'var(--ink-4)' }}>No follow-ups scheduled.</p>
              )}
              {lead.follow_ups.map(fu => (
                <div className="fu-item" key={fu.id}>
                  <div className={`fu-check ${fu.completed ? 'done' : ''}`} onClick={() => handleToggleFu(fu.id)}>
                    {fu.completed ? '✓' : ''}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className={`fu-text ${fu.completed ? 'done' : ''}`}>{fu.note}</div>
                    <div className="fu-date">📅 {fu.date}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="detail-card">
              <div className="detail-section-title">Activity</div>
              {[
                ['Notes added', lead.notes.length],
                ['Follow-ups', lead.follow_ups.length],
                ['Completed', lead.follow_ups.filter(f => f.completed).length],
              ].map(([label, val]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '13px' }}>
                  <span style={{ color: 'var(--ink-3)' }}>{label}</span>
                  <strong style={{ fontFamily: 'var(--font-ui)', color: 'var(--blue)' }}>{val}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <Toast toast={toast} />
    </div>
  );
}
