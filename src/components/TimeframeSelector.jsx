import React from 'react'
import { useData } from '../context/DataContext'

const TimeframeSelector = () => {
  const { timeframe, setTimeframe } = useData()

  const timeframes = [
    { value: '1h', label: '1H' },
    { value: '4h', label: '4H' },
    { value: '24h', label: '24H' },
    { value: '7d', label: '7D' },
    { value: '30d', label: '30D' }
  ]

  return (
    <div className="flex items-center space-x-1 bg-white/10 rounded-lg p-1">
      {timeframes.map((tf) => (
        <button
          key={tf.value}
          onClick={() => setTimeframe(tf.value)}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            timeframe === tf.value
              ? 'bg-primary-600 text-white shadow-lg'
              : 'text-gray-300 hover:text-white hover:bg-white/10'
          }`}
        >
          {tf.label}
        </button>
      ))}
    </div>
  )
}

export default TimeframeSelector