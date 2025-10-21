import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import { DataProvider } from './context/DataContext'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <DataProvider>
      <div className="flex h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto">
            <Dashboard />
          </main>
        </div>
      </div>
    </DataProvider>
  )
}

export default App