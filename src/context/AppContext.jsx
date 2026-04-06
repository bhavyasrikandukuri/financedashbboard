import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { mockTransactions } from '../data/mockTransactions'

const AppContext = createContext(null)

const STORAGE_KEY = 'finance_dashboard_data'

const initialState = {
  transactions: mockTransactions,
  role: 'viewer',
  filters: {
    search: '',
    type: '',
    category: '',
    sortBy: 'date-desc',
  },
  activePage: 'dashboard',
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload }

    case 'SET_PAGE':
      return { ...state, activePage: action.payload }

    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } }

    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters }

    case 'ADD_TRANSACTION': {
      const newTx = { ...action.payload, id: Date.now() }
      return { ...state, transactions: [newTx, ...state.transactions] }
    }

    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(tx =>
          tx.id === action.payload.id ? { ...tx, ...action.payload } : tx
        ),
      }

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(tx => tx.id !== action.payload),
      }

    case 'LOAD_FROM_STORAGE':
      return { ...state, transactions: action.payload }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        dispatch({ type: 'LOAD_FROM_STORAGE', payload: JSON.parse(saved) })
      }
    } catch (e) {
      console.warn('Failed to load from storage:', e)
    }
  }, [])

  // Save to localStorage on transactions change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.transactions))
    } catch (e) {
      console.warn('Failed to save to storage:', e)
    }
  }, [state.transactions])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
