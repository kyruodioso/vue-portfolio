<script setup>
defineProps({
  jobs: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section class="experience-section">
    <h2>Experiencia Profesional</h2>
    
    <div class="job-list">
      <article v-for="(job, index) in jobs" :key="index" class="job-card">
        <h3>{{ job.role }}</h3>
        <h4>{{ job.company }}</h4>
        <p>{{ job.description }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.experience-section {
  padding: 3rem 0;
  border-bottom: 1px solid #eaeaea;
}
.job-card {
  margin-bottom: 2rem;
}
h3 {
  margin: 0;
  color: #2c3e50;
}
h4 {
  margin: 0.3rem 0 1rem 0;
  color: #666;
  font-weight: 500;
}
</style>