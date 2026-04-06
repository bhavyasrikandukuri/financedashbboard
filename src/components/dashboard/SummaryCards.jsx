import React from 'react'
import { useTransactions } from '../../hooks/useTransactions'
import { formatCurrency } from '../../utils/formatters'

function MetricCard({ label, value, sub, valueColor }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '18px 20px',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 8, fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 600, color: valueColor || 'var(--text)', lineHeight: 1 }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 6 }}>{sub}</div>}
    </div>
  )
}

export default function SummaryCards() {
  const { totals, all } = useTransactions()

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
      gap: 12,
      marginBottom: 24,
    }}>
      <MetricCard
        label="Total Balance"
        value={formatCurrency(totals.balance)}
        sub="Net position"
        valueColor={totals.balance >= 0 ? 'var(--text)' : 'var(--red)'}
      />
      <MetricCard
        label="Total Income"
        value={formatCurrency(totals.income)}
        sub="All time"
        valueColor="var(--green)"
      />
      <MetricCard
        label="Total Expenses"
        value={formatCurrency(totals.expenses)}
        sub="All time"
        valueColor="var(--red)"
      />
      <MetricCard
        label="Transactions"
        value={all.length}
        sub="Total records"
      />
    </div>
  )
}
