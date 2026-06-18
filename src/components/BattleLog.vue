<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  playerName: {
    type: String,
    default: 'HERO'
  }
})

const firstName = props.playerName.split(' ')[0].toUpperCase()

const messages = [
  `> ${firstName} has entered the session...`,
  '> HP: 9999/9999  MP: MAX  STATUS: READY',
  '> Equipped: [Vue.js] [TypeScript] [Node.js]',
  '> SPECIAL SKILL: "Full Stack Assault" — LEARNED!',
  '> New QUEST available: "Ship the next feature"',
  `> ACHIEVEMENT: "15 years of operational XP" UNLOCKED`,
  '> Current CLASS: Senior Dev / Tech Lead',
  '> Awaiting next adventure... Party slots: OPEN',
]

const displayText = ref('')
const lineIndex = ref(0)
let timeoutId = null
let active = true

function typeChar(text, i = 0) {
  if (!active) return
  if (i <= text.length) {
    displayText.value = text.slice(0, i)
    timeoutId = setTimeout(() => typeChar(text, i + 1), 36)
  } else {
    timeoutId = setTimeout(() => {
      lineIndex.value = (lineIndex.value + 1) % messages.length
      displayText.value = ''
      timeoutId = setTimeout(() => typeChar(messages[lineIndex.value]), 400)
    }, 2600)
  }
}

onMounted(() => typeChar(messages[0]))

onUnmounted(() => {
  active = false
  clearTimeout(timeoutId)
})
</script>

<template>
  <div class="battle-log">
    <div class="log-header">
      <span class="log-icon">⚔</span>
      <span class="log-title">BATTLE LOG</span>
      <span class="log-led">●</span>
    </div>
    <div class="log-body">
      <span class="log-text">{{ displayText }}</span><span class="type-cursor">█</span>
    </div>
  </div>
</template>

<style scoped>
.battle-log {
  border: 3px solid var(--accent-green);
  background: var(--bg-main);
  box-shadow: var(--glow-green), inset 0 0 30px rgba(0, 255, 136, 0.02);
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.log-header {
  background: var(--accent-green);
  color: #000;
  font-family: var(--font-pixel);
  font-size: 0.42rem;
  padding: 0.4rem 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.log-icon {
  font-size: 0.75rem;
}

.log-title {
  flex: 1;
  letter-spacing: 2px;
}

.log-led {
  animation: led-blink 1s steps(1) infinite;
  font-size: 0.7rem;
}

@keyframes led-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0.2; }
}

.log-body {
  padding: 0.9rem 1.2rem;
  min-height: 3rem;
  font-family: var(--font-rpg);
  font-size: 1.25rem;
  color: var(--accent-green);
  text-shadow: 0 0 6px rgba(0, 255, 136, 0.4);
  display: flex;
  align-items: center;
}

.log-text {
  letter-spacing: 0.5px;
}

.type-cursor {
  color: var(--accent-green);
  animation: cursor-blink 0.7s steps(1) infinite;
  margin-left: 1px;
}

@keyframes cursor-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
</style>
