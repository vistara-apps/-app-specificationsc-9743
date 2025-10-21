import React from 'react'
import { Menu, Search, Bell, Settings, RefreshCw, Wifi, WifiOff } from 'lucide-react'
import { useData } from '../context/DataContext'

const Header = ({ onMenuClick }) => {
  const { loading, refreshData, error } = useData()

  return (
    <header className="glass-effect border-b border-white/10 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Menu className="h-5 w-5 text-white" />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-white">Lighter DEX</h1>
              <div className="flex items-center space-x-2">
                <p className="text-xs text-gray-400">Analytics Dashboard</p>
                {error ? (
                  <div className="flex items-center space-x-1 text-xs text-red-400">
                    <WifiOff className="h-3 w-3" />
                    <span>Offline</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1 text-xs text-green-400">
                    <Wifi className="h-3 w-3" />
                    <span>Live</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search traders, pairs..."
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={refreshData}
            disabled={loading}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-5 w-5 text-white ${loading ? 'animate-spin' : ''}`} />
          </button>
          
          <button className="p-2 rounded-lg hover:bg-white/10 transition-colors relative">
            <Bell className="h-5 w-5 text-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          
          <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
            <Settings className="h-5 w-5 text-white" />
          </button>

          <div className="hidden sm:flex items-center space-x-3 ml-4 pl-4 border-l border-white/20">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=user"
              alt="User"
              className="w-8 h-8 rounded-full"
            />
            <div className="text-right">
              <p className="text-sm font-medium text-white">Admin</p>
              <p className="text-xs text-gray-400">Online</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header