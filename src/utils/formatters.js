export function formatCurrency(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN')
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatMonth(dateStr) {
  return new Date(dateStr + '-01').toLocaleString('en-IN', {
    month: 'long',
    year: 'numeric',
  })
}

export function exportToCSV(transactions) {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount']
  const rows = transactions.map(tx => [
    tx.date,
    `"${tx.description}"`,
    tx.category,
    tx.type,
    tx.amount,
  ])
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export function exportToJSON(transactions) {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.json'
  a.click()
  URL.revokeObjectURL(url)
}
