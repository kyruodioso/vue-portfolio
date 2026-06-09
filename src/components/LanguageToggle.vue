<script setup>
import { useLanguage } from '../composables/useLanguage'

// Se desestructura el estado y la función de cambio de idioma desde el composable
const { currentLang, toggleLanguage } = useLanguage()
</script>

<template>
  <button @click="toggleLanguage" class="lang-btn">
    <span :class="{ active: currentLang === 'es' }">ES</span>
    <span class="separator">|</span>
    <span :class="{ active: currentLang === 'en' }">EN</span>
  </button>
</template>

<style scoped>
.lang-btn {
  background: transparent;
  border: 1px solid #ccc;
  border-radius: 20px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-weight: bold;
  color: #666;
  transition: all 0.2s ease;
}
.lang-btn:hover {
  border-color: #42b883;
}
.active {
  color: #42b883;
}
.separator {
  margin: 0 0.5rem;
  color: #ccc;
}
</style>