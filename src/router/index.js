import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductoDetalle from '../views/ProductoDetalle.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/producto/:id', component: ProductoDetalle }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router