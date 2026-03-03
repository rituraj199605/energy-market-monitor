<template>
  <q-page class="q-pa-md" v-if="market">
    <q-btn flat icon="mdi-arrow-left" label="Back to Dashboard" @click="$router.back()" class="q-mb-md" />
    <div class="row items-center q-mb-md q-gutter-md">
      <q-icon :name="market.icon" :color="market.changePct >= 0 ? 'green' : 'red'" size="48px" />
      <div>
        <div class="text-h4 text-weight-bold">{{ market.label }}</div>
        <q-badge :color="categoryColor(market.category)" :label="market.category" />
      </div>
      <q-space />
      <div class="text-right">
        <div class="text-h4 text-weight-bold">{{ market.current.toFixed(3) }}
          <span class="text-caption text-grey-6">{{ market.unit }}</span>
        </div>
        <span :class="market.changePct >= 0 ? 'badge-positive' : 'badge-negative'" class="text-subtitle1">
          {{ market.changePct >= 0 ? '+' : '' }}{{ market.changePct.toFixed(2) }}%
        </span>
      </div>
    </div>
    <div class="row q-col-gutter-md q-mb-md">
      <div class="col-6 col-sm-3" v-for="s in statsCards" :key="s.label">
        <q-card :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'">
          <q-card-section class="text-center q-py-sm">
            <div class="text-caption text-grey-6">{{ s.label }}</div>
            <div class="text-h6 text-weight-bold">{{ s.value }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>
    <q-card :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'">
      <q-card-section>
        <div class="text-h6 q-mb-md">30-Day Price History</div>
        <PriceHistoryChart :data="market.history" :color="market.changePct >= 0 ? '#2E7D32' : '#C62828'" />
      </q-card-section>
    </q-card>
  </q-page>
  <q-page v-else class="flex flex-center">
    <q-spinner size="48px" color="primary" />
  </q-page>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useEnergyStore } from 'stores/energyStore';
import PriceHistoryChart from 'components/PriceHistoryChart.vue';

const route = useRoute();
const store = useEnergyStore();
const market = computed(() => store.markets.find(m => m.id === route.params.id));

const statsCards = computed(() => {
  if (!market.value) return [];
  const hist = market.value.history.map(h => h.value);
  return [
    { label: 'Current',  value: `${market.value.current.toFixed(3)} ${market.value.unit}` },
    { label: '30D High', value: `${Math.max(...hist).toFixed(3)}` },
    { label: '30D Low',  value: `${Math.min(...hist).toFixed(3)}` },
    { label: '30D Avg',  value: `${(hist.reduce((a,b)=>a+b,0)/hist.length).toFixed(3)}` }
  ];
});

function categoryColor(cat) {
  return { Petroleum: 'orange', Gas: 'blue', Coal: 'grey', Electricity: 'purple' }[cat] || 'teal';
}
</script>
