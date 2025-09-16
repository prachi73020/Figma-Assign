import React from 'react'
import { ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import invoicesData from './data/invoices'

const data = [
  { name: 'Jan', income: 4000, momGrowth: 10 },
  { name: 'Feb', income: 5000, momGrowth: 20 },
  { name: 'Mar', income: 7000, momGrowth: 30 },
  { name: 'Apr', income: 6000, momGrowth: 15 },
  { name: 'May', income: 8000, momGrowth: 40 },
  { name: 'Jun', income: 7500, momGrowth: 35 },
]

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
    </div>
  )
}

function StatusPill({ status }) {
  const cls = 'pill ' + status.toLowerCase().replace(' ', '-')
  return <span className={cls}>{status}</span>
}

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <button className="back">← Back</button>
        <h1>Dashboard</h1>
        <div className="profile">A</div>
      </header>

      <main className="container">
        <section className="create-card">
          <button className="create-btn">＋ Create New Invoice</button>
          <div className="upload-link">Or upload an existing invoices and get payment reminder</div>
        </section>

        <section className="stats-row">
          <StatCard title="Time Period" value="3 Months" />
          <StatCard title="Total Earnings" value="$1,25,000" />
          <StatCard title="Payment Awaited" value="$25,000" />
          <StatCard title="Payment Overdue" value="$25,000" />
        </section>

        <section className="chart-card">
          <h2>Income Trend</h2>
          <p className="muted">Your monthly income and growth for the last 6 months.</p>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <ComposedChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="income" barSize={30} />
                <Line type="monotone" dataKey="momGrowth" stroke="#ff4d6d" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="invoices-list">
          <h2>Your Invoices</h2>
          <div className="invoices">
            {invoicesData.map(inv => (
              <div className="invoice" key={inv.id}>
                <div>
                  <div className="inv-title">{inv.client}</div>
                  <div className="inv-meta">{inv.amount} • Due: {inv.due}</div>
                </div>
                <div className="inv-right">
                  <StatusPill status={inv.status} />
                  <button className="update">Update Status ▾</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">Sparkle • upgrade for unlimited resources</footer>
      </main>
    </div>
  )
}