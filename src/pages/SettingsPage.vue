<template>
  <q-page class="q-pa-md">
    <div class="text-h5 text-weight-bold q-mb-md">
      <q-icon name="mdi-cog" color="grey" class="q-mr-sm" />Settings
    </div>
    <q-card :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'">
      <q-card-section>
        <div class="text-subtitle1 q-mb-md">API Configuration</div>
        <q-input v-model="apiKey" label="EIA API Key (VITE_EIA_API_KEY)" outlined clearable
          :type="showKey ? 'text' : 'password'" class="q-mb-md">
          <template #append>
            <q-icon :name="showKey ? 'mdi-eye-off' : 'mdi-eye'" class="cursor-pointer" @click="showKey = !showKey" />
          </template>
        </q-input>
        <q-banner rounded class="bg-blue-1 text-blue-9">
          <template #avatar><q-icon name="mdi-information" /></template>
          Get a free EIA API key at
          <a href="https://www.eia.gov/opendata/register.php" target="_blank">eia.gov/opendata</a>.
          Set it in your <code>.env</code> file as <code>VITE_EIA_API_KEY=your_key</code> and restart the dev server.
        </q-banner>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <div class="text-subtitle1 q-mb-md">Display Settings</div>
        <q-toggle v-model="darkMode" label="Dark Mode" @update:model-value="$q.dark.set($event)" />
      </q-card-section>
    </q-card>
  </q-page>
</template>
<script setup>
import { ref } from 'vue';
import { useQuasar } from 'quasar';
const $q = useQuasar();
const apiKey = ref('');
const showKey = ref(false);
const darkMode = ref($q.dark.isActive);
</script>
