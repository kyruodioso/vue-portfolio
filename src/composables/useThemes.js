import { ref, watchEffect } from 'vue'

const currentTheme = ref(localStorage.getItem('portfolio-theme') || 'light')

export function useTheme() {
  const toggleTheme = () => {
    currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light'
    localStorage.setItem('portfolio-theme', currentTheme.value)
  }

  watchEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme.value)
  })

  return {
    currentTheme,
    toggleTheme
  }
}