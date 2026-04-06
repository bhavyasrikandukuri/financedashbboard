import React from 'react'
import { useApp } from '../../context/AppContext'

export default function RoleToggle() {
  const { state, dispatch } = useApp()

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 500 }}>Role:</span>
      <select
        value={state.role}
        onChange={e => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
        style={{
          fontSize: 12,
          padding: '5px 10px',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border2)',
          background: 'var(--surface)',
          color: 'var(--text)',
          cursor: 'pointer',
          fontWeight: 500,
        }}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
      <span
        style={{
          fontSize: 11,
          padding: '3px 8px',
          borderRadius: 99,
          fontWeight: 500,
          background: state.role === 'admin' ? 'var(--blue-bg)' : 'var(--surface2)',
          color: state.role === 'admin' ? 'var(--blue-text)' : 'var(--text3)',
        }}
      >
        {state.role === 'admin' ? 'Can edit' : 'Read only'}
      </span>
    </div>
  )
}
