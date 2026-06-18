<script setup>
import { useLanguage } from '../composables/useLanguage'
import { useFlash } from '../composables/useFlash'

const { currentLang, toggleLanguage } = useLanguage()
const { triggerFlash } = useFlash()

function handleToggle() {
  triggerFlash(toggleLanguage)
}
</script>

<template>
  <button @click="handleToggle" class="rpg-btn">
    <span class="bracket">[</span>
    <span :class="['lang-opt', { active: currentLang === 'es' }]">ES</span>
    <span class="sep">/</span>
    <span :class="['lang-opt', { active: currentLang === 'en' }]">EN</span>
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
  gap: 0.25rem;
  transition: border-color 0.12s;
}

.rpg-btn:hover {
  border-color: var(--accent-gold);
  box-shadow: var(--glow-gold);
}

.rpg-btn:active {
  transform: translateY(1px);
}

.bracket {
  color: var(--text-dim);
}

.sep {
  color: var(--border-bright);
}

.lang-opt {
  color: var(--text-secondary);
  transition: color 0.12s;
}

.lang-opt.active {
  color: var(--accent-gold);
  text-shadow: var(--glow-gold);
}
</style>
