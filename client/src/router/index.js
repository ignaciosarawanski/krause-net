import { createRouter, createWebHistory } from 'vue-router'
import Main from '../views/Main.vue'
import Login from '../views/Login.vue'

const routes = [
  { path: '/', name: 'Main', component: Main },
  { path: '/login', name: 'Login', component: Login },
  // Add more routes here
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router