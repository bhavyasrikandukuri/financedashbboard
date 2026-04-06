import React from 'react'
import { AppProvider, useApp } from './context/AppContext'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'

function Pages() {
  const { state } = useApp()
  switch (state.activePage) {
    case 'transactions': return <Transactions />
    case 'insights':     return <Insights />
    default:             return <Dashboard />
  }
}

export default function App() {
  return (
    <AppProvider>
      <Layout>
        <Pages />
      </Layout>
    </AppProvider>
  )
}
