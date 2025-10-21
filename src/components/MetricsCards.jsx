import React from 'react'
import { TrendingUp, TrendingDown, DollarSign, Users, Activity, BarChart3 } from 'lucide-react'
import { useData } from '../context/DataContext'

const MetricCard = ({ title, value, change, icon: Icon, prefix = '', suffix = '' }) => {
  const isPositive = parseFloat(change) > 0
  const isNeutral = parseFloat(change) === 0

  return (
    <div className="glass-effect rounded-xl p-6 hover:bg-white/5 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-primary-500/20 rounded-lg">
          <Icon className="h-5 w-5 text-primary-400" />
        </div>
        <div className={`flex items-center space-x-1 text-sm font-medium ${
          isNeutral ? 'text-gray-400' : isPositive ? 'text-green-400' : 'text-red-400'
        }`}>
          {!isNeutral && (isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />)}
          <span>{change}%</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
        <p className="text-2xl font-bold text-white">
          {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
        </p>
      </div>
    </div>
  )
}

const MetricsCards = () => {
  const { metrics, loading } = useData()

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-effect rounded-xl p-6 animate-pulse">
            <div className="h-6 bg-white/10 rounded mb-4"></div>
            <div className="h-4 bg-white/10 rounded mb-2"></div>
            <div className="h-8 bg-white/10 rounded"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      <MetricCard
        title="Total Volume (24h)"
        value={metrics.totalVolume}
        change={metrics.volumeChange}
        icon={DollarSign}
        prefix="$"
      />
      <MetricCard
        title="Open Interest"
        value={metrics.openInterest}
        change={metrics.oiChange}
        icon={BarChart3}
        prefix="$"
      />
      <MetricCard
        title="Active Traders"
        value={metrics.activeTraders}
        change={metrics.tradersChange}
        icon={Users}
      />
      <MetricCard
        title="Avg Trade Size"
        value={metrics.avgTradeSize}
        change={metrics.tradeSizeChange}
        icon={Activity}
        prefix="$"
      />
    </div>
  )
}

export default MetricsCards