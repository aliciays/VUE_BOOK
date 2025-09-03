<script setup lang="ts"></script>

<template>
  <nav class="nav">
    <RouterLink :to="{ name: 'home' }">Inicio</RouterLink>
    <RouterLink :to="{ name: 'favorites' }">Favoritos</RouterLink>
  </nav>

  <main class="container">
    <RouterView />
  </main>
</template>

<style>
:root { font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif; }
body { margin: 0; background: #f8fafb; }
.nav { display:flex; gap:1rem; padding:1rem; background:#f6f8fa; border-bottom:1px solid #eee; }
.container { max-width: 1024px; margin: 0 auto; padding: 1rem; }
.nav a.router-link-active { font-weight: 700; text-decoration: underline; }
</style>
