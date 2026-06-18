<script setup>
import { useFlash } from './composables/useFlash'
const { isFlashing } = useFlash()
</script>

<template>
  <div id="rpg-app">
    <Transition name="flash">
      <div v-if="isFlashing" class="screen-flash"></div>
    </Transition>
    <RouterView />
  </div>
</template>

<style>
/* ============================================
   RPG RETRO THEME — GLOBAL VARIABLES
   ============================================ */

:root {
  /* Light mode: Overworld (still RPG, just brighter dungeon) */
  --bg-main: #1c1c2e;
  --bg-card: #16213e;
  --bg-card-alt: #0a1628;
  --text-primary: #e8e8d4;
  --text-secondary: #909080;
  --text-dim: #50504a;
  --border-default: #2a2a4a;
  --border-bright: #4a4a8a;
  --accent-green: #00ff88;
  --accent-gold: #ffd700;
  --accent-blue: #88aaff;
  --accent-red: #ff6680;
  --accent-purple: #bb88ff;
  --font-pixel: 'Press Start 2P', monospace;
  --font-rpg: 'VT323', 'Courier New', monospace;
  --glow-green: 0 0 10px rgba(0, 255, 136, 0.6), 0 0 20px rgba(0, 255, 136, 0.2);
  --glow-gold: 0 0 10px rgba(255, 215, 0, 0.6), 0 0 20px rgba(255, 215, 0, 0.2);
  --glow-blue: 0 0 10px rgba(136, 170, 255, 0.5);
}

[data-theme='dark'] {
  /* Dark mode: Dungeon crawler */
  --bg-main: #04040a;
  --bg-card: #080812;
  --bg-card-alt: #060610;
  --text-primary: #c8c8b4;
  --text-secondary: #787868;
  --text-dim: #383830;
  --border-default: #141422;
  --border-bright: #303066;
  --accent-green: #00ff41;
  --accent-gold: #ffb800;
  --accent-blue: #4488ff;
  --accent-red: #ff3355;
  --accent-purple: #9966ff;
}

/* ============================================
   BASE RESET
   ============================================ */

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: var(--bg-main);
  color: var(--text-primary);
  font-family: var(--font-rpg);
  font-size: 18px;
  line-height: 1.6;
  min-height: 100vh;
  -webkit-font-smoothing: none;
  -moz-osx-font-smoothing: grayscale;
}

h1, h2, h3 {
  font-family: var(--font-pixel);
  line-height: 1.5;
  font-weight: normal;
}

::selection {
  background: var(--accent-gold);
  color: #000;
}

/* ============================================
   RPG SCROLLBAR
   ============================================ */

::-webkit-scrollbar {
  width: 8px;
  background: var(--bg-main);
}

::-webkit-scrollbar-thumb {
  background: var(--border-bright);
  border: 2px solid var(--bg-main);
}

/* ============================================
   SCREEN FLASH OVERLAY
   ============================================ */

#rpg-app {
  position: relative;
}

.screen-flash {
  position: fixed;
  inset: 0;
  background: var(--accent-green);
  z-index: 9999;
  pointer-events: none;
}

.flash-enter-active {
  transition: opacity 0.08s steps(2);
}

.flash-leave-active {
  transition: opacity 0.08s steps(2);
}

.flash-enter-from,
.flash-leave-to {
  opacity: 0;
}

.flash-enter-to,
.flash-leave-from {
  opacity: 0.35;
}
</style>
