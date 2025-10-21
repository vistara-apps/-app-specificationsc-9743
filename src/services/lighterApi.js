import axios from 'axios'
import { API_CONFIG } from '../config/api.config'

/**
 * Lighter API Service
 * Production-ready integration with Lighter DEX API
 * Documentation: https://apidocs.lighter.xyz/reference/account-1
 */

const { baseUrl: BASE_URL, version: API_VERSION, chainId: DEFAULT_CHAIN_ID, timeout, features } = API_CONFIG

// API Configuration
const config = {
  timeout,
  headers: {
    'Content-Type': 'application/json',
  }
}

if (features.enableLogging) {
  console.log('[Lighter API] Configuration:', {
    baseUrl: BASE_URL,
    version: API_VERSION,
    chainId: DEFAULT_CHAIN_ID,
    features: features
  })
}

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: `${BASE_URL}/${API_VERSION}`,
  ...config
})

// Request interceptor for logging and debugging
if (features.enableLogging) {
  apiClient.interceptors.request.use(
    (config) => {
      console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`)
      return config
    },
    (error) => {
      console.error('[API Request Error]', error)
      return Promise.reject(error)
    }
  )

  // Response interceptor for error handling
  apiClient.interceptors.response.use(
    (response) => {
      console.log(`[API Response] ${response.config.url} - Status: ${response.status}`)
      return response
    },
    (error) => {
      if (error.response) {
        console.error(`[API Error] ${error.response.status} - ${error.config.url}`, error.response.data)
      } else if (error.request) {
        console.error('[API Error] No response received', error.request)
      } else {
        console.error('[API Error]', error.message)
      }
      return Promise.reject(error)
    }
  )
}

/**
 * Cache implementation for API responses
 */
class APICache {
  constructor(ttl = API_CONFIG.cacheTTL) {
    this.cache = new Map()
    this.ttl = ttl
    this.enabled = features.enableCache
  }

  set(key, value) {
    this.cache.set(key, {
      value,
      timestamp: Date.now()
    })
  }

  get(key) {
    if (!this.enabled) return null
    
    const cached = this.cache.get(key)
    if (!cached) return null
    
    const age = Date.now() - cached.timestamp
    if (age > this.ttl) {
      this.cache.delete(key)
      return null
    }
    
    return cached.value
  }

  clear() {
    this.cache.clear()
  }
}

const cache = new APICache()

/**
 * Retry logic for failed requests
 */
const retryRequest = async (fn, retries = API_CONFIG.retries, delay = API_CONFIG.retryDelay) => {
  if (!features.enableRetry) {
    return await fn()
  }
  
  for (let i = 0; i < retries; i++) {
    try {
      return await fn()
    } catch (error) {
      if (i === retries - 1) throw error
      if (features.enableLogging) {
        console.warn(`[Retry] Attempt ${i + 1} failed, retrying in ${delay}ms...`)
      }
      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }
}

/**
 * Get trading statistics and volume data
 * Endpoint: /stats or /markets
 */
export const getTradingStats = async (chainId = 42161) => {
  const cacheKey = `stats-${chainId}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  try {
    const response = await retryRequest(() => 
      apiClient.get(`/stats`, {
        params: { chainId }
      })
    )
    
    const data = response.data
    cache.set(cacheKey, data)
    return data
  } catch (error) {
    console.error('[getTradingStats] Error:', error.message)
    throw new Error('Failed to fetch trading statistics')
  }
}

/**
 * Get market data for all trading pairs
 * Endpoint: /markets
 */
export const getMarkets = async (chainId = 42161) => {
  const cacheKey = `markets-${chainId}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  try {
    const response = await retryRequest(() =>
      apiClient.get(`/markets`, {
        params: { chainId }
      })
    )
    
    const data = response.data
    cache.set(cacheKey, data)
    return data
  } catch (error) {
    console.error('[getMarkets] Error:', error.message)
    throw new Error('Failed to fetch market data')
  }
}

/**
 * Get account information for leaderboard
 * Endpoint: /accounts or /leaderboard
 */
export const getAccounts = async (chainId = 42161, limit = 50, sortBy = 'volume') => {
  const cacheKey = `accounts-${chainId}-${limit}-${sortBy}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  try {
    const response = await retryRequest(() =>
      apiClient.get(`/accounts`, {
        params: {
          chainId,
          limit,
          sortBy
        }
      })
    )
    
    const data = response.data
    cache.set(cacheKey, data)
    return data
  } catch (error) {
    console.error('[getAccounts] Error:', error.message)
    throw new Error('Failed to fetch account data')
  }
}

/**
 * Get specific account details
 * Endpoint: /accounts/:address
 */
export const getAccountDetails = async (address, chainId = 42161) => {
  const cacheKey = `account-${address}-${chainId}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  try {
    const response = await retryRequest(() =>
      apiClient.get(`/accounts/${address}`, {
        params: { chainId }
      })
    )
    
    const data = response.data
    cache.set(cacheKey, data)
    return data
  } catch (error) {
    console.error('[getAccountDetails] Error:', error.message)
    throw new Error(`Failed to fetch account details for ${address}`)
  }
}

/**
 * Get historical candlestick data for charts
 * Endpoint: /candles
 */
export const getCandles = async (marketId, interval = '1h', limit = 100, chainId = 42161) => {
  const cacheKey = `candles-${marketId}-${interval}-${limit}-${chainId}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  try {
    const response = await retryRequest(() =>
      apiClient.get(`/candles`, {
        params: {
          marketId,
          interval,
          limit,
          chainId
        }
      })
    )
    
    const data = response.data
    cache.set(cacheKey, data)
    return data
  } catch (error) {
    console.error('[getCandles] Error:', error.message)
    throw new Error('Failed to fetch candle data')
  }
}

/**
 * Get 24h volume data across all markets
 */
export const get24hVolume = async (chainId = 42161) => {
  try {
    const markets = await getMarkets(chainId)
    
    // Aggregate volume from all markets
    const totalVolume = markets.reduce((acc, market) => {
      return acc + (parseFloat(market.volume24h) || 0)
    }, 0)

    return {
      totalVolume,
      markets,
      timestamp: Date.now()
    }
  } catch (error) {
    console.error('[get24hVolume] Error:', error.message)
    throw new Error('Failed to calculate 24h volume')
  }
}

/**
 * Get open interest data
 */
export const getOpenInterest = async (chainId = 42161) => {
  try {
    const markets = await getMarkets(chainId)
    
    // Aggregate open interest from all markets
    const totalOI = markets.reduce((acc, market) => {
      return acc + (parseFloat(market.openInterest) || 0)
    }, 0)

    return {
      totalOpenInterest: totalOI,
      markets,
      timestamp: Date.now()
    }
  } catch (error) {
    console.error('[getOpenInterest] Error:', error.message)
    throw new Error('Failed to fetch open interest data')
  }
}

/**
 * Get top traders for leaderboard
 */
export const getTopTraders = async (chainId = 42161, limit = 50) => {
  try {
    const accounts = await getAccounts(chainId, limit, 'volume')
    
    return {
      traders: accounts,
      timestamp: Date.now(),
      count: accounts.length
    }
  } catch (error) {
    console.error('[getTopTraders] Error:', error.message)
    throw new Error('Failed to fetch top traders')
  }
}

/**
 * Get aggregated dashboard data in a single call
 * This optimizes by making parallel requests and combining results
 */
export const getDashboardData = async (chainId = 42161, timeframe = '24h') => {
  try {
    // Make parallel requests for better performance
    const [volumeData, openInterestData, tradersData, statsData] = await Promise.all([
      get24hVolume(chainId),
      getOpenInterest(chainId),
      getTopTraders(chainId, 50),
      getTradingStats(chainId)
    ])

    return {
      volume: volumeData,
      openInterest: openInterestData,
      traders: tradersData.traders,
      stats: statsData,
      timestamp: Date.now()
    }
  } catch (error) {
    console.error('[getDashboardData] Error:', error.message)
    throw new Error('Failed to fetch dashboard data')
  }
}

/**
 * Clear all cached data
 */
export const clearCache = () => {
  cache.clear()
  console.log('[Cache] Cleared all cached data')
}

/**
 * Health check for API availability
 */
export const checkHealth = async () => {
  try {
    await apiClient.get('/health', { timeout: 5000 })
    return { status: 'healthy', timestamp: Date.now() }
  } catch (error) {
    return { status: 'unhealthy', error: error.message, timestamp: Date.now() }
  }
}

export {
  DEFAULT_CHAIN_ID
}

export default {
  getTradingStats,
  getMarkets,
  getAccounts,
  getAccountDetails,
  getCandles,
  get24hVolume,
  getOpenInterest,
  getTopTraders,
  getDashboardData,
  clearCache,
  checkHealth,
  DEFAULT_CHAIN_ID
}
