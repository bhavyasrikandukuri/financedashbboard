# Finance Dashboard

A clean, interactive finance dashboard built with Vite + React.

## Features

- **Dashboard Overview** — Summary cards, balance trend chart, spending breakdown
- **Transactions** — Filter, sort, search, export to CSV/JSON
- **Insights** — Top category, savings rate, month-over-month, category breakdown
- **Role-based UI** — Viewer (read-only) / Admin (add, edit, delete)
- **Local Storage** — Data persists across browser sessions

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/        Sidebar, Topbar, Layout
│   ├── dashboard/     SummaryCards, BalanceTrendChart, SpendingBreakdownChart
│   ├── transactions/  TransactionTable, TransactionFilters, AddTransactionModal
│   ├── insights/      InsightCards
│   └── ui/            Card, Badge, RoleToggle
├── context/           AppContext (useReducer state management)
├── data/              mockTransactions.js
├── hooks/             useTransactions, useInsights
├── pages/             Dashboard, Transactions, Insights
└── utils/             formatters, export helpers
```

## Role Switching

Use the **Role** dropdown in the top-right corner:
- **Viewer** — read-only, no add/edit/delete
- **Admin** — full access: add, edit, delete transactions
