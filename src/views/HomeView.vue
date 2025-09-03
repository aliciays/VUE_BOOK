<!-- src/views/HomeView.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useApi } from '../composables/useApi'
import SearchBox from '../components/SearchBox.vue'
import BookCard from '../components/BookCard.vue'
import BaseModal from '../components/BaseModal.vue'
import { useBooks } from '../stores/books'

const store = useBooks()

// 🔎 Buscador libre (SIN valor fijo)
const q = ref('')          // ← ahora empieza vacío
const page = ref(1)
const modalOpen = ref(false)

const base = import.meta.env.VITE_API_URL
const canSearch = computed(() => q.value.trim().length > 0)

// Si no hay término de búsqueda, devolvemos string vacío para que useApi NO llame a la API.
const url = () =>
  canSearch.value
    ? `${base}/search.json?q=${encodeURIComponent(q.value.trim())}&page=${page.value}`
    : ''

const { data, loading, error, reload } = useApi<any>(() => url())

const docs = computed(() => data.value?.docs ?? [])
const total = computed(() => data.value?.numFound ?? 0)
const totalPages = computed(() => Math.min(Math.ceil(total.value / 100), 10))

function onSearchDebounced(val: string) {
  page.value = 1
  q.value = val // ← sin fallback a "javascript"
}

function nextPage() {
  if (page.value < totalPages.value) page.value++
}
function prevPage() {
  if (page.value > 1) page.value--
}

function toggleLogin() {
  store.toggleLogin()
}

function coverUrl(cover_i?: number) {
  return cover_i ? `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg` : undefined
}
function primaryAuthor(authors?: string[]) {
  return authors?.[0]
}
function olidFromDoc(doc: any): string {
  return (doc?.edition_key?.[0]) || (doc?.key?.replace('/works/','')) || String(doc?.cover_i || '')
}

function onFavoriteToggle(olid: string) {
  if (store.hasFavorite(olid)) {
    store.removeFavorite(olid)
  } else {
    const doc = docs.value.find((d: any) => olidFromDoc(d) === olid)
    if (!doc) return
    store.addFavorite({
      olid,
      title: doc.title,
      author: primaryAuthor(doc.author_name)
    })
  }
}
</script>

<template>
  <section class="wrap">
    <header class="bar">
      <h1>Book Tracker</h1>
      <div class="right">
        <RouterLink to="/">Inicio</RouterLink>
        <RouterLink to="/favorites">Favoritos</RouterLink>
        <button class="login" @click="toggleLogin()">
          {{ store.isLoggedIn ? 'Salir' : 'Entrar' }}
        </button>
      </div>
    </header>

    <div class="panel">
      <SearchBox v-model="q" @debounced="onSearchDebounced" />
      <button @click="modalOpen = true">¿Cómo funciona?</button>
    </div>

    <!-- Mensaje cuando no hay término de búsqueda -->
    <p v-if="!canSearch" class="hint">Escribe algo para buscar libros…</p>

    <!-- Resultados / estados -->
    <p v-else-if="loading">Cargando…</p>
    <p v-else-if="error" class="err">Error: {{ error }}</p>

    <div v-else>
      <p class="meta">Resultados: {{ total }} — Página {{ page }} / {{ totalPages }}</p>

      <div class="grid">
        <BookCard
          v-for="d in docs"
          :key="olidFromDoc(d)"
          :olid="olidFromDoc(d)"
          :title="d.title"
          :author="primaryAuthor(d.author_name)"
          :cover-url="coverUrl(d.cover_i)"
          :is-favorite="store.hasFavorite(olidFromDoc(d))"
          @favorite="onFavoriteToggle"
        />
      </div>

      <div class="pager">
        <button :disabled="page<=1" @click="prevPage">Anterior</button>
        <button :disabled="page>=totalPages" @click="nextPage">Siguiente</button>
        <button @click="reload">Recargar</button>
      </div>
    </div>

    <BaseModal :open="modalOpen" @close="modalOpen=false">
      <template #title>Cómo usar la búsqueda</template>
      <p>Escribe un término (por ejemplo, <i>vue</i>) y espera medio segundo: la búsqueda se lanza sola.</p>
      <p>Puedes navegar paginando y abrir el detalle de un libro.</p>
    </BaseModal>
  </section>
</template>

<style scoped>
.wrap { max-width: 1024px; margin: 0 auto; padding: 1rem; }
.bar { display:flex; justify-content:space-between; align-items:center; margin-bottom: .75rem; }
.bar .right { display:flex; gap:.6rem; align-items:center; }
.panel { display:flex; gap:.6rem; align-items:center; margin-bottom:.75rem; }
.grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap:.75rem; }
.pager { display:flex; gap:.5rem; margin-top:.75rem; }
.err { color:crimson; }
.meta { color:#666; margin:.25rem 0 .5rem; }
.login { border:1px solid #ddd; background:#fafafa; border-radius:.4rem; padding:.35rem .6rem; cursor:pointer; }
.hint { color:#666; font-style: italic; }
</style>
