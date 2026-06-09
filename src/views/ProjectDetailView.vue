<script setup>
import { computed } from 'vue'
import { useLanguage } from '../composables/useLanguage'

// Se recibe el parámetro :id de la URL directamente como una prop gracias a 'props: true' en el router
const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const { currentLang } = useLanguage()

// Base de datos local simulada para el detalle detallado de cada desarrollo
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

// Computada para obtener los datos correctos según la URL y el idioma del switch global
const projectInfo = computed(() => {
  const slug = props.id.toLowerCase()
  return projectsDb[slug]?.[currentLang.value] || { title: 'Not Found', fullDesc: 'Project not found.' }
})
</script>

<template>
  <div class="detail-container">
    <router-link to="/" class="back-link">← Volver al Portfolio</router-link>
    
    <article v-if="projectInfo.title !== 'Not Found'" class="project-content">
      <h1>{{ projectInfo.title }}</h1>
      <p class="subtitle"><strong>Área:</strong> {{ projectInfo.scope }}</p>
      <span class="tech-stack">{{ projectInfo.stack }}</span>
      <p class="description">{{ projectInfo.fullDesc }}</p>
    </article>
    
    <div v-else class="error-state">
      <h1>Proyecto no encontrado</h1>
      <p>El desarrollo que estás buscando no existe en los registros actuales.</p>
    </div>
  </div>
</template>

<style scoped>
.detail-container {
  max-width: 800px;
  margin: 4rem auto;
  padding: 0 2rem;
  font-family: system-ui, sans-serif;
}
.back-link {
  color: #42b883;
  text-decoration: none;
  font-weight: bold;
  display: inline-block;
  margin-bottom: 2rem;
}
.project-content h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: #2c3e50;
}
.subtitle {
  color: #666;
  margin-bottom: 1rem;
}
.tech-stack {
  background-color: #f4f4f4;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  font-size: 0.85rem;
  font-family: monospace;
}
.description {
  margin-top: 2rem;
  line-height: 1.8;
  font-size: 1.1rem;
  color: #333;
}
</style>