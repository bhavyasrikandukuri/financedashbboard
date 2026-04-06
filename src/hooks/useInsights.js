import { useMemo } from 'react'
import { useApp } from '../context/AppContext'

export function useInsights() {
  const { state } = useApp()
  const { transactions } = state

  return useMemo(() => {
    const expenses = transactions.filter(tx => tx.type === 'expense')
    const income = transactions.filter(tx => tx.type === 'income')

    // Category breakdown
    const categoryTotals = {}
    expenses.forEach(tx => {
      categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount
    })
    const sortedCats = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])
    const topCategory = sortedCats[0] || ['—', 0]

    // Monthly totals
    const monthlyData = {}
    transactions.forEach(tx => {
      const month = tx.date.slice(0, 7)
      if (!monthlyData[month]) monthlyData[month] = { income: 0, expenses: 0 }
      if (tx.type === 'income') monthlyData[month].income += tx.amount
      else monthlyData[month].expenses += tx.amount
    })
    const months = Object.keys(monthlyData).sort()
    const lastMonth = months[months.length - 1]
    const prevMonth = months[months.length - 2]
    const monthOverMonth = lastMonth && prevMonth
      ? monthlyData[lastMonth].expenses - monthlyData[prevMonth].expenses
      : 0

    // Savings rate
    const totalIncome = income.reduce((s, t) => s + t.amount, 0)
    const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0)
    const savingsRate = totalIncome > 0
      ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)
      : 0

    // Avg expense
    const avgExpense = expenses.length
      ? Math.round(totalExpenses / expenses.length)
      : 0

    // Balance trend (last 6 months)
    const trendMonths = []
    const now = new Date('2025-03-31')
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const label = d.toLocaleString('en-IN', { month: 'short' })
      const data = monthlyData[key] || { income: 0, expenses: 0 }
      trendMonths.push({ key, label, net: data.income - data.expenses, ...data })
    }

    return {
      topCategory,
      sortedCats,
      monthOverMonth,
      savingsRate,
      avgExpense,
      trendMonths,
      monthlyData,
      totalIncome,
      totalExpenses,
    }
  }, [transactions])
}
