# Lighter DEX Analytics Dashboard

A modern, production-ready analytics dashboard for Lighter DEX, showcasing real-time trading metrics, volume data, open interest, and trader leaderboards.

![Dashboard](https://img.shields.io/badge/Status-Production%20Ready-success)
![API](https://img.shields.io/badge/API-Lighter%20DEX-blue)
![React](https://img.shields.io/badge/React-18.2.0-61dafb)
![Vite](https://img.shields.io/badge/Vite-5.4.21-646cff)

## 🚀 Features

### Real-time Data
- **Live Trading Metrics**: 24h volume, open interest, active traders
- **Volume Charts**: Interactive area charts with historical data
- **Open Interest Tracking**: Monitor market liquidity trends
- **Trader Leaderboard**: Top 50 traders ranked by volume

### Production-Ready Architecture
- **Lighter API Integration**: Direct integration with official Lighter DEX API
- **Smart Caching**: 30-second cache to optimize API usage
- **Error Handling**: Comprehensive error boundaries and retry logic
- **Auto-refresh**: Configurable refresh intervals (default: 30s)
- **Loading States**: Skeleton screens and smooth transitions
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop

### Modern UI/UX
- **Glass Morphism**: Beautiful frosted glass effects
- **Dark Theme**: Easy on the eyes for extended monitoring
- **Smooth Animations**: Polished transitions and interactions
- **Live Status Indicator**: Real-time connection status
- **Search & Filter**: Find traders quickly
- **Multiple Sort Options**: Sort leaderboard by volume, PnL, trades, or win rate

## 📋 Prerequisites

- Node.js 16+ and npm
- Internet connection for API access

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone https://github.com/vistara-apps/-app-specificationsc-9743.git
cd -app-specificationsc-9743
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment** (optional)
```bash
cp .env.example .env
# Edit .env with your preferred settings
```

4. **Start development server**
```bash
npm run dev
```

5. **Open in browser**
```
http://localhost:5173
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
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

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🏗️ Project Structure

```
/workspace
├── src/
│   ├── components/          # React components
│   │   ├── Dashboard.jsx    # Main dashboard layout
│   │   ├── MetricsCards.jsx # Key metrics display
│   │   ├── VolumeChart.jsx  # Volume visualization
│   │   ├── OpenInterestChart.jsx
│   │   ├── TraderLeaderboard.jsx
│   │   ├── ErrorBanner.jsx  # Error handling UI
│   │   └── ...
│   ├── context/
│   │   └── DataContext.jsx  # State management
│   ├── services/
│   │   └── lighterApi.js    # API integration layer
│   ├── utils/
│   │   ├── dataTransformer.js # Data transformation
│   │   └── mockData.js      # Legacy mock data
│   └── main.jsx
├── API_INTEGRATION.md       # Detailed API docs
├── .env.example            # Environment template
└── package.json
```

## 🔌 API Integration

This dashboard integrates with the **Lighter DEX API** for real-time data.

### Key Endpoints Used

- `GET /v1/stats` - Trading statistics
- `GET /v1/markets` - Market data for all pairs
- `GET /v1/accounts` - Trader leaderboard
- `GET /v1/candles` - Historical candlestick data

### Features

✅ **Smart Caching**: Reduces API calls with intelligent caching  
✅ **Retry Logic**: Automatic retry on failures (3 attempts)  
✅ **Error Recovery**: Graceful degradation and user-friendly errors  
✅ **Parallel Requests**: Optimized data fetching  
✅ **Type Safety**: JSDoc annotations throughout  

See [API_INTEGRATION.md](./API_INTEGRATION.md) for detailed documentation.

## 🎨 Tech Stack

- **Frontend**: React 18.2 with Hooks
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS 3.4
- **Charts**: Recharts 2.8
- **Icons**: Lucide React
- **HTTP Client**: Axios 1.6
- **Date Utils**: date-fns 2.30

## 📱 Responsive Design

The dashboard is fully responsive:
- **Mobile**: Optimized single-column layout
- **Tablet**: Two-column grid for charts
- **Desktop**: Full multi-column layout with sidebar

## 🔍 Features Breakdown

### Metrics Cards
- Total 24h Volume with % change
- Open Interest with trend indicator
- Active Traders count
- Average Trade Size

### Volume Chart
- Interactive area chart
- Historical data visualization
- Tooltips with detailed information
- Responsive design

### Open Interest Chart
- Track market liquidity
- Trend analysis
- Multi-timeframe support

### Trader Leaderboard
- Top 50 traders by volume
- Search functionality
- Multiple sort options (Volume, PnL, Trades, Win Rate)
- Detailed trader statistics
- Avatar generation
- Address truncation

### Timeframe Selector
- 1 Hour
- 4 Hours
- 24 Hours
- 7 Days
- 30 Days

## 🐛 Troubleshooting

### No Data Displayed

1. Open browser DevTools (F12)
2. Check Console for errors
3. Verify API endpoints in Network tab
4. Try manual refresh button in header

### API Connection Issues

1. Verify internet connection
2. Check if Lighter API is accessible
3. Review environment variables
4. Check browser console for CORS errors

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 🚀 Deployment

### Vistara Deployment

This app is designed to be deployed as a Vistara mini-app.

### Docker Deployment

```bash
docker build -t lighter-dex-dashboard .
docker run -p 5173:5173 lighter-dex-dashboard
```

### Other Platforms

The built static files in `dist/` can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## 📊 Performance

- **Build Size**: ~626 KB (minified)
- **Load Time**: < 2s on average
- **API Response**: Cached for 30s
- **Refresh Rate**: 30s (configurable)

## 🔐 Security

- No API keys required (public API)
- HTTPS enforced for API calls
- Input validation on all user inputs
- XSS protection via React
- No sensitive data stored

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is part of the Vistara Apps ecosystem.

## 🔗 Links

- **API Documentation**: [Lighter API Docs](https://apidocs.lighter.xyz/reference/account-1)
- **GitHub Repository**: [vistara-apps/-app-specificationsc-9743](https://github.com/vistara-apps/-app-specificationsc-9743)
- **Linear Issue**: ZAA-4874

## 🎯 Roadmap

- [ ] WebSocket integration for real-time updates
- [ ] Historical candlestick charts
- [ ] Multi-chain support
- [ ] Export data functionality
- [ ] Advanced filtering options
- [ ] User authentication for personalized views
- [ ] Custom alerts and notifications

## 📞 Support

For issues or questions:
1. Check [API_INTEGRATION.md](./API_INTEGRATION.md)
2. Review browser console for errors
3. Submit issues via Linear (ZAA-4874)

---

**Built with ❤️ for the Lighter DEX community**
