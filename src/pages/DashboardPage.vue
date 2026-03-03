<template>
  <q-page class="q-pa-md">
    <!-- HERO STATS ROW -->
    <div class="row q-col-gutter-md q-mb-md">
      <div class="col-6 col-sm-3" v-for="stat in heroStats" :key="stat.label">
        <q-card class="market-card text-center" :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'">
          <q-card-section class="q-py-sm">
            <q-icon :name="stat.icon" :color="stat.color" size="32px" />
            <div class="text-h6 text-weight-bold q-mt-xs">{{ stat.value }}</div>
            <div class="text-caption text-grey-6">{{ stat.label }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- TOP 10 MOVERS TABLE -->
    <q-card class="q-mb-md" :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'">
      <q-card-section class="q-pb-none">
        <div class="row items-center q-mb-sm">
          <div class="text-h6 text-weight-bold col">
            <q-icon name="mdi-trending-up" color="primary" class="q-mr-sm" />
            Top 10 Market Movers
          </div>
          <q-chip :color="store.loading ? 'orange' : 'green'" text-color="white" dense icon="mdi-circle">
            {{ store.loading ? 'Updating...' : 'Live' }}
          </q-chip>
        </div>
      </q-card-section>
      <q-table
        :rows="store.topTenMovers"
        :columns="columns"
        row-key="id"
        flat
        :loading="store.loading"
        hide-bottom
        :rows-per-page-options="[10]"
        @row-click="(_, row) => $router.push({ name: 'market', params: { id: row.id } })"
        class="cursor-pointer">
        <template #body-cell-rank="{ rowIndex }">
          <q-td class="text-center">
            <span class="rank-badge" :style="rankColor(rowIndex)">{{ rowIndex + 1 }}</span>
          </q-td>
        </template>
        <template #body-cell-label="{ row }">
          <q-td>
            <div class="flex items-center gap-2">
              <q-icon :name="row.icon" :color="categoryColor(row.category)" size="22px" />
              <div>
                <div class="text-weight-medium">{{ row.label }}</div>
                <q-badge :color="categoryColor(row.category)" :label="row.category" />
              </div>
            </div>
          </q-td>
        </template>
        <template #body-cell-current="{ row }">
          <q-td class="text-right text-weight-bold">
            {{ row.current.toFixed(3) }}
            <span class="text-caption text-grey-6 q-ml-xs">{{ row.unit }}</span>
          </q-td>
        </template>
        <template #body-cell-change="{ row }">
          <q-td class="text-right">
            <span :class="row.change >= 0 ? 'positive' : 'negative'">
              {{ row.change >= 0 ? '+' : '' }}{{ row.change.toFixed(3) }}
            </span>
          </q-td>
        </template>
        <template #body-cell-changePct="{ row }">
          <q-td class="text-right">
            <span :class="row.changePct >= 0 ? 'badge-positive' : 'badge-negative'">
              <q-icon :name="row.changePct >= 0 ? 'mdi-trending-up' : 'mdi-trending-down'" size="14px" />
              {{ row.changePct >= 0 ? '+' : '' }}{{ row.changePct.toFixed(2) }}%
            </span>
          </q-td>
        </template>
        <template #body-cell-sparkline="{ row }">
          <q-td>
            <SparklineChart :data="row.history.slice(-10)" :positive="row.changePct >= 0" />
          </q-td>
        </template>
      </q-table>
    </q-card>

    <!-- ALL MARKETS GRID -->
    <q-card :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'">
      <q-card-section>
        <div class="row items-center q-gutter-md q-mb-md">
          <div class="text-h6 text-weight-bold">All Energy Markets</div>
          <q-space />
          <q-input v-model="store.searchQuery" dense outlined rounded
            placeholder="Search markets..." clearable style="min-width:200px">
            <template #prepend><q-icon name="mdi-magnify" /></template>
          </q-input>
          <q-btn-toggle v-model="store.selectedCategory" :options="categoryOptions"
            rounded unelevated no-caps toggle-color="primary" color="grey-8"
            text-color="grey-4" dense class="hidden-xs" />
        </div>
        <div class="row q-col-gutter-md">
          <div v-for="market in store.filtered" :key="market.id"
            class="col-12 col-sm-6 col-md-4 col-lg-3">
            <MarketCard :market="market" @click="$router.push({ name: 'market', params: { id: market.id } })" />
          </div>
          <div v-if="store.filtered.length === 0" class="col-12 text-center q-pa-xl text-grey-6">
            <q-icon name="mdi-database-search" size="48px" class="q-mb-md" />
            <div>No markets found matching your search.</div>
          </div>
        </div>
      </q-card-section>
    </q-card>

    <!-- GAINERS / LOSERS -->
    <div class="row q-col-gutter-md q-mt-md">
      <div class="col-12 col-md-6">
        <q-card :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'">
          <q-card-section>
            <div class="text-h6 q-mb-sm">
              <q-icon name="mdi-arrow-up-circle" color="green" class="q-mr-sm" />Top Gainers
            </div>
            <GainerLoserList :items="store.gainers" type="gainer" />
          </q-card-section>
        </q-card>
      </div>
      <div class="col-12 col-md-6">
        <q-card :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'">
          <q-card-section>
            <div class="text-h6 q-mb-sm">
              <q-icon name="mdi-arrow-down-circle" color="red" class="q-mr-sm" />Top Losers
            </div>
            <GainerLoserList :items="store.losers" type="loser" />
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- API NOTICE -->
    <q-banner v-if="store.apiMode === 'mock'" rounded class="bg-blue-1 text-blue-9 q-mt-md">
      <template #avatar><q-icon name="mdi-information" /></template>
      <strong>Demo Mode:</strong> Showing simulated data. To get live data, set
      <code>VITE_EIA_API_KEY</code> in your <code>.env</code> file using a free key from
      <a href="https://www.eia.gov/opendata/register.php" target="_blank">eia.gov/opendata</a>.
    </q-banner>
  </q-page>
</template>

<script setup>
import { computed } from 'vue';
import { useEnergyStore } from 'stores/energyStore';
import MarketCard from 'components/MarketCard.vue';
import SparklineChart from 'components/SparklineChart.vue';
import GainerLoserList from 'components/GainerLoserList.vue';

const store = useEnergyStore();

const heroStats = computed(() => {
  const movers = store.topTenMovers;
  if (!movers.length) return [];
  const best  = movers.filter(m => m.changePct > 0)[0];
  const worst = [...movers].sort((a, b) => a.changePct - b.changePct)[0];
  return [
    { label: 'Total Markets', value: store.markets.length,                              icon: 'mdi-chart-box',     color: 'primary' },
    { label: 'Top Gainer',    value: best  ? `+${best.changePct.toFixed(2)}%`  : 'N/A', icon: 'mdi-trending-up',  color: 'green' },
    { label: 'Top Loser',     value: worst ? `${worst.changePct.toFixed(2)}%`  : 'N/A', icon: 'mdi-trending-down',color: 'red' },
    { label: 'Last Updated',  value: store.lastFetched ? new Date(store.lastFetched).toLocaleTimeString() : '--',
                                                                                         icon: 'mdi-clock-outline', color: 'accent' }
  ];
});

const categoryOptions = computed(() =>
  store.categories.map(c => ({ label: c, value: c }))
);

const columns = [
  { name: 'rank',      label: '#',        field: 'id',        align: 'center', style: 'width:50px' },
  { name: 'label',     label: 'Market',   field: 'label',     align: 'left' },
  { name: 'current',   label: 'Price',    field: 'current',   align: 'right', sortable: true },
  { name: 'change',    label: 'Change',   field: 'change',    align: 'right', sortable: true },
  { name: 'changePct', label: '% Change', field: 'changePct', align: 'right', sortable: true },
  { name: 'sparkline', label: '10-Day',   field: 'history',   align: 'center' }
];

function rankColor(i) {
  const colors = ['#FFD700', '#C0C0C0', '#CD7F32'];
  return i < 3 ? `color:${colors[i]};` : 'color:#aaa;';
}
function categoryColor(cat) {
  return { Petroleum: 'orange', Gas: 'blue', Coal: 'grey', Electricity: 'purple' }[cat] || 'teal';
}
</script>
