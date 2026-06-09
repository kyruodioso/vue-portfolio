import { ref, computed } from 'vue'

// Al estar declarada FUERA de la función, actúa como un estado global (Singleton)
const currentLang = ref('es')

export function useLanguage() {
  const toggleLanguage = () => {
    currentLang.value = currentLang.value === 'es' ? 'en' : 'es'
  }

  // Computed property para saber si está en inglés de forma fácil
  const isEnglish = computed(() => currentLang.value === 'en')

  return {
    currentLang,
    isEnglish,
    toggleLanguage
  }
}