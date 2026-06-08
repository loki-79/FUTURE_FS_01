// src/pages/AddLead.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createLead } from '../api';
import LeadForm from '../components/LeadForm';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';

export default function AddLead() {
  const [loading, setLoading] = useState(false);
  const { toast, showToast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(form) {
    setLoading(true);
    try {
      const lead = await createLead(form);
      showToast('Lead created successfully!', 'success');
      setTimeout(() => navigate(`/leads/${lead.id}`), 1000);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button className="back-btn" onClick={() => navigate('/leads')}>← Back to Leads</button>
      <div className="page-header">
        <div><h2>Add New Lead</h2><p>Fill in the details to create a new lead</p></div>
      </div>
      <div className="card" style={{ maxWidth: '640px' }}>
        <LeadForm onSubmit={handleSubmit} onCancel={() => navigate('/leads')} loading={loading} />
      </div>
      <Toast toast={toast} />
    </div>
  );
}
