<script setup>
defineProps({
  jobs: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section class="quest-log">

    <div class="section-header">
      <span class="header-icon">📜</span>
      <h2 class="section-title">QUEST LOG</h2>
      <span class="quest-count">{{ jobs.length }} COMPLETE</span>
    </div>

    <div class="quest-list">
      <article v-for="(job, index) in jobs" :key="index" class="quest-entry">

        <div class="quest-status">
          <span class="status-star">★</span>
          <span class="quest-type">MAIN<br>QUEST</span>
        </div>

        <div class="quest-body">
          <div class="quest-title-row">
            <span class="quest-cursor">►</span>
            <h3 class="quest-role">{{ job.role }}</h3>
          </div>
          <div class="quest-company">
            <span class="company-bracket">[ FACTION: </span>
            <span class="company-name">{{ job.company }}</span>
            <span class="company-bracket"> ]</span>
          </div>
          <p class="quest-desc">{{ job.description }}</p>
        </div>

        <div class="quest-reward">
          <div class="reward-label">EXP+</div>
          <div class="reward-value">{{ 9999 - index * 1111 }}</div>
        </div>

      </article>
    </div>

  </section>
</template>

<style scoped>
.quest-log {
  border: 3px solid var(--border-bright);
  background: var(--bg-card);
  margin-bottom: 1.5rem;
  overflow: hidden;
}

.section-header {
  background: var(--accent-green);
  color: #000;
  font-family: var(--font-pixel);
  font-size: 0.55rem;
  padding: 0.6rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.header-icon {
  font-size: 1rem;
}

.section-title {
  font-family: var(--font-pixel);
  font-size: 0.55rem;
  color: #000;
  flex: 1;
}

.quest-count {
  background: #000;
  color: var(--accent-green);
  padding: 0.2rem 0.5rem;
  font-size: 0.4rem;
}

.quest-list {
  padding: 0.5rem;
}

.quest-entry {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid var(--border-default);
  transition: background 0.12s;
  align-items: flex-start;
}

.quest-entry:last-child {
  border-bottom: none;
}

.quest-entry:hover {
  background: rgba(255, 215, 0, 0.03);
}

.quest-entry:hover .quest-cursor {
  animation: blink-cursor 0.4s steps(1) infinite;
}

@keyframes blink-cursor {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

.quest-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  min-width: 60px;
  padding-top: 0.2rem;
}

.status-star {
  font-size: 1.6rem;
  color: var(--accent-gold);
  text-shadow: var(--glow-gold);
  line-height: 1;
}

.quest-type {
  font-family: var(--font-pixel);
  font-size: 0.3rem;
  color: var(--accent-gold);
  text-align: center;
  line-height: 1.6;
}

.quest-body {
  flex: 1;
}

.quest-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.4rem;
}

.quest-cursor {
  color: var(--accent-gold);
  font-size: 1rem;
  line-height: 1;
}

.quest-role {
  font-family: var(--font-pixel);
  font-size: 0.5rem;
  color: var(--text-primary);
  line-height: 1.5;
}

.quest-company {
  font-family: var(--font-rpg);
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.company-bracket {
  color: var(--text-secondary);
}

.company-name {
  color: var(--accent-blue);
}

.quest-desc {
  font-family: var(--font-rpg);
  font-size: 1.1rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.quest-reward {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-width: 55px;
  padding-top: 0.2rem;
  gap: 0.2rem;
}

.reward-label {
  font-family: var(--font-pixel);
  font-size: 0.3rem;
  color: var(--accent-green);
  letter-spacing: 1px;
}

.reward-value {
  font-family: var(--font-rpg);
  font-size: 1.5rem;
  color: var(--accent-gold);
  text-shadow: var(--glow-gold);
  line-height: 1;
}
</style>
