<template>
  <RouterView />
</template>

<style>
:root {
  --bg-main: #ffffff;
  --bg-card: #f9f9f9;
  --text-primary: #2c3e50;
  --text-secondary: #666666;
  --border-color: #eaeaea;
  --accent-color: #42b883; /* Verde Vue */
}

[data-theme='dark'] {
  --bg-main: #121212;
  --bg-card: #1e1e1e;
  --text-primary: #e0e0e0;
  --text-secondary: #a0a0a0;
  --border-color: #333333;
  --accent-color: #3fb27f;
}

body {
  background-color: var(--bg-main);
  color: var(--text-primary);
  transition: background-color 0.3s ease, color 0.3s ease; 
  margin: 0;
  padding: 0;
}
</style>