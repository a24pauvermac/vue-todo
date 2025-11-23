<script setup>
import { ref } from 'vue';
import { getTodo } from '../services/CommunicationManager.js';

const id = ref('');
const todoData = ref(null);
const isLoading = ref(false);

async function mostrarTodo() {
    isLoading.value = true;
    todoData.value = await getTodo(id.value);
    isLoading.value = false;
}
</script>
<template>
    <h1>Todo View</h1>
    <div>
        <label for="id">Id:</label>
        <input type="number" id="id" v-model="id">
        <button @click="mostrarTodo">Buscar</button>
    </div>
    
    <div v-if="isLoading">
        <img src="https://i.gifer.com/ZZ5H.gif" alt="Cargando..." width="50">
    </div>

    <div v-if="todoData && !isLoading">
        <h3>Resultados:</h3>
        <ul>
            <li v-for="(value, key) in todoData" :key="key">
                <strong>{{ key }}:</strong> {{ value }}
            </li>
        </ul>
    </div>
</template>