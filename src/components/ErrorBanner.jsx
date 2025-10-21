import React from 'react'
import { AlertTriangle, RefreshCw, X } from 'lucide-react'
import { useData } from '../context/DataContext'

const ErrorBanner = ({ error, onDismiss }) => {
  const { refreshData, loading } = useData()

  if (!error) return null

  return (
    <div className="glass-effect border border-red-500/30 rounded-xl p-4 mb-6 bg-red-500/10">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-red-500/20 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-red-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-red-400 font-semibold mb-1">Connection Error</h3>
            <p className="text-gray-300 text-sm mb-3">
              {error}
            </p>
            <div className="flex items-center space-x-2">
              <button
                onClick={refreshData}
                disabled={loading}
                className="flex items-center space-x-2 px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                <span>{loading ? 'Retrying...' : 'Retry'}</span>
              </button>
              <a
                href="https://apidocs.lighter.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-400 text-sm hover:underline"
              >
                API Documentation
              </a>
            </div>
          </div>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="h-5 w-5 text-gray-400" />
          </button>
        )}
      </div>
    </div>
  )
}

export default ErrorBanner
