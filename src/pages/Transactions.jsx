import React, { useState } from 'react'
import TransactionFilters from '../components/transactions/TransactionFilters'
import TransactionTable from '../components/transactions/TransactionTable'
import AddTransactionModal from '../components/transactions/AddTransactionModal'
import { useApp } from '../context/AppContext'
import { exportToCSV, exportToJSON } from '../utils/formatters'
import { useTransactions } from '../hooks/useTransactions'

export default function Transactions() {
  const { state } = useApp()
  const { filtered } = useTransactions()
  const isAdmin = state.role === 'admin'
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="fade-in">
      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <TransactionFilters />
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => exportToCSV(filtered)} style={btnStyle}>Export CSV</button>
          <button onClick={() => exportToJSON(filtered)} style={btnStyle}>Export JSON</button>
          {isAdmin && (
            <button onClick={() => setShowModal(true)} style={{ ...btnStyle, background: 'var(--blue)', color: '#fff', border: 'none', fontWeight: 600 }}>
              + Add Transaction
            </button>
          )}
        </div>
      </div>
      <TransactionTable />
    </div>
  )
}

const btnStyle = {
  fontSize: 13, padding: '7px 14px',
  border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)',
  background: 'var(--surface)', color: 'var(--text2)', cursor: 'pointer',
}
