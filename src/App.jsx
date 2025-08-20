import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Models from './pages/Models'
import Benchmarks from './pages/Benchmarks'
import Integrations from './pages/Integrations'
import Settings from './pages/Settings'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/models" element={<Models />} />
          <Route path="/benchmarks" element={<Benchmarks />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AppShell>
    </div>
  )
}

export default App