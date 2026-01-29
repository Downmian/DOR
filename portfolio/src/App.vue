<script setup lang="ts">
import { ref } from 'vue';
import Menubar from 'primevue/menubar';

const items = ref([
    { label: 'Sobre mí', icon: 'pi pi-user', to: '/' },
    { label: 'Proyectos', icon: 'pi pi-briefcase', to: '/projects' },
    { label: 'Habilidades', icon: 'pi pi-bolt', to: '/skills' },
    { label: 'Experiencia', icon: 'pi pi-history', to: '/experience' },
    { label: 'Contacto', icon: 'pi pi-envelope', to: '/contact' }
]);
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#0f172a] text-slate-200">
    <nav class="sticky top-0 z-50 p-4 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800">
      <Menubar :model="items" class="max-w-6xl mx-auto border-none bg-slate-800 shadow-2xl">
        <template #item="{ item, props }">
          <router-link 
            v-if="item.to" 
            :to="item.to" 
            v-bind="props.action" 
            class="flex items-center px-4 py-2 hover:bg-slate-700 rounded-lg transition-all group"
          >
            <span :class="[item.icon, 'mr-2 text-blue-400 group-hover:text-blue-300']" />
            <span class="font-medium text-slate-200 group-hover:text-white">{{ item.label }}</span>
          </router-link>
        </template>
      </Menubar>
    </nav>

    <main class="flex-grow container mx-auto px-6 py-10">
      <router-view />
    </main>

    <footer class="py-8 text-center text-slate-500 text-sm border-t border-slate-800 bg-[#0f172a]">
      © 2026 - Mi Portafolio Personal con Vue 3
    </footer>
  </div>
</template>

<style>
#app {
  max-width: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  display: block !important;
}

body {
  margin: 0;
  background-color: #0f172a;
}

.router-link-active {
  background-color: rgba(59, 130, 246, 0.1) !important;
  border: 1px solid rgba(59, 130, 246, 0.3);
}
</style>