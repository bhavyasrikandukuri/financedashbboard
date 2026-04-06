import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { CATEGORIES } from '../../data/mockTransactions'

const defaultForm = {
  description: '',
  amount: '',
  type: 'expense',
  category: 'Food',
  date: new Date().toISOString().split('T')[0],
}

export default function AddTransactionModal({ onClose, existing }) {
  const { dispatch } = useApp()
  const [form, setForm] = useState(existing || defaultForm)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.description.trim()) return setError('Description is required.')
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      return setError('Enter a valid positive amount.')
    if (!form.date) return setError('Date is required.')
    setError('')

    const payload = { ...form, amount: parseFloat(form.amount) }
    if (existing) {
      dispatch({ type: 'EDIT_TRANSACTION', payload: { ...payload, id: existing.id } })
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload })
    }
    onClose()
  }

  const inputStyle = {
    width: '100%', padding: '8px 10px', fontSize: 13,
    border: '1px solid var(--border2)', borderRadius: 'var(--radius-sm)',
    background: 'var(--surface)', color: 'var(--text)',
    outline: 'none', marginTop: 4,
  }
  const labelStyle = { fontSize: 12, color: 'var(--text2)', fontWeight: 500, display: 'block', marginTop: 12 }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="slide-up" style={{
        background: 'var(--surface)', borderRadius: 'var(--radius-lg)',
        padding: 24, width: 360, boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontWeight: 600, fontSize: 15 }}>{existing ? 'Edit' : 'Add'} Transaction</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 18, color: 'var(--text3)', cursor: 'pointer' }}>×</button>
        </div>

        <label style={labelStyle}>Description</label>
        <input style={inputStyle} value={form.description}
          onChange={e => set('description', e.target.value)} placeholder="e.g. Grocery run" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <label style={labelStyle}>Amount (₹)</label>
            <input style={inputStyle} type="number" min="0" value={form.amount}
              onChange={e => set('amount', e.target.value)} placeholder="0" />
          </div>
          <div>
            <label style={labelStyle}>Date</label>
            <input style={inputStyle} type="date" value={form.date}
              onChange={e => set('date', e.target.value)} />
          </div>
        </div>

        <label style={labelStyle}>Type</label>
        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          {['income', 'expense'].map(t => (
            <button key={t} onClick={() => set('type', t)} style={{
              flex: 1, padding: '7px', fontSize: 13, borderRadius: 'var(--radius-sm)',
              border: '1px solid',
              borderColor: form.type === t ? (t === 'income' ? 'var(--green)' : 'var(--red)') : 'var(--border)',
              background: form.type === t ? (t === 'income' ? 'var(--green-bg)' : 'var(--red-bg)') : 'transparent',
              color: form.type === t ? (t === 'income' ? 'var(--green-text)' : 'var(--red-text)') : 'var(--text2)',
              fontWeight: form.type === t ? 600 : 400, cursor: 'pointer', textTransform: 'capitalize',
            }}>{t}</button>
          ))}
        </div>

        <label style={labelStyle}>Category</label>
        <select style={inputStyle} value={form.category} onChange={e => set('category', e.target.value)}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>

        {error && <p style={{ color: 'var(--red)', fontSize: 12, marginTop: 10 }}>{error}</p>}

        <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '9px', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)', background: 'transparent',
            color: 'var(--text2)', fontSize: 13, cursor: 'pointer',
          }}>Cancel</button>
          <button onClick={handleSubmit} style={{
            flex: 1, padding: '9px', border: 'none',
            borderRadius: 'var(--radius-md)', background: 'var(--blue)',
            color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>Save</button>
        </div>
      </div>
    </div>
  )
}
