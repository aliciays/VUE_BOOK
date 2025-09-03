// Directiva personalizada para enfocar inputs al montar el componente.
import type { Directive } from 'vue'

const autofocus: Directive = {
  mounted(el) {
    // Si el elemento es focusable, intenta hacer focus
    if (typeof (el as HTMLElement).focus === 'function') {
      (el as HTMLElement).focus()
    }
  }
}
export default autofocus
