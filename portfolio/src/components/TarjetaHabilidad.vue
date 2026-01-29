<script setup lang="ts">
import type { Skill } from '../interfaces/IPortfolio';
import ProgressBar from 'primevue/progressbar';

defineProps<{ data: Skill }>();
</script>

<template>
  <div class="p-5 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col gap-3">
    <div class="flex items-center gap-3">
      <i :class="['pi', data.logo, 'text-2xl text-blue-500']"></i>
      <h3 class="font-bold text-gray-800">{{ data.name }}</h3>
    </div>
    <p class="text-sm text-gray-500 italic">{{ data.description }}</p>
    <div>
      <div class="flex justify-between text-xs mb-1">
        <span>Nivel</span>
        <span>{{ data.level }}%</span>
      </div>
      <ProgressBar :value="data.level" :showValue="false" style="height: 6px" />
    </div>
  </div>
</template>