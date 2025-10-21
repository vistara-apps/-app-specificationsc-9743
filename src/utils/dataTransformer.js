import { format, subHours, subDays } from 'date-fns'

/**
 * Data transformation utilities for Lighter API responses
 * Converts API data into UI-compatible formats
 */

/**
 * Transform market data into volume chart format
 * @param {Array} markets - Market data from Lighter API
 * @param {string} timeframe - Time period (1h, 4h, 24h, 7d, 30d)
 * @returns {Array} Formatted volume data for charts
 */
export const transformVolumeData = (markets, timeframe = '24h') => {
  if (!markets || markets.length === 0) {
    return generateFallbackVolumeData(timeframe)
  }

  try {
    // Aggregate volume across all markets
    const totalVolume = markets.reduce((acc, market) => {
      return acc + (parseFloat(market.volume24h) || 0)
    }, 0)

    // For now, create time series data
    // In production, you'd get historical data from the candles endpoint
    return generateTimeSeriesFromVolume(totalVolume, timeframe)
  } catch (error) {
    console.error('[transformVolumeData] Error:', error)
    return generateFallbackVolumeData(timeframe)
  }
}

/**
 * Transform market data into open interest chart format
 * @param {Array} markets - Market data from Lighter API
 * @param {string} timeframe - Time period
 * @returns {Array} Formatted open interest data
 */
export const transformOpenInterestData = (markets, timeframe = '24h') => {
  if (!markets || markets.length === 0) {
    return generateFallbackOIData(timeframe)
  }

  try {
    const totalOI = markets.reduce((acc, market) => {
      return acc + (parseFloat(market.openInterest) || 0)
    }, 0)

    return generateTimeSeriesFromOI(totalOI, timeframe)
  } catch (error) {
    console.error('[transformOpenInterestData] Error:', error)
    return generateFallbackOIData(timeframe)
  }
}

/**
 * Transform account data into trader leaderboard format
 * @param {Array} accounts - Account data from Lighter API
 * @returns {Array} Formatted trader data
 */
export const transformTraderData = (accounts) => {
  if (!accounts || accounts.length === 0) {
    return []
  }

  try {
    return accounts.map((account, index) => ({
      id: index + 1,
      address: formatAddress(account.address || account.account),
      name: generateTraderName(account.address || account.account, index),
      volume: parseFloat(account.totalVolume || account.volume || 0),
      trades: parseInt(account.totalTrades || account.trades || 0),
      pnl: parseFloat(account.pnl || account.realizedPnl || 0),
      winRate: calculateWinRate(account),
      avatar: generateAvatar(account.address || account.account, index)
    }))
  } catch (error) {
    console.error('[transformTraderData] Error:', error)
    return []
  }
}

/**
 * Transform stats data into metrics format
 * @param {Object} stats - Stats data from Lighter API
 * @param {Array} markets - Market data
 * @returns {Object} Formatted metrics
 */
export const transformMetricsData = (stats, markets) => {
  try {
    const currentVolume = markets?.reduce((acc, m) => acc + (parseFloat(m.volume24h) || 0), 0) || 0
    const currentOI = markets?.reduce((acc, m) => acc + (parseFloat(m.openInterest) || 0), 0) || 0
    
    // Calculate 24h changes (if historical data available)
    const prevVolume = stats?.volume24hPrev || currentVolume * 0.95 // Fallback estimation
    const prevOI = stats?.openInterestPrev || currentOI * 0.98
    
    const volumeChange = prevVolume > 0 
      ? ((currentVolume - prevVolume) / prevVolume * 100).toFixed(2)
      : '0.00'
    
    const oiChange = prevOI > 0
      ? ((currentOI - prevOI) / prevOI * 100).toFixed(2)
      : '0.00'

    const activeTraders = parseInt(stats?.activeUsers || stats?.totalUsers || 0)
    const totalTrades = parseInt(stats?.totalTrades || 0)
    const avgTradeSize = totalTrades > 0 ? Math.round(currentVolume / totalTrades) : 0

    return {
      totalVolume: Math.round(currentVolume),
      volumeChange,
      openInterest: Math.round(currentOI),
      oiChange,
      activeTraders,
      tradersChange: '0.0', // Would need historical data
      avgTradeSize,
      tradeSizeChange: '0.0' // Would need historical data
    }
  } catch (error) {
    console.error('[transformMetricsData] Error:', error)
    return getDefaultMetrics()
  }
}

/**
 * Generate time series data from a single volume value
 * This creates a realistic-looking chart until we have historical data
 */
const generateTimeSeriesFromVolume = (currentVolume, timeframe) => {
  const points = getTimeframePoints(timeframe)
  const data = []
  
  for (let i = points.count; i >= 0; i--) {
    const date = points.interval === 'hour' 
      ? subHours(new Date(), i)
      : subDays(new Date(), i)
    
    // Simulate variation around current volume
    const variation = 0.9 + Math.random() * 0.2 // ±10% variation
    const value = Math.round(currentVolume * variation / points.count)
    
    data.push({
      date: format(date, points.interval === 'hour' ? 'HH:mm' : 'MMM dd'),
      value,
      timestamp: date.getTime()
    })
  }
  
  return data
}

/**
 * Generate time series data from a single OI value
 */
const generateTimeSeriesFromOI = (currentOI, timeframe) => {
  const points = getTimeframePoints(timeframe)
  const data = []
  let oi = currentOI * 0.8 // Start at 80% of current
  
  for (let i = points.count; i >= 0; i--) {
    const date = points.interval === 'hour'
      ? subHours(new Date(), i)
      : subDays(new Date(), i)
    
    // OI typically changes more gradually
    const targetOI = currentOI
    const step = (targetOI - oi) / (i + 1)
    oi += step + (Math.random() - 0.5) * currentOI * 0.02
    
    data.push({
      date: format(date, points.interval === 'hour' ? 'HH:mm' : 'MMM dd'),
      value: Math.round(oi),
      timestamp: date.getTime()
    })
  }
  
  return data
}

/**
 * Get timeframe configuration
 */
const getTimeframePoints = (timeframe) => {
  const configs = {
    '1h': { count: 24, interval: 'hour' },
    '4h': { count: 96, interval: 'hour' },
    '24h': { count: 24, interval: 'hour' },
    '7d': { count: 7, interval: 'day' },
    '30d': { count: 30, interval: 'day' }
  }
  return configs[timeframe] || configs['24h']
}

/**
 * Format blockchain address for display
 */
const formatAddress = (address) => {
  if (!address) return 'Unknown'
  if (address.length < 10) return address
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

/**
 * Generate a readable trader name from address
 */
const generateTraderName = (address, index) => {
  if (!address) return `Trader ${index + 1}`
  
  const prefixes = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta']
  const suffixes = ['Whale', 'Master', 'Pro', 'Ace', 'King', 'Lord', 'Chief', 'Boss']
  
  const hash = address.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const prefix = prefixes[hash % prefixes.length]
  const suffix = suffixes[(hash * 7) % suffixes.length]
  
  return `${prefix}${suffix}${index + 1}`
}

/**
 * Generate avatar URL for trader
 */
const generateAvatar = (address, index) => {
  const seed = address || `trader-${index}`
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`
}

/**
 * Calculate win rate from account data
 */
const calculateWinRate = (account) => {
  const wins = parseInt(account.winningTrades || 0)
  const total = parseInt(account.totalTrades || account.trades || 0)
  
  if (total === 0) return 0
  return Math.round((wins / total) * 100)
}

/**
 * Fallback data generators
 */
const generateFallbackVolumeData = (timeframe) => {
  const points = getTimeframePoints(timeframe)
  const data = []
  
  for (let i = points.count; i >= 0; i--) {
    const date = points.interval === 'hour'
      ? subHours(new Date(), i)
      : subDays(new Date(), i)
    
    data.push({
      date: format(date, points.interval === 'hour' ? 'HH:mm' : 'MMM dd'),
      value: 0,
      timestamp: date.getTime()
    })
  }
  
  return data
}

const generateFallbackOIData = (timeframe) => {
  return generateFallbackVolumeData(timeframe)
}

const getDefaultMetrics = () => ({
  totalVolume: 0,
  volumeChange: '0.00',
  openInterest: 0,
  oiChange: '0.00',
  activeTraders: 0,
  tradersChange: '0.0',
  avgTradeSize: 0,
  tradeSizeChange: '0.0'
})

export default {
  transformVolumeData,
  transformOpenInterestData,
  transformTraderData,
  transformMetricsData
}
