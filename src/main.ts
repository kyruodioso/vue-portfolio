
import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from './router' // <-- Importamos nuestra configuración

const app = createApp(App)
app.use(createPinia())

app.use(router) // <-- Le decimos a Vue que inyecte el Router
app.mount('#app')