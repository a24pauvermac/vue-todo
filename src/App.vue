<script setup>
import { ref } from 'vue';
import TodoView from './components/todoview.vue';

const vistaActual = ref('null');
const nomUsuari = ref('Desconegut');
</script>

<template>
  <h1>Hola {{ nomUsuari }}</h1>
  <h2> Soc una pagina que mostra una todo-list</h2>
  <h1>A on anem?</h1>
<main>
  <button @click="vistaActual = 'todo-list'">Llistat</button>
  <button @click="vistaActual = 'formulari'">Formulari</button>

  <div v-if="vistaActual === 'todo-list'">
    <TodoView/>   
  </div>  

  <div v-else-if="vistaActual === 'formulari'">
    <h2>Formulari</h2>
    <form>
      <input type="text" v-model="nomUsuari" placeholder="Nom">
      <button type="button">Enviar</button>
    </form>
  </div>

  <div v-else>
      <h2>Aquesta vista no existeix</h2>
  </div>
</main>
</template>

<style scoped></style>
