<script setup>
defineProps({
  projects: {
    type: Array,
    required: true
  }
})

const sprites = ['🗡', '💎', '🔮', '⚗']
</script>

<template>
  <section class="inventory-screen">

    <div class="section-header">
      <span class="header-icon">⚔</span>
      <h2 class="section-title">INVENTORY</h2>
      <span class="item-count">{{ projects.length }} ITEMS</span>
    </div>

    <div class="inventory-grid">
      <router-link
        v-for="(project, index) in projects"
        :key="index"
        :to="'/proyecto/' + project.name.toLowerCase()"
        class="slot-link"
      >
        <article class="save-slot">

          <div class="slot-number">SLOT {{ String(index + 1).padStart(2, '0') }}</div>

          <div class="slot-icon">
            <span class="item-sprite">{{ sprites[index % sprites.length] }}</span>
          </div>

          <div class="slot-info">
            <h3 class="item-name">{{ project.name }}</h3>
            <div class="item-type">
              <span class="type-label">TYPE: </span>
              <span class="type-value">{{ project.tech }}</span>
            </div>
            <p class="item-desc">{{ project.description }}</p>
          </div>

          <div class="slot-actions">
            <span class="action-btn">[ VIEW ]</span>
          </div>

          <div class="selection-cursor">►</div>

        </article>
      </router-link>
    </div>

  </section>
</template>

<style scoped>
.inventory-screen {
  border: 3px solid var(--border-bright);
  background: var(--bg-card);
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.section-header {
  background: var(--accent-purple);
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

.item-count {
  background: #000;
  color: var(--accent-purple);
  padding: 0.2rem 0.5rem;
  font-size: 0.4rem;
}

.inventory-grid {
  padding: 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}

.slot-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

.save-slot {
  position: relative;
  background: var(--bg-main);
  border: 3px solid var(--border-bright);
  padding: 1rem;
  cursor: pointer;
  transition: border-color 0.1s, background 0.1s;
  overflow: hidden;
}

.save-slot::before {
  content: '';
  position: absolute;
  inset: 2px;
  border: 1px solid rgba(255, 255, 255, 0.03);
  pointer-events: none;
}

.save-slot:hover {
  border-color: var(--accent-gold);
  background: var(--bg-card);
  animation: slot-flash 0.14s steps(2) infinite;
}

@keyframes slot-flash {
  0%, 100% {
    box-shadow: 0 0 0 1px var(--accent-gold), inset 0 0 16px rgba(255, 215, 0, 0.04);
  }
  50% {
    box-shadow: 0 0 0 2px var(--accent-gold), inset 0 0 28px rgba(255, 215, 0, 0.08);
  }
}

.save-slot:hover .selection-cursor {
  opacity: 1;
  animation: cursor-blink 0.5s steps(1) infinite;
}

.save-slot:hover .action-btn {
  color: var(--accent-gold);
  text-shadow: var(--glow-gold);
}

.selection-cursor {
  position: absolute;
  top: 0.8rem;
  right: 0.8rem;
  color: var(--accent-gold);
  font-size: 1.1rem;
  opacity: 0;
}

@keyframes cursor-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

.slot-number {
  font-family: var(--font-pixel);
  font-size: 0.35rem;
  color: var(--text-dim);
  margin-bottom: 0.7rem;
  letter-spacing: 2px;
}

.slot-icon {
  font-size: 2rem;
  margin-bottom: 0.7rem;
  line-height: 1;
}

.item-sprite {
  display: inline-block;
  animation: item-float 3s ease-in-out infinite;
}

@keyframes item-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  33% { transform: translateY(-4px) rotate(-4deg); }
  66% { transform: translateY(-2px) rotate(4deg); }
}

.slot-info {
  padding-right: 1.5rem;
}

.item-name {
  font-family: var(--font-pixel);
  font-size: 0.55rem;
  color: var(--accent-gold);
  margin-bottom: 0.5rem;
  line-height: 1.5;
}

.item-type {
  font-family: var(--font-rpg);
  font-size: 1rem;
  margin-bottom: 0.5rem;
}

.type-label {
  color: var(--text-dim);
}

.type-value {
  color: var(--accent-blue);
}

.item-desc {
  font-family: var(--font-rpg);
  font-size: 1rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.slot-actions {
  margin-top: 0.8rem;
}

.action-btn {
  font-family: var(--font-pixel);
  font-size: 0.36rem;
  color: var(--text-dim);
  letter-spacing: 1px;
  transition: color 0.12s, text-shadow 0.12s;
}
</style>
