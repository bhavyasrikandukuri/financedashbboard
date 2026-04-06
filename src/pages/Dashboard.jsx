import React from 'react'
import SummaryCards from '../components/dashboard/SummaryCards'
import BalanceTrendChart from '../components/dashboard/BalanceTrendChart'
import SpendingBreakdownChart from '../components/dashboard/SpendingBreakdownChart'

export default function Dashboard() {
  return (
    <div className="fade-in">
      <SummaryCards />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
    </div>
  )
}
