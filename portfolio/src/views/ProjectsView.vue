<script setup lang="ts">
// Importamos el componente de la tarjeta
import TarjetaProyecto from '@/components/TarjetaProyecto.vue';
// Importamos los datos del JSON
import sourceData from '@/data/portfolioData.json';
import type { Project } from '@/interfaces/IPortfolio';

// Obtenemos solo la parte de proyectos del JSON
const proyectos: Project[] = sourceData.proyectos;
</script>

<template>
  <div class="container mx-auto py-12 px-4">
    <div class="text-center mb-12">
      <h1 class="text-4xl font-extrabold text-white mb-2">Mis Proyectos</h1>
      <div class="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
      <p class="text-gray-500 mt-4">Una selección de mis trabajos más recientes</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <TarjetaProyecto 
        v-for="(proyecto, index) in proyectos" 
        :key="index" 
        :data="proyecto" 
      />
    </div>
  </div>
</template>