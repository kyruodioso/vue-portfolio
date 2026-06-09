<script setup>
import {useTheme} from '../composables/useThemes'

const { currentTheme, toggleTheme } = useTheme()
</script>

<template>
  <button @click="toggleTheme" class="theme-btn" :title="currentTheme === 'light' ? 'Modo Oscuro' : 'Modo Claro'">
    <span v-if="currentTheme === 'light'">🌙 Oscuro</span>
    <span v-else>☀️ Claro</span>
  </button>
</template>

<style scoped>
.theme-btn {
  background: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
  margin-right: 1rem;
}
.theme-btn:hover {
  border-color: var(--accent-color);
}
</style>