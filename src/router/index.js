import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Setting from '../components/Setting.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/setting', component: Setting },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router