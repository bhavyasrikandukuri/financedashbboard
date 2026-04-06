import React from 'react'
import { useApp } from '../../context/AppContext'
import { CATEGORIES } from '../../data/mockTransactions'

const inputStyle = {
  padding: '7px 10px', fontSize: 13,
  border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)',
  background: 'var(--surface)', color: 'var(--text)', outline: 'none',
}

export default function TransactionFilters() {
  const { state, dispatch } = useApp()
  const { filters } = state
  const set = (k, v) => dispatch({ type: 'SET_FILTER', payload: { [k]: v } })

  const hasFilters = filters.search || filters.type || filters.category

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <input
        style={{ ...inputStyle, minWidth: 180 }}
        placeholder="Search transactions..."
        value={filters.search}
        onChange={e => set('search', e.target.value)}
      />
      <select style={inputStyle} value={filters.type} onChange={e => set('type', e.target.value)}>
        <option value="">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <select style={inputStyle} value={filters.category} onChange={e => set('category', e.target.value)}>
        <option value="">All categories</option>
        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
      </select>
      <select style={inputStyle} value={filters.sortBy} onChange={e => set('sortBy', e.target.value)}>
        <option value="date-desc">Date ↓ (newest)</option>
        <option value="date-asc">Date ↑ (oldest)</option>
        <option value="amt-desc">Amount ↓</option>
        <option value="amt-asc">Amount ↑</option>
      </select>
      {hasFilters && (
        <button onClick={() => dispatch({ type: 'RESET_FILTERS' })} style={{
          ...inputStyle, cursor: 'pointer', color: 'var(--text2)',
          background: 'var(--surface2)', border: '1px solid var(--border)',
        }}>
          Clear ×
        </button>
      )}
    </div>
  )
}
