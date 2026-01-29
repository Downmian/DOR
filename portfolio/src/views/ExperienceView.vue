<script setup lang="ts">
import Button from 'primevue/button';

const estudios = [
  {
    titulo: 'Grado Superior en Desarrollo de Aplicaciones Web (DAW)',
    centro: 'IES Telesforo Bravo',
    periodo: '2024 - Actualidad',
    descripcion: 'Especializándome en tecnologías como Python, Django, SQL y desarrollo frontend y backend.',
    icono: 'pi-code'
  },
  {
    titulo: 'Erasmus+ Prácticas DAW',
    centro: 'Polonia',
    periodo: '1 mes (2024)',
    descripcion: 'Inmersión técnica y cultural, colaborando en proyectos de desarrollo web en un entorno internacional.',
    icono: 'pi-globe'
  },
  {
    titulo: 'Bachillerato Ciencias de la Salud',
    centro: 'IES Oscar Dominguez',
    periodo: 'Finalizado en 2023',
    descripcion: 'Formación base con enfoque analítico y científico.',
    icono: 'pi-book'
  }
];
</script>

<template>
  <div class="max-w-4xl mx-auto py-12 px-4">
    <div class="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
      <h2 class="text-4xl font-bold text-white">Formación Académica</h2>
      <a href="/cv.pdf" download>
        <Button label="Descargar CV completo" icon="pi pi-download" severity="info" />
      </a>
    </div>

    <div class="space-y-10">
      <div v-for="(estudio, index) in estudios" :key="index" 
           class="flex gap-6 p-6 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
        <div class="flex-shrink-0 w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center">
          <i :class="['pi', estudio.icono, 'text-blue-400 text-xl']"></i>
        </div>
        <div>
          <h3 class="text-xl font-bold text-white">{{ estudio.titulo }}</h3>
          <p class="text-blue-400 font-medium mb-2">{{ estudio.centro }} | {{ estudio.periodo }}</p>
          <p class="text-slate-400">{{ estudio.descripcion }}</p>
        </div>
      </div>
    </div>
  </div>
</template>