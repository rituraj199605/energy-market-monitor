const { configure } = require('quasar/wrappers');

module.exports = configure(function () {
  return {
    boot: ['axios'],
    css: ['app.scss'],
    extras: ['mdi-v7', 'roboto-font'],
    build: {
      target: { browser: ['es2019', 'edge88', 'firefox78', 'chrome87', 'safari13.1'] },
      vueRouterMode: 'hash',
      vitePlugins: [['@vitejs/plugin-vue', {}]]
    },
    devServer: { open: true },
    framework: {
      config: { dark: 'auto', brand: { primary: '#1B5E20', secondary: '#E65100', accent: '#00BCD4' } },
      plugins: ['Notify', 'Loading', 'LocalStorage']
    },
    animations: 'all',
    sourceFiles: {
      rootComponent: 'src/App.vue',
      router: 'src/router/index.js',
      store: 'src/stores/index.js'
    }
  };
});
