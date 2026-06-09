// src/components/Reservation.jsx
import React, { useState } from 'react';

const today = new Date().toISOString().split('T')[0];

const TIME_SLOTS = {
  Lunch: ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM'],
  Dinner: ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'],
};

const GUEST_OPTIONS = ['1 person', '2 people', '3–4 people', '5–6 people', '7+ people'];

export default function Reservation() {
  const [form, setForm] = useState({ fname: '', lname: '', phone: '', guests: '', date: '', time: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(false);

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  }

  function validate() {
    const errs = {};
    if (!form.fname.trim()) errs.fname = 'Please enter your first name.';
    if (!form.lname.trim()) errs.lname = 'Please enter your last name.';
    if (!/^\d{10}$/.test(form.phone)) errs.phone = 'Enter a valid 10-digit number.';
    if (!form.guests) errs.guests = 'Please select guest count.';
    if (!form.date) errs.date = 'Please select a date.';
    if (!form.time) errs.time = 'Please select a time.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    setSubmitted(true);
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  }

  function handleReset() {
    setForm({ fname: '', lname: '', phone: '', guests: '', date: '', time: '', notes: '' });
    setErrors({});
    setSubmitted(false);
  }

  return (
    <>
      <section className="reservation-section" id="reservation">
        <div className="container">
          <div className="reservation-grid">
            {/* Info */}
            <div className="reservation-info reveal">
              <div className="section-eyebrow">Come Visit Us</div>
              <h2 className="section-title">Reserve your<br /><em>table today</em></h2>
              <p className="section-sub">Walk-ins welcome, but reservations ensure the best experience. We'll have your table ready.</p>
              <div className="info-items">
                {[
                  { icon: '📍', label: 'Location', value: '42 Beach Road, Rushikonda\nVisakhapatnam, AP 530045' },
                  { icon: '🕐', label: 'Hours', value: 'Lunch: 12:00 PM – 3:30 PM\nDinner: 7:00 PM – 11:00 PM' },
                  { icon: '📞', label: 'Phone', value: '+91 89100 44222' },
                  { icon: '✉️', label: 'Email', value: 'hello@zaffron.in' },
                ].map(item => (
                  <div className="info-item" key={item.label}>
                    <div className="info-icon">{item.icon}</div>
                    <div>
                      <div className="info-label">{item.label}</div>
                      <div className="info-value" style={{ whiteSpace: 'pre-line' }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="reservation-form-card reveal">
              {!submitted ? (
                <>
                  <div className="form-title">Make a Reservation</div>
                  <div className="form-row">
                    <div className="form-field">
                      <label className="form-label">First Name</label>
                      <input className={`form-input ${errors.fname ? 'error' : ''}`} type="text" placeholder="Ravi" value={form.fname} onChange={e => handleChange('fname', e.target.value)} />
                      {errors.fname && <div className="form-error">{errors.fname}</div>}
                    </div>
                    <div className="form-field">
                      <label className="form-label">Last Name</label>
                      <input className={`form-input ${errors.lname ? 'error' : ''}`} type="text" placeholder="Kumar" value={form.lname} onChange={e => handleChange('lname', e.target.value)} />
                      {errors.lname && <div className="form-error">{errors.lname}</div>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label className="form-label">Phone</label>
                      <input className={`form-input ${errors.phone ? 'error' : ''}`} type="tel" placeholder="9876543210" maxLength={10} value={form.phone} onChange={e => handleChange('phone', e.target.value.replace(/\D/g, ''))} />
                      {errors.phone && <div className="form-error">{errors.phone}</div>}
                    </div>
                    <div className="form-field">
                      <label className="form-label">Guests</label>
                      <select className={`form-select ${errors.guests ? 'error' : ''}`} value={form.guests} onChange={e => handleChange('guests', e.target.value)}>
                        <option value="">Select</option>
                        {GUEST_OPTIONS.map(g => <option key={g}>{g}</option>)}
                      </select>
                      {errors.guests && <div className="form-error">{errors.guests}</div>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label className="form-label">Date</label>
                      <input className={`form-input ${errors.date ? 'error' : ''}`} type="date" min={today} value={form.date} onChange={e => handleChange('date', e.target.value)} />
                      {errors.date && <div className="form-error">{errors.date}</div>}
                    </div>
                    <div className="form-field">
                      <label className="form-label">Time</label>
                      <select className={`form-select ${errors.time ? 'error' : ''}`} value={form.time} onChange={e => handleChange('time', e.target.value)}>
                        <option value="">Select</option>
                        {Object.entries(TIME_SLOTS).map(([group, slots]) => (
                          <optgroup key={group} label={group}>
                            {slots.map(s => <option key={s}>{s}</option>)}
                          </optgroup>
                        ))}
                      </select>
                      {errors.time && <div className="form-error">{errors.time}</div>}
                    </div>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Special Requests <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
                    <textarea className="form-textarea" placeholder="Allergies, occasions, seating preferences..." value={form.notes} onChange={e => handleChange('notes', e.target.value)} />
                  </div>
                  <button className="form-submit" onClick={handleSubmit}>Confirm Reservation →</button>
                </>
              ) : (
                <div className="form-success">
                  <div className="form-success-icon">🎉</div>
                  <h3>Reservation Confirmed!</h3>
                  <p>Thank you, {form.fname}! We've received your reservation and will send a confirmation to your phone shortly. We look forward to welcoming you.</p>
                  <button className="btn btn-dark" onClick={handleReset}>Make Another Reservation</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Toast */}
      <div className={`toast ${toast ? 'show' : ''}`}>✅ Reservation confirmed! See you soon.</div>
    </>
  );
}
