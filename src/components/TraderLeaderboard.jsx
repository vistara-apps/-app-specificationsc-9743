import React, { useState } from 'react'
import { Trophy, TrendingUp, TrendingDown, Search, Filter } from 'lucide-react'
import { useData } from '../context/DataContext'

const TraderRow = ({ trader, rank }) => {
  const isProfitable = trader.pnl > 0

  return (
    <tr className="hover:bg-white/5 transition-colors border-b border-white/10">
      <td className="px-4 py-3">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            {rank <= 3 ? (
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                rank === 1 ? 'bg-yellow-500 text-yellow-900' :
                rank === 2 ? 'bg-gray-400 text-gray-900' :
                'bg-orange-500 text-orange-900'
              }`}>
                {rank}
              </div>
            ) : (
              <span className="text-gray-400 text-sm font-medium w-6 text-center">{rank}</span>
            )}
          </div>
          <div className="flex items-center space-x-3">
            <img
              src={trader.avatar}
              alt=""
              className="w-8 h-8 rounded-full"
            />
            <div>
              <p className="text-white font-medium">{trader.name}</p>
              <p className="text-gray-400 text-xs font-mono">{trader.address}</p>
            </div>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-right">
        <span className="text-white font-semibold">${trader.volume.toLocaleString()}</span>
      </td>
      <td className="px-4 py-3 text-right">
        <span className="text-gray-300">{trader.trades}</span>
      </td>
      <td className="px-4 py-3 text-right">
        <div className="flex items-center justify-end space-x-1">
          {isProfitable ? (
            <TrendingUp className="h-4 w-4 text-green-400" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-400" />
          )}
          <span className={`font-semibold ${isProfitable ? 'text-green-400' : 'text-red-400'}`}>
            ${Math.abs(trader.pnl).toLocaleString()}
          </span>
        </div>
      </td>
      <td className="px-4 py-3 text-right">
        <span className="text-gray-300">{trader.winRate}%</span>
      </td>
    </tr>
  )
}

const TraderLeaderboard = () => {
  const { traders, loading } = useData()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('volume')

  const filteredTraders = traders
    .filter(trader => 
      trader.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trader.address.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'volume': return b.volume - a.volume
        case 'pnl': return b.pnl - a.pnl
        case 'trades': return b.trades - a.trades
        case 'winRate': return b.winRate - a.winRate
        default: return 0
      }
    })
    .slice(0, 20)

  return (
    <div className="glass-effect rounded-xl overflow-hidden">
      <div className="p-6 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Trophy className="h-5 w-5 text-yellow-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Trader Leaderboard</h3>
              <p className="text-gray-400 text-sm">Top performers by trading volume</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search traders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
            >
              <option value="volume">Sort by Volume</option>
              <option value="pnl">Sort by PnL</option>
              <option value="trades">Sort by Trades</option>
              <option value="winRate">Sort by Win Rate</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
          <p className="text-gray-400 mt-2">Loading leaderboard...</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Trader
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Volume
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Trades
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                  PnL
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Win Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTraders.map((trader, index) => (
                <TraderRow key={trader.id} trader={trader} rank={index + 1} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default TraderLeaderboard