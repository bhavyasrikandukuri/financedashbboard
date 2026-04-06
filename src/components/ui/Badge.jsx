import React from 'react'

const styles = {
  income: { background: 'var(--green-bg)', color: 'var(--green-text)' },
  expense: { background: 'var(--red-bg)', color: 'var(--red-text)' },
  admin: { background: 'var(--blue-bg)', color: 'var(--blue-text)' },
  viewer: { background: 'var(--surface2)', color: 'var(--text2)' },
}

export default function Badge({ label, type = 'income' }) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: '11px',
        fontWeight: 500,
        padding: '2px 8px',
        borderRadius: '99px',
        textTransform: 'capitalize',
        ...styles[type],
      }}
    >
      {label || type}
    </span>
  )
}
