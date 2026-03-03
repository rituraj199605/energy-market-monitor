<template>
  <svg :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`" style="display:block">
    <defs>
      <linearGradient :id="gradId" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" :stop-color="lineColor" stop-opacity="0.3" />
        <stop offset="100%" :stop-color="lineColor" stop-opacity="0.02" />
      </linearGradient>
    </defs>
    <path :d="areaPath" :fill="`url(#${gradId})`" />
    <path :d="linePath" :stroke="lineColor" stroke-width="1.8" fill="none" stroke-linecap="round" />
    <circle v-if="points.length" :cx="points.at(-1).x" :cy="points.at(-1).y" r="3" :fill="lineColor" />
  </svg>
</template>

<script setup>
import { computed, ref } from 'vue';
const props = defineProps({
  data: { type: Array, default: () => [] },
  positive: { type: Boolean, default: true },
  width: { type: Number, default: 100 },
  height: { type: Number, default: 40 }
});
const gradId = ref(`grad-${Math.random().toString(36).slice(2)}`);
const lineColor = computed(() => props.positive ? '#2E7D32' : '#C62828');
const points = computed(() => {
  const vals = props.data.map(d => d.value);
  if (vals.length < 2) return [];
  const minV = Math.min(...vals), maxV = Math.max(...vals);
  const range = maxV - minV || 1;
  const pad = 4;
  return vals.map((v, i) => ({
    x: pad + (i / (vals.length - 1)) * (props.width - pad * 2),
    y: props.height - pad - ((v - minV) / range) * (props.height - pad * 2)
  }));
});
const linePath = computed(() => {
  if (!points.value.length) return '';
  return points.value.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
});
const areaPath = computed(() => {
  if (!points.value.length) return '';
  const line = linePath.value;
  const last = points.value.at(-1);
  const first = points.value[0];
  return `${line} L${last.x},${props.height} L${first.x},${props.height} Z`;
});
</script>
