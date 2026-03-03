<template>
  <div ref="chartEl" style="height:300px; width:100%"></div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({ data: Array, color: String });
const chartEl = ref(null);
let chart = null;

function render() {
  if (!chart) return;
  chart.setOption({
    tooltip: { trigger: 'axis', formatter: p => `${p[0].name}<br/>${p[0].value.toFixed(3)}` },
    grid: { left: 50, right: 20, top: 20, bottom: 40 },
    xAxis: {
      type: 'category',
      data: props.data.map(d => d.date),
      axisLabel: { rotate: 30, fontSize: 10 },
      axisLine: { lineStyle: { color: '#555' } }
    },
    yAxis: { type: 'value', scale: true, axisLine: { lineStyle: { color: '#555' } } },
    series: [{
      type: 'line', smooth: true,
      data: props.data.map(d => d.value),
      lineStyle: { color: props.color, width: 2 },
      itemStyle: { color: props.color },
      areaStyle: { color: { type: 'linear', x:0,y:0,x2:0,y2:1,
        colorStops: [{ offset:0, color: props.color + '55' }, { offset:1, color: props.color + '05' }] } }
    }]
  });
}

onMounted(() => {
  chart = echarts.init(chartEl.value, null, { renderer: 'svg' });
  render();
  window.addEventListener('resize', () => chart?.resize());
});
watch(() => [props.data, props.color], render, { deep: true });
</script>
