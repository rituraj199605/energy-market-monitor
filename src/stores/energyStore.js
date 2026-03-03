import { defineStore } from 'pinia';
import { eiaApi } from 'boot/axios';

const SERIES_CONFIG = [
  { id: 'WTI',     label: 'WTI Crude Oil',             unit: '$/bbl',   category: 'Petroleum',   icon: 'mdi-oil',          color: '#E65100' },
  { id: 'BRENT',   label: 'Brent Crude Oil',           unit: '$/bbl',   category: 'Petroleum',   icon: 'mdi-oil',          color: '#BF360C' },
  { id: 'RBRTE',   label: 'Brent Europe',              unit: '$/bbl',   category: 'Petroleum',   icon: 'mdi-oil-barrel',   color: '#FF6F00' },
  { id: 'RBRTD',   label: 'Diesel Low Sulfur',         unit: '$/gal',   category: 'Petroleum',   icon: 'mdi-gas-station',  color: '#F57F17' },
  { id: 'EMO_NUVR_NUS_EPG0_PRS_DMCF_W', label: 'Natural Gas Henry Hub', unit: '$/MMBtu', category: 'Gas', icon: 'mdi-fire', color: '#1565C0' },
  { id: 'COAL_AVG',label: 'Coal Avg US',               unit: '$/ton',   category: 'Coal',        icon: 'mdi-factory',      color: '#37474F' },
  { id: 'ELEC_MID',label: 'Electricity Mid-Atlantic',  unit: 'c/kWh',   category: 'Electricity', icon: 'mdi-lightning-bolt', color: '#7B1FA2' },
  { id: 'ELEC_NE', label: 'Electricity New England',   unit: 'c/kWh',   category: 'Electricity', icon: 'mdi-lightning-bolt', color: '#AD1457' },
  { id: 'ELEC_SC', label: 'Electricity S. Central',    unit: 'c/kWh',   category: 'Electricity', icon: 'mdi-lightning-bolt', color: '#6A1B9A' },
  { id: 'JET',     label: 'Jet Fuel',                  unit: '$/gal',   category: 'Petroleum',   icon: 'mdi-airplane',     color: '#00695C' }
];

const SEED = {
  WTI: 77.42, BRENT: 81.15, RBRTE: 80.90, RBRTD: 2.67,
  EMO_NUVR_NUS_EPG0_PRS_DMCF_W: 2.43, COAL_AVG: 64.20,
  ELEC_MID: 10.82, ELEC_NE: 13.45, ELEC_SC: 9.74, JET: 2.89
};

function mockHistory(seed, days = 30) {
  const history = [];
  let price = seed;
  const now = Date.now();
  for (let i = days; i >= 0; i--) {
    price = +(price * (1 + (Math.random() - 0.498) * 0.025)).toFixed(3);
    history.push({ date: new Date(now - i * 86400000).toISOString().slice(0, 10), value: price });
  }
  return history;
}

function buildMockData() {
  return SERIES_CONFIG.map(cfg => {
    const history = mockHistory(SEED[cfg.id]);
    const current = history.at(-1).value;
    const prev    = history.at(-2).value;
    const change  = +(current - prev).toFixed(3);
    const changePct = +((change / prev) * 100).toFixed(2);
    return { ...cfg, current, prev, change, changePct, history, lastUpdated: new Date().toISOString() };
  });
}

export const useEnergyStore = defineStore('energy', {
  state: () => ({
    markets: [],
    loading: false,
    lastFetched: null,
    refreshInterval: null,
    autoRefreshSeconds: 60,
    apiMode: 'mock',
    searchQuery: '',
    selectedCategory: 'All'
  }),

  getters: {
    sortedByChange: (s) =>
      [...s.markets].sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct)),
    topTenMovers: (s, g) => g.sortedByChange.slice(0, 10),
    gainers: (s) => s.markets.filter(m => m.changePct > 0).sort((a, b) => b.changePct - a.changePct),
    losers:  (s) => s.markets.filter(m => m.changePct < 0).sort((a, b) => a.changePct - b.changePct),
    categories: (s) => ['All', ...new Set(s.markets.map(m => m.category))],
    filtered: (s) => {
      let list = s.markets;
      if (s.selectedCategory !== 'All') list = list.filter(m => m.category === s.selectedCategory);
      if (s.searchQuery) {
        const q = s.searchQuery.toLowerCase();
        list = list.filter(m => m.label.toLowerCase().includes(q) || m.category.toLowerCase().includes(q));
      }
      return list;
    }
  },

  actions: {
    async fetchMarkets() {
      this.loading = true;
      try {
        if (import.meta.env.VITE_EIA_API_KEY) {
          await this.fetchFromEIA();
        } else {
          await new Promise(r => setTimeout(r, 600));
          this.markets = buildMockData();
          this.apiMode = 'mock';
        }
        this.lastFetched = new Date().toISOString();
      } catch (e) {
        console.error('Fetch error, falling back to mock:', e.message);
        this.markets = buildMockData();
        this.apiMode = 'mock';
      } finally {
        this.loading = false;
      }
    },

    async fetchFromEIA() {
      const key = import.meta.env.VITE_EIA_API_KEY;
      const params = { api_key: key, frequency: 'daily', 'data[0]': 'value', 'sort[0][column]': 'period', 'sort[0][direction]': 'desc', length: 35 };
      const petro = await eiaApi.get('/petroleum/pri/spt/data/', { params });
      const rows = petro.data?.response?.data || [];
      const grouped = {};
      rows.forEach(r => {
        if (!grouped[r.series]) grouped[r.series] = [];
        grouped[r.series].push({ date: r.period, value: +r.value });
      });
      this.markets = SERIES_CONFIG.map(cfg => {
        const hist = (grouped[cfg.id] || []).sort((a, b) => a.date.localeCompare(b.date));
        const history = hist.length > 1 ? hist : mockHistory(SEED[cfg.id]);
        const current = history.at(-1).value;
        const prev    = history.at(-2).value;
        const change  = +(current - prev).toFixed(3);
        const changePct = +((change / prev) * 100).toFixed(2);
        return { ...cfg, current, prev, change, changePct, history, lastUpdated: new Date().toISOString() };
      });
      this.apiMode = 'eia';
    },

    startAutoRefresh() {
      this.fetchMarkets();
      this.refreshInterval = setInterval(() => this.fetchMarkets(), this.autoRefreshSeconds * 1000);
    },

    stopAutoRefresh() {
      if (this.refreshInterval) clearInterval(this.refreshInterval);
    },

    setRefreshInterval(sec) {
      this.autoRefreshSeconds = sec;
      this.stopAutoRefresh();
      this.startAutoRefresh();
    }
  }
});
