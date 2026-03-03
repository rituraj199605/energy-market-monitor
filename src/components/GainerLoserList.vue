<template>
  <q-list dense>
    <q-item v-for="item in items.slice(0,5)" :key="item.id"
      clickable v-ripple @click="$router.push({ name: 'market', params: { id: item.id } })">
      <q-item-section avatar>
        <q-icon :name="item.icon" :color="type === 'gainer' ? 'green' : 'red'" />
      </q-item-section>
      <q-item-section>
        <q-item-label>{{ item.label }}</q-item-label>
        <q-item-label caption>{{ item.current.toFixed(3) }} {{ item.unit }}</q-item-label>
      </q-item-section>
      <q-item-section side>
        <span :class="type === 'gainer' ? 'badge-positive' : 'badge-negative'">
          {{ item.changePct >= 0 ? '+' : '' }}{{ item.changePct.toFixed(2) }}%
        </span>
      </q-item-section>
    </q-item>
    <q-item v-if="!items.length" class="text-grey-5 text-center">No data</q-item>
  </q-list>
</template>
<script setup>
defineProps({ items: Array, type: String });
</script>
