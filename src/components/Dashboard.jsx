import React from 'react'
import MetricsCards from './MetricsCards'
import VolumeChart from './VolumeChart'
import OpenInterestChart from './OpenInterestChart'
import TraderLeaderboard from './TraderLeaderboard'
import TimeframeSelector from './TimeframeSelector'

const Dashboard = () => {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header with timeframe selector */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Analytics Overview</h2>
          <p className="text-gray-400 mt-1">Real-time trading metrics and insights</p>
        </div>
        <TimeframeSelector />
      </div>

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