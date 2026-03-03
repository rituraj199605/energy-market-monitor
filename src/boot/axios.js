import { boot } from 'quasar/wrappers';
import axios from 'axios';

const eiaApi = axios.create({
  baseURL: 'https://api.eia.gov/v2',
  timeout: 15000
});

const oilApi = axios.create({
  baseURL: 'https://api.oilpriceapi.com/v1',
  timeout: 15000,
  headers: { Authorization: `Bearer ${import.meta.env.VITE_OIL_PRICE_API_KEY}` }
});

export default boot(({ app }) => {
  app.config.globalProperties.$eiaApi = eiaApi;
  app.config.globalProperties.$oilApi = oilApi;
});

export { eiaApi, oilApi };
