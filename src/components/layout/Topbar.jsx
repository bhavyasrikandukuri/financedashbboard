import React from 'react'
import RoleToggle from '../ui/RoleToggle'
import { useApp } from '../../context/AppContext'

const pageTitles = {
  dashboard:    { title: 'Dashboard',    sub: 'Your financial overview' },
  transactions: { title: 'Transactions', sub: 'All your income and expenses' },
  insights:     { title: 'Insights',     sub: 'Spending patterns and trends' },
}

export default function Topbar() {
  const { state } = useApp()
  const page = pageTitles[state.activePage] || pageTitles.dashboard

  return (
    <header style={{
      height: 64,
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      flexShrink: 0,
    }}>
      <div>
        <div style={{ fontWeight: 600, fontSize: 16 }}>{page.title}</div>
        <div style={{ fontSize: 12, color: 'var(--text3)' }}>{page.sub}</div>
      </div>
      <RoleToggle />
    </header>
  )
}
