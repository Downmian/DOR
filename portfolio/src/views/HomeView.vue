<template>
  <div class="flex flex-col md:flex-row items-center justify-center gap-12 mt-10 animate-fade-in">
    <div class="relative group">
      <div class="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
      <div class="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-2xl border border-slate-700 bg-slate-800">
        <img src="/mifoto.jpg" alt="Perfil" class="w-full h-full object-cover">
      </div>
    </div>

    <div class="max-w-xl text-center md:text-left">
      <h1 class="text-5xl font-extrabold text-white mb-4">
        ¡Hola! Soy <span class="text-blue-500">Damián Maneiro Lorenzo</span>
      </h1>
      <h2 class="text-2xl font-semibold text-slate-400 mb-6 italic">Estudiante de 2º de DAW</h2>
      
      <p class="text-lg text-slate-300 leading-relaxed mb-6">
        Apasionado por el desarrollo backend con <strong>Python y Django</strong>, y con sólidos conocimientos en el stack web (JS, HTML, SQL). 
        Me considero una persona resolutiva, con experiencia internacional tras realizar un <strong>Erasmus en Polonia</strong>, donde puse a prueba mis habilidades técnicas en un entorno global.
      </p>
      
      <div class="flex gap-4 justify-center md:justify-start">
        <Button label="Ver mis proyectos" icon="pi pi-briefcase" class="p-button-raised p-button-blue" @click="$router.push('/projects')" />
        <Button label="Contactar" icon="pi pi-envelope" severity="secondary" text @click="$router.push('/contact')" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button';
</script>