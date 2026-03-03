# ⚡ EnergyWatch Pro — Energy Market Monitoring Dashboard

Built with the **Quasar Framework** (Vue 3) and powered by the **EIA Open Data API** (100% free).

## Features
- 📊 **Top 10 Market Movers** dashboard table with live sparklines
- 🃏 **Market Cards** grid with 14-day sparklines & change badges
- 📈 **30-Day Price History** charts per commodity (ECharts)
- 🔴🟢 **Gainers / Losers** panels
- 🔔 **Price Alerts** — set above/below thresholds per commodity
- 🔄 **Auto-refresh** (configurable interval: 15s – 5min)
- 🌙 **Dark / Light mode** toggle
- 🟠 **Demo mode** (no API key needed — simulated realistic data)

## Markets Covered
| Category    | Markets                                      |
|-------------|----------------------------------------------|
| Petroleum   | WTI Crude, Brent Crude, Brent Europe, Diesel, Jet Fuel |
| Natural Gas | Henry Hub spot price                         |
| Coal        | US Average coal price                        |
| Electricity | Mid-Atlantic, New England, S. Central retail |

## Quick Start

```bash
# 1. Install Quasar CLI globally
npm install -g @quasar/cli

# 2. Install dependencies
npm install

# 3. (Optional) Add free EIA API key
cp .env.example .env
# Edit .env and set VITE_EIA_API_KEY=<your_key>
# Register free at: https://www.eia.gov/opendata/register.php

# 4. Run dev server
quasar dev
```

## Get a Free EIA API Key
1. Go to https://www.eia.gov/opendata/register.php
2. Fill out the short form — instant approval
3. Copy the key into your `.env` file

## Free APIs Used
| API            | Provider                         | Cost  | Data                         |
|----------------|----------------------------------|-------|------------------------------|
| EIA Open Data  | U.S. Energy Info. Administration | FREE  | Oil, Gas, Coal, Electricity  |
| Energy-Charts  | Fraunhofer ISE                   | FREE  | European electricity         |

## Project Structure
```
src/
├── boot/axios.js               # API client setup
├── components/
│   ├── MarketCard.vue           # Individual market tile
│   ├── SparklineChart.vue       # Inline SVG sparkline (no deps)
│   ├── PriceHistoryChart.vue    # ECharts 30-day chart
│   └── GainerLoserList.vue
├── layouts/MainLayout.vue       # App shell + nav drawer
├── pages/
│   ├── DashboardPage.vue        # Main dashboard
│   ├── MarketDetailPage.vue     # Detailed commodity view
│   ├── AlertsPage.vue           # Price alerts
│   └── SettingsPage.vue         # API key & theme config
├── stores/energyStore.js        # Pinia state + API logic
└── css/app.scss
```
