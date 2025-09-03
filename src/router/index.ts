import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BookDetailView from '../views/BookDetailView.vue'
import { useBooks } from '../stores/books'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/book/:olid', name: 'book-detail', component: BookDetailView, props: true },
    { path: '/favorites', name: 'favorites', component: HomeView, meta: { requiresAuth: true } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth) {
    const store = useBooks()
    if (!store.isLoggedIn) return { name: 'home' }
  }
})

export default router
