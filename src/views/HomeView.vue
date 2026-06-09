<script setup>
import { computed } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import Hero from '../components/Hero.vue'
import Experience from '../components/Experience.vue'
import Projects from '../components/Projects.vue'
import LanguageToggle from '../components/LanguageToggle.vue' // <-- Importamos el botón
import ThemeToggle from '@/components/ThemeToggle.vue'

const { currentLang } = useLanguage() // <-- Traemos el estado global

// --- DICCIONARIOS ---
const dictionaries = {
  es: {
    profile: {
      name: 'Cristian Ariel Bejarano',
      roles: ['Desarrollador Full Stack', 'Líder Técnico', 'Líder de Proyecto'],
      techStack: ['Vue', 'React', 'Next.js', 'Node.js', 'TypeScript', 'Django', 'SQL', 'PostgreSQL']
    },
    experience: [
      { company: 'Solsteinn Innovations', role: 'Líder de Proyecto & Líder Técnico', description: 'Liderazgo técnico y gestión de proyectos de desarrollo.' },
      { company: 'Gestión Operativa', role: 'Administración y Operaciones', description: 'Más de 15 años de experiencia en gestión operativa y coordinación.' }
    ],
    projects: [
      { name: 'Xenobios', tech: 'React Three Fiber, Supabase', description: 'Desarrollo de videojuego 3D RPG, integrando mecánicas de combate.' },
      { name: 'Laia', tech: 'E-commerce / Gestión de Marca', description: 'Creación de marca de indumentaria, diseño de identidad y automatización.' }
    ]
  },
  en: {
    profile: {
      name: 'Cristian Ariel Bejarano',
      roles: ['Full Stack Developer', 'Tech Lead', 'Project Manager'],
      techStack: ['Vue', 'React', 'Next.js', 'Node.js', 'TypeScript', 'Django', 'SQL', 'PostgreSQL']
    },
    experience: [
      { company: 'Solsteinn Innovations', role: 'Project Manager & Tech Lead', description: 'Technical leadership, software architecture, and agile project delivery.' },
      { company: 'Operations Management', role: 'Operations Administrator', description: 'Over 15 years of background in operational workflows, troubleshooting, and team coordination.' }
    ],
    projects: [
      { name: 'Xenobios', tech: 'React Three Fiber, Supabase', description: '3D RPG game development, featuring combat mechanics and state management.' },
      { name: 'Laia', tech: 'E-commerce / Brand Management', description: 'Apparel brand launch, strict visual identity guidelines, and workflow automation.' }
    ]
  }
}

// Propiedades computadas que reaccionan al cambio de idioma automáticamente
const currentProfile = computed(() => dictionaries[currentLang.value].profile)
const currentExperience = computed(() => dictionaries[currentLang.value].experience)
const currentProjects = computed(() => dictionaries[currentLang.value].projects)
</script>

<template>
  <main class="portfolio-container">
    
    <header class="top-bar">
      <LanguageToggle />
      <ThemeToggle />
    </header>

    <Hero :profile="currentProfile" />
    <Experience :jobs="currentExperience" />
    <Projects :projects="currentProjects" />
  </main>
</template>

<style scoped>
.portfolio-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: system-ui, -apple-system, sans-serif;
}
.top-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 2rem;
}
.card {
  border: 1px solid var(--border-color);
  background-color: var(--bg-card);      
  padding: 1.5rem;
}
</style>