<script setup lang="ts">
// Modal reutilizable con teleport y slots:
// - slot "title" para el encabezado
// - slot default para el contenido
// - prop open para mostrar/ocultar
// - evento close para cerrar
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="backdrop" @click.self="emit('close')">
      <div class="modal">
        <header class="modal__header">
          <slot name="title">Título</slot>
          <button class="close" @click="emit('close')">✕</button>
        </header>
        <section class="modal__content">
          <slot />
        </section>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.5); display:flex; align-items:center; justify-content:center; }
.modal { background:#fff; border-radius:12px; width:min(600px, 92vw); padding: .75rem 1rem; box-shadow: 0 10px 30px rgba(0,0,0,.2); }
.modal__header { display:flex; align-items:center; justify-content:space-between; gap:.5rem; border-bottom:1px solid #eee; padding-bottom:.5rem; }
.modal__content { padding-top:.75rem; }
.close { border:none; background:transparent; font-size:1.1rem; cursor:pointer; }
</style>
