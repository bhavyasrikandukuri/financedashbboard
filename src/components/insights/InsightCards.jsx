import React from 'react'
import { useInsights } from '../../hooks/useInsights'
import { formatCurrency } from '../../utils/formatters'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts'
import { CATEGORY_COLORS } from '../../data/mockTransactions'
import Card from '../ui/Card'

function InsightCard({ icon, label, value, sub, valueColor }) {
  return (
    <Card style={{ padding: '18px 20px' }}>
      <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 4, fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700, color: valueColor || 'var(--text)', lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 6 }}>{sub}</div>}
    </Card>
  )
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: '8px 12px', fontSize: 12,
    }}>
      <div style={{ fontWeight: 600 }}>{payload[0].payload.name}</div>
      <div>{formatCurrency(payload[0].value)}</div>
    </div>
  )
}

export default function InsightCards() {
  const { topCategory, sortedCats, monthOverMonth, savingsRate, avgExpense, trendMonths } = useInsights()

  const barData = sortedCats.slice(0, 6).map(([name, value]) => ({ name, value }))

  const monthlyBarData = trendMonths.map(m => ({
    label: m.label,
    income: m.income,
    expenses: m.expenses,
  }))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Summary insight cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
        <InsightCard
          icon="🏆"
          label="Top spending category"
          value={topCategory[0]}
          sub={formatCurrency(topCategory[1]) + ' total'}
        />
        <InsightCard
          icon="📅"
          label="Month-over-month change"
          value={(monthOverMonth > 0 ? '+' : '') + formatCurrency(monthOverMonth)}
          sub="Expenses vs last month"
          valueColor={monthOverMonth > 0 ? 'var(--red)' : 'var(--green)'}
        />
        <InsightCard
          icon="💰"
          label="Savings rate"
          value={savingsRate + '%'}
          sub="Of total income saved"
          valueColor={savingsRate >= 20 ? 'var(--green)' : savingsRate >= 10 ? 'var(--amber)' : 'var(--red)'}
        />
        <InsightCard
          icon="📊"
          label="Avg. expense per transaction"
          value={formatCurrency(avgExpense)}
          sub="Across all expenses"
        />
      </div>

      {/* Category bar chart */}
      <Card style={{ padding: '20px' }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Spending by Category</div>
        <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 16 }}>Top categories ranked by total spend</div>
        {barData.length === 0 ? (
          <p style={{ color: 'var(--text3)', fontSize: 13 }}>No expense data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false}
                tickFormatter={v => '₹' + Math.round(v / 1000) + 'k'} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: 'var(--text2)' }} axisLine={false} tickLine={false} width={90} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {barData.map(entry => (
                  <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#888'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </Card>

      {/* Monthly comparison */}
      <Card style={{ padding: '20px' }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Monthly Income vs Expenses</div>
        <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 16 }}>Last 6 months comparison</div>
        <div style={{ display: 'flex', gap: 16, marginBottom: 12, fontSize: 12 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: '#059669', display: 'inline-block' }} />
            Income
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: '#dc2626', display: 'inline-block' }} />
            Expenses
          </span>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthlyBarData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false}
              tickFormatter={v => '₹' + Math.round(v / 1000) + 'k'} />
            <Tooltip formatter={(v, name) => [formatCurrency(v), name.charAt(0).toUpperCase() + name.slice(1)]} />
            <Bar dataKey="income" fill="#059669" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="#dc2626" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
