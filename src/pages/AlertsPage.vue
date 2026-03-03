<template>
  <q-page class="q-pa-md">
    <div class="text-h5 text-weight-bold q-mb-md">
      <q-icon name="mdi-bell-ring" color="amber" class="q-mr-sm" />Price Alerts
    </div>
    <q-card :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'" class="q-mb-md">
      <q-card-section>
        <div class="text-subtitle1 q-mb-md">Create New Alert</div>
        <div class="row q-col-gutter-md">
          <div class="col-12 col-sm-4">
            <q-select v-model="form.market" :options="marketOptions" label="Market" outlined dense />
          </div>
          <div class="col-12 col-sm-3">
            <q-select v-model="form.condition" :options="['Above','Below']" label="Condition" outlined dense />
          </div>
          <div class="col-12 col-sm-3">
            <q-input v-model="form.threshold" type="number" label="Price Threshold" outlined dense />
          </div>
          <div class="col-12 col-sm-2 flex items-end">
            <q-btn color="primary" icon="mdi-plus" label="Add Alert" @click="addAlert" class="full-width" />
          </div>
        </div>
      </q-card-section>
    </q-card>
    <q-card :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'">
      <q-card-section>
        <div class="text-subtitle1 q-mb-md">Active Alerts ({{ alerts.length }})</div>
        <q-list separator v-if="alerts.length">
          <q-item v-for="(a, i) in alerts" :key="i">
            <q-item-section avatar>
              <q-icon name="mdi-bell" :color="a.triggered ? 'red' : 'amber'" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ a.market }} {{ a.condition }} {{ a.threshold }}</q-item-label>
              <q-item-label caption>{{ a.triggered ? '🔴 Triggered' : '🟢 Monitoring' }}</q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-btn flat round icon="mdi-delete" color="red" @click="alerts.splice(i,1)" />
            </q-item-section>
          </q-item>
        </q-list>
        <div v-else class="text-grey-5 text-center q-pa-lg">
          <q-icon name="mdi-bell-sleep" size="48px" class="q-mb-sm" /><br>No alerts configured yet.
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>
<script setup>
import { ref, computed } from 'vue';
import { useEnergyStore } from 'stores/energyStore';
const store = useEnergyStore();
const alerts = ref([]);
const form = ref({ market: null, condition: 'Above', threshold: '' });
const marketOptions = computed(() => store.markets.map(m => ({ label: m.label, value: m.id })));
function addAlert() {
  if (!form.value.market || !form.value.threshold) return;
  const market = store.markets.find(m => m.id === form.value.market.value);
  alerts.value.push({
    market: form.value.market.label,
    condition: form.value.condition,
    threshold: +form.value.threshold,
    triggered: market && (form.value.condition === 'Above'
      ? market.current > +form.value.threshold
      : market.current < +form.value.threshold)
  });
  form.value = { market: null, condition: 'Above', threshold: '' };
}
</script>
