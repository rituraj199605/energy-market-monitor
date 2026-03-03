<template>
  <q-card class="market-card cursor-pointer"
    :class="[market.changePct >= 0 ? 'glow-green' : 'glow-red', $q.dark.isActive ? 'bg-dark' : 'bg-white']"
    @click="$emit('click')">
    <q-card-section class="q-pb-xs">
      <div class="row items-start no-wrap">
        <q-icon :name="market.icon" :color="market.changePct >= 0 ? 'green' : 'red'" size="28px" class="q-mr-sm" />
        <div class="col overflow-hidden">
          <div class="text-subtitle2 text-weight-bold ellipsis">{{ market.label }}</div>
          <q-badge :color="categoryColor(market.category)" :label="market.category" dense />
        </div>
        <q-icon :name="market.changePct >= 0 ? 'mdi-trending-up' : 'mdi-trending-down'"
          :color="market.changePct >= 0 ? 'green' : 'red'" size="20px" />
      </div>
    </q-card-section>
    <q-card-section class="q-pt-xs">
      <div class="text-h5 text-weight-bold q-mb-xs">
        {{ market.current.toFixed(3) }}
        <span class="text-caption text-grey-6">{{ market.unit }}</span>
      </div>
      <span :class="market.changePct >= 0 ? 'badge-positive' : 'badge-negative'">
        {{ market.changePct >= 0 ? '+' : '' }}{{ market.changePct.toFixed(2) }}%
        ({{ market.change >= 0 ? '+' : '' }}{{ market.change.toFixed(3) }})
      </span>
    </q-card-section>
    <q-card-section class="q-pt-none">
      <SparklineChart :data="market.history.slice(-14)" :positive="market.changePct >= 0" :height="50" />
    </q-card-section>
  </q-card>
</template>

<script setup>
import SparklineChart from './SparklineChart.vue';
defineProps({ market: Object });
defineEmits(['click']);
function categoryColor(cat) {
  return { Petroleum: 'orange', Gas: 'blue', Coal: 'grey', Electricity: 'purple' }[cat] || 'teal';
}
</script>
