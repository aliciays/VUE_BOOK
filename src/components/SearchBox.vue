<script setup lang="ts">
// Buscador con v-model + debounce manual para no saturar la API.
import { ref, watch } from 'vue'

const modelValue = defineModel<string>({ default: '' })
const emit = defineEmits<{ (e: 'debounced', value: string): void }>()

const typing = ref<ReturnType<typeof setTimeout> | null>(null)

watch(modelValue, (val) => {
  if (typing.value) clearTimeout(typing.value)
  // Espera 350ms tras dejar de teclear y emite “debounced”
  typing.value = setTimeout(() => emit('debounced', val.trim()), 350)
})
</script>

<template>
  <input
    v-autofocus
    v-model="modelValue"
    type="search"
    placeholder="Buscar libros por título…"
    class="search"
  />
</template>

<style scoped>
.search { width:100%; padding:.6rem .8rem; border:1px solid #ccc; border-radius:.5rem; }
</style>
