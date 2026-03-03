<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue';
import { useEnergyStore } from 'stores/energyStore';

const store = useEnergyStore();
onMounted(() => store.startAutoRefresh());
</script>
