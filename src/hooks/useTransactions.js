import { useMemo } from 'react'
import { useApp } from '../context/AppContext'

export function useTransactions() {
  const { state } = useApp()
  const { transactions, filters } = state
  const { search, type, category, sortBy } = filters

  const filtered = useMemo(() => {
    let list = [...transactions]

    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        tx =>
          tx.description.toLowerCase().includes(q) ||
          tx.category.toLowerCase().includes(q)
      )
    }
    if (type) list = list.filter(tx => tx.type === type)
    if (category) list = list.filter(tx => tx.category === category)

    list.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc': return b.date.localeCompare(a.date)
        case 'date-asc':  return a.date.localeCompare(b.date)
        case 'amt-desc':  return b.amount - a.amount
        case 'amt-asc':   return a.amount - b.amount
        default: return 0
      }
    })

    return list
  }, [transactions, search, type, category, sortBy])

  const totals = useMemo(() => {
    let income = 0, expenses = 0
    transactions.forEach(tx => {
      if (tx.type === 'income') income += tx.amount
      else expenses += tx.amount
    })
    return { income, expenses, balance: income - expenses }
  }, [transactions])

  return { filtered, totals, all: transactions }
}
