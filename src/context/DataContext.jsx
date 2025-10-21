import React, { createContext, useContext, useState, useEffect } from 'react'
import { mockApiData } from '../utils/mockData'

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
  const [refreshInterval, setRefreshInterval] = useState(30000) // 30 seconds

  const fetchData = async () => {
    try {
      setData(prev => ({ ...prev, loading: true, error: null }))
      
      // Simulate API calls to Dune/DefiLlama
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newData = mockApiData.generateData(timeframe)
      
      setData({
        ...newData,
        loading: false,
        error: null
      })
    } catch (error) {
      setData(prev => ({
        ...prev,
        loading: false,
        error: error.message || 'Failed to fetch data'
      }))
    }
  }

  useEffect(() => {
    fetchData()
  }, [timeframe])

  useEffect(() => {
    const interval = setInterval(fetchData, refreshInterval)
    return () => clearInterval(interval)
  }, [refreshInterval])

  const value = {
    ...data,
    timeframe,
    setTimeframe,
    refreshData: fetchData,
    setRefreshInterval
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}