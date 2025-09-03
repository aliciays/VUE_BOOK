<script setup lang="ts">
// Vista de detalle:
// - recibe :olid por params
// - pide los datos específicos del libro
// - muestra info y permite marcar como favorito
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useApi } from '../composables/useApi'
import { useBooks } from '../stores/books'

const route = useRoute()
const store = useBooks()

// Param de ruta (ej: OL12345M)
const olid = computed(() => String(route.params.olid || ''))

// Detalle en OpenLibrary: usamos /api/books con formato JSON
// https://openlibrary.org/api/books?bibkeys=OLID:OL12345M&format=json&jscmd=data
const base = import.meta.env.VITE_API_URL
const url = () => `${base}/api/books?bibkeys=OLID:${olid.value}&format=json&jscmd=data`

const { data, loading, error } = useApi<Record<string, any>>(() => url())

const book = computed(() => {
  if (!data.value) return null
  return data.value[`OLID:${olid.value}`] || null
})

function toggleFavorite() {
  if (!book.value) return
  if (store.hasFavorite(olid.value)) {
    store.removeFavorite(olid.value)
  } else {
    store.addFavorite({
      olid: olid.value,
      title: book.value.title,
      author: book.value.authors?.[0]?.name
    })
  }
}
</script>

<template>
  <section class="wrap">
    <RouterLink to="/">← Volver</RouterLink>
    <h1>Detalle</h1>

    <p v-if="loading">Cargando…</p>
    <p v-else-if="error" class="err">Error: {{ error }}</p>

    <div v-else-if="book" class="box">
      <h2>{{ book.title }}</h2>
      <p v-if="book.authors?.length">Autor: {{ book.authors[0].name }}</p>
      <img v-if="book.cover?.medium" :src="book.cover.medium" alt="" />

      <button class="fav" @click="toggleFavorite">
        {{ store.hasFavorite(olid) ? 'Quitar de favoritos' : 'Añadir a favoritos' }}
      </button>
    </div>

    <p v-else>No se encontró el libro.</p>
  </section>
</template>

<style scoped>
.wrap { max-width: 800px; margin: 0 auto; padding: 1rem; }
.box { border:1px solid #eee; border-radius:.75rem; padding:1rem; margin-top:.5rem; }
.fav { border:1px solid #ccc; background:#f7f7f7; padding:.4rem .7rem; border-radius:.4rem; cursor:pointer; margin-top:.5rem; }
.err { color:crimson; }
</style>
