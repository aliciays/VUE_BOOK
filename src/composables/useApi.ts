// Composable genérico para llamadas a API con:
// - cache básica por URL
// - abort controller para cancelar peticiones anteriores
// - estados reactivas: data/loading/error
import { ref, watchEffect } from 'vue'

type Fetcher<T> = () => string
const cache = new Map<string, any>()

export function useApi<T = unknown>(urlGetter: Fetcher<string>) {
  const data = ref<T | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  let controller: AbortController | null = null

  const load = async () => {
    const url = urlGetter()
    if (!url) return
    error.value = null

    // Cache: si existe, servimos inmediato y no mostramos loading agresivo
    if (cache.has(url)) {
      data.value = cache.get(url)
      return
    }

    // Cancelar petición anterior si sigue en curso
    if (controller) controller.abort()
    controller = new AbortController()

    loading.value = true
    try {
      const res = await fetch(url, { signal: controller.signal })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = await res.json()
      cache.set(url, json)
      data.value = json
    } catch (e: any) {
      if (e.name !== 'AbortError') {
        error.value = e.message || 'Error de red'
      }
    } finally {
      loading.value = false
    }
  }

  // Re-ejecuta cuando cambia la URL
  watchEffect(() => {
    urlGetter()
    load()
  })

  return { data, loading, error, reload: load }
}
