import React, { useState } from 'react'
import MetricsCards from './MetricsCards'
import VolumeChart from './VolumeChart'
import OpenInterestChart from './OpenInterestChart'
import TraderLeaderboard from './TraderLeaderboard'
import TimeframeSelector from './TimeframeSelector'
import ErrorBanner from './ErrorBanner'
import { useData } from '../context/DataContext'

const Dashboard = () => {
  const { error } = useData()
  const [dismissedError, setDismissedError] = useState(false)

  const shouldShowError = error && !dismissedError

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header with timeframe selector */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Analytics Overview</h2>
          <p className="text-gray-400 mt-1">Real-time trading metrics from Lighter API</p>
        </div>
        <TimeframeSelector />
      </div>

      {/* Error Banner */}
      {shouldShowError && (
        <ErrorBanner 
          error={error} 
          onDismiss={() => setDismissedError(true)}
        />
      )}

      {/* Metrics Cards */}
      <MetricsCards />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <VolumeChart />
        <OpenInterestChart />
      </div>

      {/* Leaderboard */}
      <TraderLeaderboard />
    </div>
  )
}

export default Dashboard