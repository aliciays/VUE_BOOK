// Store de Pinia para favoritos y “auth” fake.
// Incluye persistencia (configurada en main.ts con pinia-plugin-persistedstate).
import { defineStore } from 'pinia'

export type Favorite = {
  olid: string
  title: string
  author?: string
}

type State = {
  favorites: Favorite[]
  isLoggedIn: boolean
}

export const useBooks = defineStore('books', {
  state: (): State => ({
    favorites: [],
    isLoggedIn: false
  }),
  getters: {
    hasFavorite: (s) => (olid: string) => s.favorites.some(f => f.olid === olid),
    favoritesCount: (s) => s.favorites.length
  },
  actions: {
    toggleLogin() {
      this.isLoggedIn = !this.isLoggedIn
    },
    addFavorite(fav: Favorite) {
      if (!this.favorites.some(f => f.olid === fav.olid)) {
        this.favorites.push(fav)
      }
    },
    removeFavorite(olid: string) {
      this.favorites = this.favorites.filter(f => f.olid !== olid)
    }
  }
})

// Persist configuration should be set in main.ts with pinia-plugin-persistedstate
// Example in main.ts:
// import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
// pinia.use(piniaPluginPersistedstate)
