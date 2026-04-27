import { createRouter, createWebHistory } from 'vue-router'
import useAuth from '../stores/useAuth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('../pages/Login.vue'),
      meta: { public: true },
    },
    {
      path: '/',
      name: 'Dashboard',
      component: () => import('../pages/Dashboard.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/orders',
      name: 'Orders',
      component: () => import('../pages/Orders.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/admin/users',
      name: 'AdminUsers',
      component: () => import('../pages/AdminUsers.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/admin/permissions',
      name: 'AdminPermissions',
      component: () => import('../pages/PermissionsMatrix.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/account',
      name: 'Account',
      component: () => import('../pages/Account.vue'),
      meta: { requiresAuth: true },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.beforeEach((to) => {
  const { currentUser } = useAuth()
  const isLoggedIn = !!currentUser.token
  if (to.meta.requiresAuth && !isLoggedIn) return { name: 'Login' }
  if (to.name === 'Login' && isLoggedIn) return { name: 'Dashboard' }
})

export default router