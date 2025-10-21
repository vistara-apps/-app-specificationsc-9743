import React, { createContext, useContext, useState, useEffect } from 'react'
import { getDashboardData, clearCache, DEFAULT_CHAIN_ID } from '../services/lighterApi'
import {
  transformVolumeData,
  transformOpenInterestData,
  transformTraderData,
  transformMetricsData
} from '../utils/dataTransformer'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const [data, setData] = useState({
    volume: [],
    openInterest: [],
    traders: [],
    metrics: {},
    loading: true,
    error: null
  })

  const [timeframe, setTimeframe] = useState('24h')
  const [refreshInterval, setRefreshInterval] = useState(
    parseInt(import.meta.env.VITE_REFRESH_INTERVAL) || 30000
  )
  const [chainId] = useState(DEFAULT_CHAIN_ID)

  const fetchData = async () => {
    try {
      setData(prev => ({ ...prev, loading: true, error: null }))
      
      // Fetch data from Lighter API
      const apiData = await getDashboardData(chainId, timeframe)
      
      // Transform API data for UI consumption
      const volume = transformVolumeData(apiData.volume.markets, timeframe)
      const openInterest = transformOpenInterestData(apiData.openInterest.markets, timeframe)
      const traders = transformTraderData(apiData.traders)
      const metrics = transformMetricsData(apiData.stats, apiData.volume.markets)
      
      setData({
        volume,
        openInterest,
        traders,
        metrics,
        loading: false,
        error: null
      })
    } catch (error) {
      console.error('[DataContext] Error fetching data:', error)
      setData(prev => ({
        ...prev,
        loading: false,
        error: error.message || 'Failed to fetch data from Lighter API'
      }))
    }
  }

  // Fetch data when timeframe changes
  useEffect(() => {
    fetchData()
  }, [timeframe])

  // Auto-refresh data at specified interval
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('[DataContext] Auto-refreshing data...')
      fetchData()
    }, refreshInterval)
    
    return () => clearInterval(interval)
  }, [refreshInterval, timeframe, chainId])

  // Clear cache on unmount
  useEffect(() => {
    return () => {
      clearCache()
    }
  }, [])

  const value = {
    ...data,
    timeframe,
    setTimeframe,
    refreshData: fetchData,
    setRefreshInterval,
    chainId
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}