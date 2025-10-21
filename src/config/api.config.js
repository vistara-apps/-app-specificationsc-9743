/**
 * API Configuration
 * Centralized configuration for Lighter API integration
 */

export const API_CONFIG = {
  // Base API settings
  baseUrl: import.meta.env.VITE_LIGHTER_API_URL || 'https://api.lighter.xyz',
  version: import.meta.env.VITE_LIGHTER_API_VERSION || 'v1',
  chainId: parseInt(import.meta.env.VITE_CHAIN_ID) || 42161,
  
  // Request settings
  timeout: 10000, // 10 seconds
  retries: 3,
  retryDelay: 1000, // 1 second
  
  // Cache settings
  cacheTTL: parseInt(import.meta.env.VITE_CACHE_TTL) || 30000, // 30 seconds
  
  // Refresh settings
  refreshInterval: parseInt(import.meta.env.VITE_REFRESH_INTERVAL) || 30000, // 30 seconds
  
  // Endpoints
  endpoints: {
    stats: '/stats',
    markets: '/markets',
    accounts: '/accounts',
    candles: '/candles',
    health: '/health'
  },
  
  // Chain configurations
  chains: {
    arbitrum: {
      id: 42161,
      name: 'Arbitrum One',
      explorer: 'https://arbiscan.io'
    }
  },
  
  // Feature flags
  features: {
    enableCache: true,
    enableRetry: true,
    enableLogging: true,
    enableAutoRefresh: true
  }
}

export const getChainInfo = (chainId) => {
  return Object.values(API_CONFIG.chains).find(chain => chain.id === chainId) || API_CONFIG.chains.arbitrum
}

export default API_CONFIG
