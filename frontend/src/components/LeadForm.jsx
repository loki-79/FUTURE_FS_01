// src/components/LeadForm.jsx
import React, { useState } from 'react';

const SOURCES = ['Website', 'Referral', 'Social Media', 'Cold Call', 'Email Campaign', 'Other'];
const STATUSES = ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'];

export default function LeadForm({ initial = {}, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    name: initial.name || '',
    email: initial.email || '',
    phone: initial.phone || '',
    company: initial.company || '',
    source: initial.source || 'Website',
    status: initial.status || 'New',
    message: initial.message || '',
  });
  const [errors, setErrors] = useState({});

  function set(field, value) {
    setForm(p => ({ ...p, [field]: value }));
    setErrors(p => ({ ...p, [field]: '' }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (form.phone && !/^\d{10}$/.test(form.phone)) e.phone = 'Phone must be 10 digits';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label className="form-label">Full Name *</label>
          <input className={`form-input ${errors.name ? 'error' : ''}`} placeholder="Ravi Kumar" value={form.name} onChange={e => set('name', e.target.value)} />
          {errors.name && <div className="form-error">{errors.name}</div>}
        </div>
        <div className="form-field">
          <label className="form-label">Email *</label>
          <input className={`form-input ${errors.email ? 'error' : ''}`} type="email" placeholder="ravi@example.com" value={form.email} onChange={e => set('email', e.target.value)} />
          {errors.email && <div className="form-error">{errors.email}</div>}
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label className="form-label">Phone</label>
          <input className={`form-input ${errors.phone ? 'error' : ''}`} placeholder="9876543210" maxLength={10} value={form.phone} onChange={e => set('phone', e.target.value.replace(/\D/g, ''))} />
          {errors.phone && <div className="form-error">{errors.phone}</div>}
        </div>
        <div className="form-field">
          <label className="form-label">Company</label>
          <input className="form-input" placeholder="TechCorp" value={form.company} onChange={e => set('company', e.target.value)} />
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label className="form-label">Source</label>
          <select className="form-select" value={form.source} onChange={e => set('source', e.target.value)}>
            {SOURCES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-field">
          <label className="form-label">Status</label>
          <select className="form-select" value={form.status} onChange={e => set('status', e.target.value)}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="form-field">
        <label className="form-label">Message / Notes</label>
        <textarea className="form-textarea" placeholder="What is this lead about?" value={form.message} onChange={e => set('message', e.target.value)} />
      </div>
      <div style={{ display: 'flex', gap: '10px', marginTop: '0.5rem' }}>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : 'Save Lead'}
        </button>
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
