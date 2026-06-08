// src/components/Toast.jsx
import React from 'react';

export default function Toast({ toast }) {
  return (
    <div className={`toast ${toast.type} ${toast.show ? 'show' : ''}`}>
      {toast.type === 'success' ? '✅' : toast.type === 'error' ? '❌' : 'ℹ️'}
      {toast.message}
    </div>
  );
}
