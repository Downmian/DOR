<template>
  <div class="max-w-2xl mx-auto py-10 px-4">
    <div class="bg-slate-800/80 border border-slate-700 p-8 rounded-2xl shadow-2xl backdrop-blur-sm">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-bold text-white mb-2">Contacto</h2>
        <p class="text-slate-400">¿Hablamos? Envíame un mensaje y te responderé cuando vea</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-5">
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-slate-300 ml-1">Nombre</label>
          <InputText v-model="form.name" placeholder="Tu nombre" class="w-full bg-slate-900 border-slate-700 text-white p-3 rounded-lg" />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-slate-300 ml-1">Email</label>
          <InputText v-model="form.email" type="email" placeholder="tu@email.com" class="w-full bg-slate-900 border-slate-700 text-white p-3 rounded-lg" />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-slate-300 ml-1">Mensaje</label>
          <Textarea v-model="form.message" rows="4" placeholder="¿En qué puedo ayudarte?" class="w-full bg-slate-900 border-slate-700 text-white p-3 rounded-lg" />
        </div>

        <Button type="submit" label="Enviar Mensaje" icon="pi pi-send" class="w-full py-3 mt-4 font-bold bg-blue-600 hover:bg-blue-500 border-none transition-all" />
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import Button from 'primevue/button';

const form = ref({ name: '', email: '', message: '' });
const handleSubmit = () => {
  alert('¡Mensaje enviado! (Simulación)');
  form.value = { name: '', email: '', message: '' };
};
</script>