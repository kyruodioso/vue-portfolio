<script setup>
// Se define qué propiedades recibe este componente desde el padre
defineProps({
  profile: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="hero-section">
    <h1>{{ profile.name }}</h1>
    
    <div class="roles">
      <!-- Directiva v-for para iterar sobre el array de roles -->
      <span v-for="(role, index) in profile.roles" :key="index" class="badge">
        {{ role }}
      </span>
    </div>

    <p>
      Especializado en el desarrollo de soluciones escalables con un stack robusto:
      {{ profile.techStack.join(', ') }}.
    </p>
  </section>
</template>

<style scoped>
.hero-section {
  text-align: center;
  padding: 4rem 0;
  border-bottom: 1px solid #eaeaea;
}
h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}
.badge {
  background-color: #333;
  color: white;
  padding: 0.4rem 1rem;
  margin: 0 0.5rem;
  border-radius: 20px;
  font-size: 0.9rem;
}
</style>