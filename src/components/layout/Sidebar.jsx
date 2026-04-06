import React from 'react'
import { useApp } from '../../context/AppContext'

const navItems = [
  { id: 'dashboard',    icon: '▦', label: 'Dashboard'    },
  { id: 'transactions', icon: '↕', label: 'Transactions' },
  { id: 'insights',     icon: '◎', label: 'Insights'     },
]

export default function Sidebar() {
  const { state, dispatch } = useApp()

  return (
    <aside style={{
      width: 220,
      minHeight: '100vh',
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '0 0 24px',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '22px 20px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'var(--blue)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 16, fontWeight: 700,
          }}>₹</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, lineHeight: 1.2 }}>FinanceIO</div>
            <div style={{ fontSize: 11, color: 'var(--text3)' }}>Dashboard</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '12px 10px', flex: 1 }}>
        {navItems.map(item => {
          const active = state.activePage === item.id
          return (
            <button
              key={item.id}
              onClick={() => dispatch({ type: 'SET_PAGE', payload: item.id })}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 12px', marginBottom: 2,
                borderRadius: 'var(--radius-md)', border: 'none',
                background: active ? 'var(--blue-bg)' : 'transparent',
                color: active ? 'var(--blue)' : 'var(--text2)',
                fontWeight: active ? 600 : 400,
                fontSize: 13, cursor: 'pointer',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface2)' }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
            >
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: '0 12px' }}>
        <div style={{
          fontSize: 11, color: 'var(--text3)', padding: '12px',
          background: 'var(--surface2)', borderRadius: 'var(--radius-md)',
          lineHeight: 1.5,
        }}>
          Data stored locally in your browser. No backend required.
        </div>
      </div>
    </aside>
  )
}
