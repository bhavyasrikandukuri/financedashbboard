import React from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import { useInsights } from '../../hooks/useInsights'
import { formatCurrency } from '../../utils/formatters'
import Card from '../ui/Card'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: '10px 14px',
      fontSize: 13, boxShadow: 'var(--shadow-md)',
    }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      <div style={{ color: 'var(--green)' }}>Income: {formatCurrency(payload[0]?.payload?.income || 0)}</div>
      <div style={{ color: 'var(--red)' }}>Expenses: {formatCurrency(payload[0]?.payload?.expenses || 0)}</div>
      <div style={{ color: 'var(--blue)', fontWeight: 500 }}>Net: {formatCurrency(payload[0]?.value || 0)}</div>
    </div>
  )
}

export default function BalanceTrendChart() {
  const { trendMonths } = useInsights()

  return (
    <Card style={{ padding: '20px', flex: 1 }}>
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Balance Trend</div>
      <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 16 }}>Net income vs expenses — last 6 months</div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={trendMonths} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: 'var(--text3)' }} axisLine={false} tickLine={false}
            tickFormatter={v => '₹' + Math.round(v / 1000) + 'k'} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="net" stroke="#2563eb" strokeWidth={2}
            fill="url(#netGrad)" dot={{ r: 3, fill: '#2563eb' }} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}
