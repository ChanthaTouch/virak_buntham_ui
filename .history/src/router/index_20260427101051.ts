import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/Login.vue'
import Dashboard from '../pages/Dashboard.vue'
import Orders from '../pages/Orders.vue'
import AdminUsers from '../pages/AdminUsers.vue'

const routes = [
  { path: '/', name: 'home', component: Dashboard },
  { path: '/login', name: 'login', component: Login },
  { path: '/orders', name: 'orders', component: Orders },
  { path: '/admin/users', name: 'admin-users', component: AdminUsers },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
