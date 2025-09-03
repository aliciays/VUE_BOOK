# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).

# 📚 Book Tracker – Proyecto Vue 3 con Vite

Este repositorio contiene una aplicación de ejemplo desarrollada con **Vue 3 + Vite + TypeScript**, cuyo objetivo es practicar conceptos clave que suelen pedirse en un examen de frameworks.  
La aplicación permite **buscar libros en OpenLibrary**, ver su detalle y guardar favoritos en un store global. Además incluye funcionalidades avanzadas como guardas de rutas, directivas personalizadas, modales reutilizables y persistencia en `localStorage`.

---

## ✨ Funcionalidades principales

- **Vue Router** con rutas públicas y protegidas (`/`, `/book/:olid`, `/favorites`).
- **Guardas de navegación** (ejemplo de auth fake).
- **Pinia** con persistencia en `localStorage` (`pinia-plugin-persistedstate`).
- **Directiva personalizada** (`v-autofocus`).
- **Composable de API** (`useApi`) con:
  - Cache por URL.
  - Cancelación de peticiones con `AbortController`.
- **Componente modal** reutilizable con `teleport` y `slots`.
- **SearchBox con debounce** (evita llamadas excesivas a la API).
- **Favoritos persistentes** entre recargas.
- **Variables de entorno** con `.env` (`VITE_API_URL=https://openlibrary.org`).
- **Manejo de errores globales** (`app.config.errorHandler`).

---


---

## 🛠️ Instalación y ejecución

1. **Clonar el repositorio**
   ```bash
   git clone <URL_DEL_REPO>
   cd book-tracker

   Instalar dependencias

npm install


Configurar variables de entorno
Crear un archivo .env en la raíz con el contenido:

VITE_API_URL=https://openlibrary.org


Ejecutar en modo desarrollo

npm run dev


La aplicación se abrirá en http://localhost:5173.

Compilar para producción

npm run build


Previsualizar el build

npm run preview

🖥️ Explicación de archivos clave
main.ts

Crea la app con Vue.

Configura Pinia con persistencia en localStorage.

Añade el router.

Registra la directiva global v-autofocus.

Define un errorHandler global.

router/index.ts

Define rutas (/, /book/:olid, /favorites).

Añade guarda de navegación: /favorites solo se abre si el usuario está “logueado” (flag en el store).

directives/autofocus.ts

Directiva personalizada que aplica .focus() al montar el input.

composables/useApi.ts

Hook reutilizable para llamadas a API.

Incluye cache, cancelación y manejo de estados (loading, error, data).

stores/books.ts

Guarda lista de favoritos.

Incluye getter hasFavorite y acción toggleLogin.

Configurado con persistencia en localStorage.

components/BaseModal.vue

Modal reutilizable con teleport y slots para título y contenido.

Prop open y evento close.

components/SearchBox.vue

Input con v-model y debounce de 350ms.

Usa la directiva v-autofocus.

components/BookCard.vue

Tarjeta de libro con props (title, author, coverUrl).

Botón para marcar o desmarcar como favorito.

views/HomeView.vue

Vista principal con buscador, resultados y paginación.

Muestra BookCard por cada libro.

Llama al composable useApi con la query actual.

Permite añadir/quitar favoritos.

Incluye un modal de ayuda.

views/BookDetailView.vue

Vista de detalle de un libro (/book/:olid).

Llama a la API de OpenLibrary para obtener información detallada.

Permite añadir o quitar de favoritos.

🚀 Flujo de uso

En la página principal (/) puedes buscar libros.

Al escribir, tras 350ms se dispara la búsqueda en OpenLibrary.

Los resultados aparecen en tarjetas con título, autor y portada.

Cada tarjeta permite:

Abrir el detalle (/book/:olid).

Guardar el libro en favoritos.

El store guarda los favoritos en localStorage.

La ruta /favorites requiere estar “logueado” (toggle de login fake en la navbar).

