<script setup>
defineProps({
  profile: {
    type: Object,
    required: true
  }
})

const skillLevels = {
  'Vue': 95,
  'React': 90,
  'Next.js': 85,
  'Node.js': 85,
  'TypeScript': 90,
  'Django': 72,
  'SQL': 80,
  'PostgreSQL': 78,
}

function getLevel(tech) {
  return skillLevels[tech] ?? 70
}

function getBarColor(level) {
  if (level >= 90) return 'var(--accent-green)'
  if (level >= 78) return 'var(--accent-blue)'
  return 'var(--accent-purple)'
}
</script>

<template>
  <section class="status-screen">

    <div class="status-header">
      <span class="header-title">[ CHARACTER STATUS ]</span>
      <span class="level-badge">LVL 99</span>
    </div>

    <div class="character-main">
      <div class="avatar-container">
        <div class="avatar">
          <span class="avatar-sprite">⚔</span>
        </div>
        <div class="idle-indicator">▼</div>
      </div>

      <div class="character-info">
        <h1 class="hero-name">{{ profile.name }}</h1>
        <div class="classes">
          <span v-for="(role, i) in profile.roles" :key="i" class="class-badge">
            {{ role }}
          </span>
        </div>
        <div class="vitals">
          <div class="bar-row">
            <span class="bar-label">HP</span>
            <div class="bar-track">
              <div class="bar-fill hp-fill"></div>
            </div>
            <span class="bar-value">9999/9999</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">MP</span>
            <div class="bar-track">
              <div class="bar-fill mp-fill"></div>
            </div>
            <span class="bar-value">8700/9999</span>
          </div>
        </div>
      </div>
    </div>

    <div class="skills-panel">
      <div class="panel-label">◆ TECH SKILLS</div>
      <div class="skills-grid">
        <div v-for="tech in profile.techStack" :key="tech" class="skill-row">
          <span class="skill-name">{{ tech }}</span>
          <div class="skill-track">
            <div
              class="skill-fill"
              :style="{ width: getLevel(tech) + '%', backgroundColor: getBarColor(getLevel(tech)) }"
            ></div>
          </div>
          <span class="skill-val">{{ getLevel(tech) }}</span>
        </div>
      </div>
    </div>

    <div class="bottom-decoration">
      <span v-for="n in 40" :key="n" class="deco-char">◈</span>
    </div>

  </section>
</template>

<style scoped>
.status-screen {
  border: 3px solid var(--border-bright);
  background: var(--bg-card);
  margin-bottom: 1.5rem;
  overflow: hidden;
  position: relative;
}

.status-screen::before {
  content: '';
  position: absolute;
  inset: 3px;
  border: 1px solid rgba(255, 215, 0, 0.08);
  pointer-events: none;
  z-index: 0;
}

.status-header {
  background: var(--accent-gold);
  color: #000;
  font-family: var(--font-pixel);
  font-size: 0.55rem;
  padding: 0.6rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-title {
  letter-spacing: 1px;
}

.level-badge {
  background: #000;
  color: var(--accent-gold);
  padding: 0.2rem 0.6rem;
  font-size: 0.5rem;
}

.character-main {
  display: flex;
  gap: 2rem;
  padding: 1.5rem;
  border-bottom: 2px solid var(--border-default);
  flex-wrap: wrap;
}

.avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
}

.avatar {
  width: 80px;
  height: 80px;
  border: 3px solid var(--accent-gold);
  background: var(--bg-main);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.4rem;
  animation: float 2.5s ease-in-out infinite;
  box-shadow: var(--glow-gold);
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-7px); }
}

.idle-indicator {
  color: var(--accent-gold);
  font-size: 0.85rem;
  animation: blink-idle 1s steps(1) infinite;
}

@keyframes blink-idle {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

.character-info {
  flex: 1;
  min-width: 200px;
}

.hero-name {
  font-family: var(--font-pixel);
  font-size: 0.72rem;
  color: var(--accent-gold);
  text-shadow: var(--glow-gold);
  margin-bottom: 0.8rem;
  letter-spacing: 1px;
  line-height: 1.6;
}

.classes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.class-badge {
  font-family: var(--font-rpg);
  font-size: 1.05rem;
  background: var(--bg-main);
  border: 2px solid var(--accent-green);
  color: var(--accent-green);
  padding: 0.15rem 0.6rem;
  text-shadow: 0 0 6px rgba(0, 255, 136, 0.4);
}

.vitals {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.bar-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.bar-label {
  font-family: var(--font-pixel);
  font-size: 0.4rem;
  color: var(--accent-gold);
  width: 18px;
  flex-shrink: 0;
}

.bar-track {
  flex: 1;
  height: 12px;
  background: var(--bg-main);
  border: 2px solid var(--border-bright);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
}

.hp-fill {
  width: 100%;
  background: var(--accent-red);
  animation: hp-pulse 3s ease-in-out infinite;
}

.mp-fill {
  width: 87%;
  background: var(--accent-blue);
}

@keyframes hp-pulse {
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.4); }
}

.bar-value {
  font-family: var(--font-rpg);
  font-size: 1rem;
  color: var(--text-secondary);
  width: 90px;
  text-align: right;
  flex-shrink: 0;
}

.skills-panel {
  padding: 1.2rem 1.5rem 1rem;
}

.panel-label {
  font-family: var(--font-pixel);
  font-size: 0.45rem;
  color: var(--accent-green);
  text-shadow: var(--glow-green);
  margin-bottom: 1rem;
  letter-spacing: 2px;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.45rem;
}

.skill-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.skill-name {
  font-family: var(--font-rpg);
  font-size: 1.1rem;
  color: var(--text-primary);
  width: 90px;
  flex-shrink: 0;
  white-space: nowrap;
}

.skill-track {
  flex: 1;
  height: 10px;
  background: var(--bg-main);
  border: 2px solid var(--border-default);
  overflow: hidden;
}

.skill-fill {
  height: 100%;
  transition: width 1.5s ease;
}

.skill-val {
  font-family: var(--font-rpg);
  font-size: 1rem;
  color: var(--text-secondary);
  width: 28px;
  text-align: right;
  flex-shrink: 0;
}

.bottom-decoration {
  display: flex;
  overflow: hidden;
  height: 18px;
  padding: 0 6px;
  align-items: center;
  gap: 3px;
  border-top: 1px solid var(--border-default);
}

.deco-char {
  font-size: 7px;
  color: var(--border-bright);
  flex-shrink: 0;
}
</style>
