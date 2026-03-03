<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-dark">
      <q-toolbar>
        <q-btn flat round dense icon="mdi-menu" @click="drawer = !drawer" />
        <q-toolbar-title class="flex items-center gap-2">
          <q-icon name="mdi-lightning-bolt" color="amber" size="28px" />
          <span class="text-weight-bold">EnergyWatch Pro</span>
          <q-badge v-if="store.apiMode === 'mock'" color="orange" label="DEMO MODE" class="q-ml-sm" />
          <q-badge v-else color="green" label="LIVE" class="q-ml-sm" />
        </q-toolbar-title>
        <div class="text-caption text-grey-4 q-mr-md hidden-xs">{{ clock }}</div>
        <div v-if="store.lastFetched" class="text-caption text-grey-5 q-mr-md hidden-sm-and-down">
          Updated: {{ formatTime(store.lastFetched) }}
        </div>
        <q-btn flat round icon="mdi-refresh" :loading="store.loading" @click="store.fetchMarkets()" color="grey-4">
          <q-tooltip>Refresh Now</q-tooltip>
        </q-btn>
        <q-btn flat round icon="mdi-weather-sunny" color="grey-4" @click="toggleDark">
          <q-tooltip>Toggle Theme</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above :width="220" :breakpoint="600" class="bg-dark-page">
      <q-scroll-area class="fit">
        <div class="q-pa-md q-pt-xl">
          <q-list padding>
            <q-item-label header class="text-grey-5 text-caption">NAVIGATION</q-item-label>
            <q-item v-for="nav in navLinks" :key="nav.label"
              clickable v-ripple :to="nav.to" exact
              active-class="text-primary bg-dark-page"
              class="rounded-borders q-mb-xs">
              <q-item-section avatar><q-icon :name="nav.icon" /></q-item-section>
              <q-item-section>{{ nav.label }}</q-item-section>
            </q-item>
            <q-separator class="q-my-md bg-grey-8" />
            <q-item-label header class="text-grey-5 text-caption">REFRESH INTERVAL</q-item-label>
            <q-item>
              <q-item-section>
                <q-select v-model="refreshSec" :options="refreshOptions" dense dark
                  @update:model-value="store.setRefreshInterval($event)"
                  label="Interval (sec)" outlined />
              </q-item-section>
            </q-item>
          </q-list>
        </div>
      </q-scroll-area>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useQuasar, date } from 'quasar';
import { useEnergyStore } from 'stores/energyStore';

const $q = useQuasar();
const store = useEnergyStore();
const drawer = ref(false);
const clock = ref('');
const refreshSec = ref(60);
const refreshOptions = [15, 30, 60, 120, 300];

let clockTimer;
onMounted(() => { clockTimer = setInterval(() => { clock.value = new Date().toLocaleTimeString(); }, 1000); });
onUnmounted(() => clearInterval(clockTimer));

const navLinks = [
  { label: 'Dashboard', icon: 'mdi-view-dashboard', to: '/' },
  { label: 'Alerts',    icon: 'mdi-bell-ring',       to: '/alerts' },
  { label: 'Settings',  icon: 'mdi-cog',             to: '/settings' }
];

function toggleDark() { $q.dark.toggle(); }
function formatTime(iso) { return date.formatDate(iso, 'HH:mm:ss'); }
</script>
