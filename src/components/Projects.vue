<script setup>
defineProps({
  projects: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section class="projects-section">
    <h2>Proyectos Destacados</h2>
    
    <div class="grid">
      <router-link 
        v-for="(project, index) in projects" 
        :key="index" 
        :to="'/proyecto/' + project.name.toLowerCase()"
        class="card-link"
      >
        <article class="card">
          <h3>{{ project.name }}</h3>
          <span class="tech-tag">{{ project.tech }}</span>
          <p>{{ project.description }}</p>
        </article>
      </router-link>
    </div>
  </section>
</template>

<style scoped>
.card-link {
  text-decoration: none;
  color: inherit;
}

.projects-section {
  padding: 3rem 0;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 1.5rem;
}
.card {
  border: 1px solid #eaeaea;
  padding: 1.5rem;
  border-radius: 8px;
  transition: transform 0.2s, box-shadow 0.2s;
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.05);
}
.tech-tag {
  display: inline-block;
  font-size: 0.8rem;
  color: #42b883; /* El verde clásico de Vue */
  font-weight: bold;
  margin-bottom: 1rem;
}
</style>