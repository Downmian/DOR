<script setup lang="ts">
// Importamos el componente de la tarjeta de habilidad
import TarjetaHabilidad from '@/components/TarjetaHabilidad.vue';
// Importamos los datos del JSON
import sourceData from '@/data/portfolioData.json';
import type { Skill } from '@/interfaces/IPortfolio';

// Obtenemos solo la parte de habilidades del JSON
const habilidades: Skill[] = sourceData.habilidades;
</script>

<template>
  <div class="container mx-auto py-12 px-4">
    <div class="text-center mb-12">
      <h1 class="text-4xl font-extrabold text-gray-900 mb-2">Habilidades Técnicas</h1>
      <div class="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
      <p class="text-gray-500 mt-4">Tecnologías y herramientas que domino</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <TarjetaHabilidad 
        v-for="(habilidad, index) in habilidades" 
        :key="index" 
        :data="habilidad" 
      />
    </div>

    <div class="mt-16 p-6 bg-blue-50 rounded-xl border border-blue-100 text-center">
      <p class="text-blue-800 font-medium">
        Siempre estoy aprendiendo nuevas tecnologías para expandir este stack.
      </p>
    </div>
  </div>
</template>