# Lighter API Integration Documentation

## Overview

This dashboard integrates with the **Lighter DEX API** to provide real-time analytics for trading activity on the Lighter decentralized exchange.

**API Documentation**: [https://apidocs.lighter.xyz/reference/account-1](https://apidocs.lighter.xyz/reference/account-1)

## Architecture

### 1. API Service Layer (`src/services/lighterApi.js`)

Production-ready service with:
- **Request/Response Interceptors**: Logging and error handling
- **Caching**: 30-second TTL to reduce API calls
- **Retry Logic**: 3 attempts with exponential backoff
- **Type Safety**: JSDoc annotations for all functions
- **Environment Configuration**: Supports `.env` customization

#### Key Functions

```javascript
// Get all dashboard data in one optimized call
getDashboardData(chainId, timeframe)

// Individual data fetchers
getTradingStats(chainId)
getMarkets(chainId)
getAccounts(chainId, limit, sortBy)
get24hVolume(chainId)
getOpenInterest(chainId)
getTopTraders(chainId, limit)

// Utility functions
clearCache()
checkHealth()
```

### 2. Data Transformation (`src/utils/dataTransformer.js`)

Converts API responses into UI-compatible formats:

- `transformVolumeData()` - Volume chart data
- `transformOpenInterestData()` - Open interest chart data
- `transformTraderData()` - Leaderboard data
- `transformMetricsData()` - Dashboard metrics

### 3. Data Context (`src/context/DataContext.jsx`)

React Context providing:
- Centralized state management
- Auto-refresh at configurable intervals
- Error handling and loading states
- Cache management

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```bash
# Lighter API Configuration
VITE_LIGHTER_API_URL=https://api.lighter.xyz
VITE_LIGHTER_API_VERSION=v1
VITE_CHAIN_ID=42161

# Refresh interval in milliseconds (default: 30000 = 30 seconds)
VITE_REFRESH_INTERVAL=30000

# Cache TTL in milliseconds (default: 30000 = 30 seconds)
VITE_CACHE_TTL=30000
```

### Supported Networks

- **Arbitrum Mainnet** (Chain ID: 42161) - Default
- Other networks as supported by Lighter API

## API Endpoints Used

### 1. Trading Statistics
```
GET /v1/stats?chainId=42161
```
Returns overall trading statistics including volume and user counts.

### 2. Markets Data
```
GET /v1/markets?chainId=42161
```
Returns data for all trading pairs including 24h volume and open interest.

### 3. Account Leaderboard
```
GET /v1/accounts?chainId=42161&limit=50&sortBy=volume
```
Returns top traders sorted by volume.

### 4. Account Details
```
GET /v1/accounts/:address?chainId=42161
```
Returns detailed information for a specific account.

### 5. Candlestick Data
```
GET /v1/candles?marketId=XXX&interval=1h&limit=100&chainId=42161
```
Returns historical price data for charts.

## Features

### Error Handling

1. **Request Interceptors**: Log all API requests
2. **Response Interceptors**: Handle HTTP errors gracefully
3. **Retry Logic**: Automatically retry failed requests up to 3 times
4. **Error Banner**: User-friendly error messages with retry button
5. **Fallback Data**: Display empty states when API is unavailable

### Performance Optimization

1. **Caching**: 30-second cache reduces redundant API calls
2. **Parallel Requests**: `getDashboardData()` fetches all data simultaneously
3. **Auto-refresh**: Configurable refresh interval (default: 30s)
4. **Request Debouncing**: Prevents rapid successive calls

### UI Features

1. **Live Status Indicator**: Shows connection status in header
2. **Loading States**: Skeleton screens during data fetch
3. **Error States**: Informative error messages with recovery options
4. **Auto-refresh**: Keeps data current without manual refresh
5. **Manual Refresh**: Refresh button with loading animation

## Data Flow

```
User Action / Auto-refresh
        ↓
DataContext.fetchData()
        ↓
lighterApi.getDashboardData()
        ↓
[Check Cache] → [API Request] → [Retry on Failure]
        ↓
dataTransformer.transform*()
        ↓
Update React State
        ↓
Re-render Components
```

## Testing the Integration

### 1. Check API Connection

Open browser console and look for:
```
[Lighter API] Configuration: { baseUrl: "...", version: "v1", chainId: 42161 }
[API Request] GET /v1/stats
[API Response] /v1/stats - Status: 200
```

### 2. Verify Data Flow

1. Open DevTools → Network tab
2. Filter by "lighter.xyz"
3. Refresh the page
4. Verify API calls are being made and returning data

### 3. Test Error Handling

1. Disconnect from internet
2. Observe error banner appears
3. Click "Retry" button
4. Verify error recovery when connection restored

### 4. Test Caching

1. Open console
2. Refresh page multiple times within 30 seconds
3. Verify cached data is used (no new API calls)

## Production Checklist

- [x] Environment variables configured
- [x] API error handling implemented
- [x] Request retry logic added
- [x] Response caching implemented
- [x] Loading states for all components
- [x] Error boundaries and fallbacks
- [x] Production-ready logging
- [x] Type safety with JSDoc
- [x] Auto-refresh functionality
- [x] Manual refresh capability
- [x] Health check endpoint
- [x] User-friendly error messages

## Troubleshooting

### No Data Displayed

1. Check console for API errors
2. Verify environment variables are set correctly
3. Check network tab for failed requests
4. Try manual refresh button

### API Rate Limiting

If you encounter rate limiting:
1. Increase `VITE_REFRESH_INTERVAL` to reduce request frequency
2. Increase `VITE_CACHE_TTL` to cache data longer

### CORS Issues

If running locally and experiencing CORS errors:
1. Ensure you're using the correct API URL
2. Check if API supports CORS for your domain
3. Consider using a proxy for development

## Future Enhancements

1. **Historical Data**: Integrate candlestick API for historical charts
2. **Real-time Updates**: WebSocket integration for live data
3. **Advanced Filtering**: Filter traders by various metrics
4. **Export Functionality**: Export data to CSV/JSON
5. **Customizable Metrics**: Allow users to choose displayed metrics
6. **Multi-chain Support**: Switch between different networks
7. **Performance Monitoring**: Track API response times

## Support

- **API Documentation**: https://apidocs.lighter.xyz
- **GitHub Repository**: https://github.com/vistara-apps/-app-specificationsc-9743
- **Issue Tracker**: Submit issues via Linear (ZAA-4874)
