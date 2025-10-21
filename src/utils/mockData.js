import { format, subDays, subHours } from 'date-fns'

const generateTimeSeriesData = (days, baseValue, volatility = 0.1) => {
  const data = []
  let value = baseValue
  
  for (let i = days; i >= 0; i--) {
    const date = subDays(new Date(), i)
    const change = (Math.random() - 0.5) * volatility * value
    value = Math.max(0, value + change)
    
    data.push({
      date: format(date, 'MMM dd'),
      value: Math.round(value),
      timestamp: date.getTime()
    })
  }
  
  return data
}

const generateHourlyData = (hours, baseValue, volatility = 0.05) => {
  const data = []
  let value = baseValue
  
  for (let i = hours; i >= 0; i--) {
    const date = subHours(new Date(), i)
    const change = (Math.random() - 0.5) * volatility * value
    value = Math.max(0, value + change)
    
    data.push({
      date: format(date, 'HH:mm'),
      value: Math.round(value),
      timestamp: date.getTime()
    })
  }
  
  return data
}

const generateTraders = () => {
  const traders = []
  const names = ['CryptoWhale', 'DeFiMaster', 'LiquidityKing', 'ArbitrageBot', 'YieldFarmer', 'FlashLoan', 'MEVHunter', 'GridTrader']
  
  for (let i = 0; i < 50; i++) {
    traders.push({
      id: i + 1,
      address: `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 4)}`,
      name: names[Math.floor(Math.random() * names.length)] + (i + 1),
      volume: Math.round(Math.random() * 10000000 + 100000),
      trades: Math.round(Math.random() * 1000 + 10),
      pnl: Math.round((Math.random() - 0.3) * 500000),
      winRate: Math.round(Math.random() * 40 + 50),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`
    })
  }
  
  return traders.sort((a, b) => b.volume - a.volume)
}

export const mockApiData = {
  generateData: (timeframe) => {
    const isHourly = timeframe === '1h' || timeframe === '4h'
    const periods = isHourly ? (timeframe === '1h' ? 24 : 96) : 30
    
    const volume = isHourly 
      ? generateHourlyData(periods, 2500000, 0.08)
      : generateTimeSeriesData(periods, 2500000, 0.15)
      
    const openInterest = isHourly
      ? generateHourlyData(periods, 15000000, 0.05)
      : generateTimeSeriesData(periods, 15000000, 0.1)

    const currentVolume = volume[volume.length - 1]?.value || 0
    const currentOI = openInterest[openInterest.length - 1]?.value || 0
    const prevVolume = volume[volume.length - 2]?.value || 0
    const prevOI = openInterest[openInterest.length - 2]?.value || 0

    return {
      volume,
      openInterest,
      traders: generateTraders(),
      metrics: {
        totalVolume: currentVolume,
        volumeChange: ((currentVolume - prevVolume) / prevVolume * 100).toFixed(2),
        openInterest: currentOI,
        oiChange: ((currentOI - prevOI) / prevOI * 100).toFixed(2),
        activeTraders: Math.round(Math.random() * 1000 + 500),
        tradersChange: ((Math.random() - 0.5) * 20).toFixed(1),
        avgTradeSize: Math.round(currentVolume / 1000),
        tradeSizeChange: ((Math.random() - 0.5) * 30).toFixed(1)
      }
    }
  }
}