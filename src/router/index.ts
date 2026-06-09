// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProjectDetailView from '../views/ProjectDetailView.vue' 

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/proyecto/:id',
    name: 'project-detail',
    component: ProjectDetailView,
    props: true 
  }
]

const router = createRouter({
  // Se usa el historial nativo del navegador (HTML5 History API)
  history: createWebHistory(),
  routes
})

export default router