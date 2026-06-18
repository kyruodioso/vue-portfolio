<script setup>
import { useTheme } from '../composables/useThemes'
import { useFlash } from '../composables/useFlash'

const { currentTheme, toggleTheme } = useTheme()
const { triggerFlash } = useFlash()

function handleToggle() {
  triggerFlash(toggleTheme)
}
</script>

<template>
  <button @click="handleToggle" class="rpg-btn" :title="currentTheme === 'dark' ? 'Switch to Day Mode' : 'Switch to Night Mode'">
    <span class="bracket">[</span>
    <span class="theme-icon">{{ currentTheme === 'dark' ? '☀' : '☽' }}</span>
    <span class="theme-label">{{ currentTheme === 'dark' ? 'DAY' : 'NITE' }}</span>
    <span class="bracket">]</span>
  </button>
</template>

<style scoped>
.rpg-btn {
  background: var(--bg-card);
  border: 2px solid var(--border-bright);
  color: var(--text-secondary);
  font-family: var(--font-pixel);
  font-size: 0.45rem;
  padding: 0.5rem 0.8rem;
  cursor: pointer;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  transition: border-color 0.12s;
}

.rpg-btn:hover {
  border-color: var(--accent-blue);
  box-shadow: var(--glow-blue);
}

.rpg-btn:active {
  transform: translateY(1px);
}

.bracket {
  color: var(--text-dim);
}

.theme-icon {
  font-size: 0.75rem;
  color: var(--accent-gold);
}

.theme-label {
  color: var(--accent-blue);
}
</style>
