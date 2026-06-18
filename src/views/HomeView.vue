<script setup>
import { computed } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import Hero from '../components/Hero.vue'
import Experience from '../components/Experience.vue'
import Projects from '../components/Projects.vue'
import LanguageToggle from '../components/LanguageToggle.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import BattleLog from '../components/BattleLog.vue'

const { currentLang } = useLanguage()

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

const currentProfile = computed(() => dictionaries[currentLang.value].profile)
const currentExperience = computed(() => dictionaries[currentLang.value].experience)
const currentProjects = computed(() => dictionaries[currentLang.value].projects)
</script>

<template>
  <main class="dungeon-layout">

    <header class="hud-bar">
      <div class="hud-left">
        <span class="hud-title">◈ PORTFOLIO.EXE</span>
      </div>
      <div class="hud-right">
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>

    <div class="content-area">
      <Hero :profile="currentProfile" />
      <BattleLog :player-name="currentProfile.name.split(' ')[0]" />
      <Experience :jobs="currentExperience" />
      <Projects :projects="currentProjects" />
    </div>

    <footer class="status-bar">
      <span>READY</span>
      <span class="sep">◈</span>
      <span>VER 1.0.0</span>
      <span class="sep">◈</span>
      <span>{{ currentLang.toUpperCase() }} MODE</span>
    </footer>

  </main>
</template>

<style scoped>
.dungeon-layout {
  min-height: 100vh;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1.5rem 2rem;
  display: flex;
  flex-direction: column;
}

.hud-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg-main);
  border-bottom: 2px solid var(--border-bright);
  padding: 0.8rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.hud-title {
  font-family: var(--font-pixel);
  font-size: 0.5rem;
  color: var(--accent-gold);
  text-shadow: var(--glow-gold);
  letter-spacing: 3px;
}

.hud-right {
  display: flex;
  gap: 0.7rem;
  align-items: center;
}

.content-area {
  flex: 1;
}

.status-bar {
  margin-top: 1.5rem;
  border-top: 2px solid var(--border-bright);
  padding: 0.6rem 0;
  font-family: var(--font-pixel);
  font-size: 0.38rem;
  color: var(--text-dim);
  display: flex;
  gap: 1rem;
  align-items: center;
  letter-spacing: 1px;
}

.sep {
  color: var(--border-bright);
}
</style>
