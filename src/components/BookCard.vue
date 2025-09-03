<script setup lang="ts">
// Tarjeta simple para mostrar un libro de resultados de OpenLibrary.
// Recibe props con lo necesario y emite “favorite” para guardarlo.
const props = defineProps<{
  olid: string
  title: string
  author?: string
  coverUrl?: string
  isFavorite?: boolean
}>()
const emit = defineEmits<{ (e:'favorite', olid:string):void }>()
</script>

<template>
  <article class="card">
    <img v-if="coverUrl" :src="coverUrl" alt="" class="cover" />
    <div class="info">
      <h3>{{ title }}</h3>
      <p v-if="author">{{ author }}</p>
      <div class="actions">
        <RouterLink :to="{ name: 'book-detail', params: { olid } }">Ver detalle</RouterLink>
        <button class="fav" @click="emit('favorite', olid)">
          {{ isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos' }}
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card { display:flex; gap:.75rem; border:1px solid #eee; border-radius:.75rem; padding:.75rem; background:#fff; }
.cover { width:72px; height:108px; object-fit:cover; border-radius:.4rem; }
.info h3 { margin:0 0 .25rem }
.actions { display:flex; gap:.5rem; margin-top:.5rem; }
.fav { border:1px solid #ccc; background:#f7f7f7; padding:.35rem .6rem; border-radius:.4rem; cursor:pointer; }
</style>
