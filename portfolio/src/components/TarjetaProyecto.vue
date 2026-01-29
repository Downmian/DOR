<script setup lang="ts">
import type { Project } from '../interfaces/IPortfolio';
import Card from 'primevue/card';
import Button from 'primevue/button';

defineProps<{ data: Project }>();
</script>

<template>
  <Card class="bg-slate-800 border border-slate-700 text-white hover:border-blue-500 transition-all duration-300 shadow-lg">
    <template #title>
      <span class="text-blue-400 font-bold">{{ data.title }}</span>
    </template>
    <template #content>
      <p class="text-slate-300">{{ data.description }}</p>
    </template>
    <template #footer>
      <Button label="Ver Proyecto" icon="pi pi-external-link" severity="info" text class="p-0 text-blue-400" @click="window.open(data.link)" />
    </template>
  </Card>
</template>