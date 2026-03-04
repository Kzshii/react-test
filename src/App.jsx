import { useState } from 'react'
import LaunchList from './components/LaunchList'
import StatusFilter from './components/StatusFilter'

// ============================================================
// App Component - Entry point (ALREADY COMPLETE)
// ============================================================

function App() {
  const [statusFilter, setStatusFilter] = useState(null)

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>🚀 SpaceX Launch Tracker</h1>
          <p className="subtitle">Track upcoming and past rocket launches</p>
        </div>
      </header>

      <main className="main">
        <StatusFilter 
          currentStatus={statusFilter} 
          onStatusChange={setStatusFilter} 
        />
        
        <LaunchList status={statusFilter} />
      </main>

      <footer className="footer">
        <p>Apollo GraphQL Coding Test • 20 Minutes</p>
      </footer>
    </div>
  )
}

export default App
