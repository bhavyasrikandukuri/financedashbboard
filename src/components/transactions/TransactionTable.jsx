import React, { useState } from 'react'
import { useTransactions } from '../../hooks/useTransactions'
import { useApp } from '../../context/AppContext'
import { formatCurrency, formatDate } from '../../utils/formatters'
import Badge from '../ui/Badge'
import AddTransactionModal from './AddTransactionModal'

export default function TransactionTable() {
  const { filtered } = useTransactions()
  const { state, dispatch } = useApp()
  const isAdmin = state.role === 'admin'
  const [editing, setEditing] = useState(null)

  if (!filtered.length) {
    return (
      <div style={{
        textAlign: 'center', padding: '60px 20px',
        color: 'var(--text3)', fontSize: 13,
        border: '1px dashed var(--border)', borderRadius: 'var(--radius-lg)',
        background: 'var(--surface)',
      }}>
        <div style={{ fontSize: 32, marginBottom: 10 }}>🔍</div>
        <div style={{ fontWeight: 500, marginBottom: 4 }}>No transactions found</div>
        <div>Try adjusting your filters or add a new transaction.</div>
      </div>
    )
  }

  const thStyle = {
    textAlign: 'left', padding: '10px 14px',
    fontSize: 11, fontWeight: 600, color: 'var(--text3)',
    borderBottom: '1px solid var(--border)',
    textTransform: 'uppercase', letterSpacing: '0.05em',
  }
  const tdStyle = {
    padding: '12px 14px', borderBottom: '1px solid var(--border)',
    fontSize: 13, verticalAlign: 'middle',
  }

  return (
    <>
      {editing && <AddTransactionModal existing={editing} onClose={() => setEditing(null)} />}
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)', overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Description</th>
                <th style={thStyle}>Category</th>
                <th style={thStyle}>Type</th>
                <th style={{ ...thStyle, textAlign: 'right' }}>Amount</th>
                {isAdmin && <th style={{ ...thStyle, textAlign: 'center' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx, i) => (
                <tr key={tx.id} style={{ background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg)' }}>
                  <td style={{ ...tdStyle, color: 'var(--text2)', whiteSpace: 'nowrap' }}>
                    {formatDate(tx.date)}
                  </td>
                  <td style={{ ...tdStyle, fontWeight: 500 }}>{tx.description}</td>
                  <td style={{ ...tdStyle, color: 'var(--text2)' }}>{tx.category}</td>
                  <td style={tdStyle}><Badge type={tx.type} /></td>
                  <td style={{
                    ...tdStyle, textAlign: 'right', fontWeight: 600,
                    color: tx.type === 'income' ? 'var(--green)' : 'var(--red)',
                    fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap',
                  }}>
                    {tx.type === 'income' ? '+' : '-'} {formatCurrency(tx.amount)}
                  </td>
                  {isAdmin && (
                    <td style={{ ...tdStyle, textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                        <button onClick={() => setEditing(tx)} style={{
                          fontSize: 12, padding: '4px 10px',
                          border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)',
                          background: 'transparent', color: 'var(--text2)', cursor: 'pointer',
                        }}>Edit</button>
                        <button onClick={() => {
                          if (window.confirm('Delete this transaction?'))
                            dispatch({ type: 'DELETE_TRANSACTION', payload: tx.id })
                        }} style={{
                          fontSize: 12, padding: '4px 10px',
                          border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)',
                          background: 'transparent', color: 'var(--red)', cursor: 'pointer',
                        }}>Delete</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{
          padding: '10px 16px', fontSize: 12, color: 'var(--text3)',
          borderTop: '1px solid var(--border)', background: 'var(--surface2)',
        }}>
          Showing {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>
    </>
  )
}
