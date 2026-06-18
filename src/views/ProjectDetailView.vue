<script setup>
import { computed } from 'vue'
import { useLanguage } from '../composables/useLanguage'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const { currentLang } = useLanguage()

const projectsDb = {
  xenobios: {
    es: { title: 'Xenobios - RPG 3D', scope: 'Arquitectura de videojuegos y WebGL', stack: 'React Three Fiber, Supabase', fullDesc: 'Desarrollo integral de un entorno de juego de rol en tres dimensiones. Implementación de lógicas complejas para los sistemas de combate por turnos, carga de recursos optimizada y persistencia de datos de personajes y estados de juego en tiempo real.' },
    en: { title: 'Xenobios - 3D RPG', scope: 'Game Architecture & WebGL', stack: 'React Three Fiber, Supabase', fullDesc: 'End-to-end development of a 3D role-playing game environment. Implementation of complex core logic for turn-based combat systems, optimized asset loading, and real-time state management for character data persistence.' }
  },
  laia: {
    es: { title: 'Laia - E-commerce', scope: 'Estructura de marca y automatización', stack: 'Workflow Automation, Manual de Identidad', fullDesc: 'Lanzamiento de plataforma comercial y gestión de marca de indumentaria urbana/vintage. Automatización de flujos de trabajo de backend e inventarios para optimizar los procesos de preventa y distribución, manteniendo un control estricto de la identidad estética visual.' },
    en: { title: 'Laia - E-commerce', scope: 'Brand Infrastructure & Automation', stack: 'Workflow Automation, Identity Guidelines', fullDesc: 'Full launch of a commercial platform and brand management for streetwear/vintage apparel. Backend and inventory workflow automation to streamline pre-sale and distribution processes, while maintaining strict manual control over visual aesthetics.' }
  }
}

const projectInfo = computed(() => {
  const slug = props.id.toLowerCase()
  return projectsDb[slug]?.[currentLang.value] || { title: 'Not Found', fullDesc: 'Project not found.' }
})
</script>

<template>
  <div class="detail-dungeon">

    <header class="detail-hud">
      <router-link to="/" class="back-btn">◄ RETURN TO CAMP</router-link>
      <span class="hud-label">◈ ITEM DETAILS</span>
    </header>

    <div class="detail-content">

      <article v-if="projectInfo.title !== 'Not Found'" class="item-card">

        <div class="item-header">
          <div class="item-rarity">[ LEGENDARY ITEM ]</div>
          <h1 class="item-title">{{ projectInfo.title }}</h1>
        </div>

        <div class="item-stats">
          <div class="stat-row">
            <span class="stat-label">◆ AREA</span>
            <span class="stat-value">{{ projectInfo.scope }}</span>
          </div>
          <div class="stat-row">
            <span class="stat-label">◆ STACK</span>
            <span class="stat-value tech">{{ projectInfo.stack }}</span>
          </div>
        </div>

        <div class="desc-box">
          <div class="desc-header">[ ITEM DESCRIPTION ]</div>
          <p class="desc-text">{{ projectInfo.fullDesc }}</p>
        </div>

      </article>

      <div v-else class="error-card">
        <div class="error-title">[ ERROR 404 ]</div>
        <p class="error-desc">This item does not exist in the database.</p>
        <router-link to="/" class="back-btn">◄ RETURN TO CAMP</router-link>
      </div>

    </div>
  </div>
</template>

<style scoped>
.detail-dungeon {
  min-height: 100vh;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1.5rem 4rem;
}

.detail-hud {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg-main);
  border-bottom: 2px solid var(--border-bright);
  padding: 0.8rem 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.back-btn {
  font-family: var(--font-pixel);
  font-size: 0.42rem;
  color: var(--accent-green);
  text-decoration: none;
  text-shadow: var(--glow-green);
  letter-spacing: 1px;
  transition: color 0.12s, text-shadow 0.12s;
}

.back-btn:hover {
  color: var(--accent-gold);
  text-shadow: var(--glow-gold);
}

.hud-label {
  font-family: var(--font-pixel);
  font-size: 0.42rem;
  color: var(--accent-gold);
  letter-spacing: 2px;
}

.item-card {
  border: 3px solid var(--accent-gold);
  background: var(--bg-card);
  box-shadow: var(--glow-gold), inset 0 0 40px rgba(255, 215, 0, 0.02);
  overflow: hidden;
}

.item-header {
  background: var(--bg-card-alt);
  padding: 1.5rem;
  border-bottom: 2px solid var(--border-bright);
}

.item-rarity {
  font-family: var(--font-pixel);
  font-size: 0.38rem;
  color: var(--accent-gold);
  text-shadow: var(--glow-gold);
  margin-bottom: 0.8rem;
  letter-spacing: 2px;
}

.item-title {
  font-family: var(--font-pixel);
  font-size: 0.75rem;
  color: var(--text-primary);
  line-height: 1.6;
}

.item-stats {
  padding: 1.5rem;
  border-bottom: 2px solid var(--border-default);
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.stat-row {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.stat-label {
  font-family: var(--font-pixel);
  font-size: 0.38rem;
  color: var(--accent-gold);
  min-width: 80px;
  padding-top: 0.3rem;
  flex-shrink: 0;
}

.stat-value {
  font-family: var(--font-rpg);
  font-size: 1.2rem;
  color: var(--text-primary);
  line-height: 1.4;
}

.stat-value.tech {
  color: var(--accent-blue);
}

.desc-box {
  padding: 1.5rem;
}

.desc-header {
  font-family: var(--font-pixel);
  font-size: 0.36rem;
  color: var(--text-dim);
  letter-spacing: 2px;
  margin-bottom: 1rem;
}

.desc-text {
  font-family: var(--font-rpg);
  font-size: 1.2rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

.error-card {
  border: 3px solid var(--accent-red);
  background: var(--bg-card);
  padding: 2rem;
  text-align: center;
}

.error-title {
  font-family: var(--font-pixel);
  font-size: 0.75rem;
  color: var(--accent-red);
  margin-bottom: 1rem;
}

.error-desc {
  font-family: var(--font-rpg);
  font-size: 1.2rem;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}
</style>
