const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '',           name: 'dashboard', component: () => import('pages/DashboardPage.vue') },
      { path: 'market/:id', name: 'market',    component: () => import('pages/MarketDetailPage.vue') },
      { path: 'alerts',     name: 'alerts',    component: () => import('pages/AlertsPage.vue') },
      { path: 'settings',   name: 'settings',  component: () => import('pages/SettingsPage.vue') }
    ]
  },
  { path: '/:catchAll(.*)*', component: () => import('pages/ErrorNotFound.vue') }
];
export default routes;
