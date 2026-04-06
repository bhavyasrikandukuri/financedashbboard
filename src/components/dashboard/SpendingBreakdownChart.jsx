import React from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useInsights } from '../../hooks/useInsights'
import { formatCurrency } from '../../utils/formatters'
import { CATEGORY_COLORS } from '../../data/mockTransactions'
import Card from '../ui/Card'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: '10px 14px',
      fontSize: 13, boxShadow: 'var(--shadow-md)',
    }}>
      <div style={{ fontWeight: 600 }}>{d.name}</div>
      <div style={{ color: 'var(--text2)' }}>{formatCurrency(d.value)}</div>
    </div>
  )
}

export default function SpendingBreakdownChart() {
  const { sortedCats, totalExpenses } = useInsights()
  const data = sortedCats.map(([name, value]) => ({ name, value }))

  if (!data.length) {
    return (
      <Card style={{ padding: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 260 }}>
        <p style={{ color: 'var(--text3)', fontSize: 13 }}>No expense data available.</p>
      </Card>
    )
  }

  return (
    <Card style={{ padding: '20px' }}>
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Spending Breakdown</div>
      <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 12 }}>By category</div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ width: 140, height: 140, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={38} outerRadius={60}
                dataKey="value" paddingAngle={2}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#888'} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {data.slice(0, 6).map(({ name, value }) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                width: 10, height: 10, borderRadius: 2, flexShrink: 0,
                background: CATEGORY_COLORS[name] || '#888',
              }} />
              <span style={{ fontSize: 12, color: 'var(--text2)', flex: 1 }}>{name}</span>
              <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>
                {totalExpenses > 0 ? Math.round((value / totalExpenses) * 100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
