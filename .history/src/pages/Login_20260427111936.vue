<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../stores/useAuth'

const router  = useRouter()
const { currentUser, login } = useAuth()

const identifier = ref('')
const password   = ref('')
const showPwd    = ref(false)

async function handleLogin() {
  if (!identifier.value || !password.value) return
  const ok = await login(identifier.value.trim(), password.value)
  if (ok) router.push('/')
}

function fillDemo(id: string, pwd: string) {
  identifier.value = id
  password.value = pwd
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-vet-bg px-6 py-12">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-card p-8">
      <h2 class="text-2xl font-bold mb-1">Sign in</h2>
      <p class="text-sm text-vet-muted mb-6">Use demo credentials or quick-fill for each role.</p>

      <div v-if="currentUser.error" class="mb-4 text-sm text-red-600">{{ currentUser.error }}</div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email or username</label>
          <input v-model="identifier" type="text" autocomplete="username" placeholder="customer@example.com" class="w-full px-3 py-2 border rounded" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <div class="relative">
            <input v-model="password" :type="showPwd ? 'text' : 'password'" autocomplete="current-password" placeholder="password" class="w-full px-3 py-2 border rounded" />
            <button type="button" @click="showPwd = !showPwd" class="absolute right-2 top-2 text-sm">{{ showPwd ? 'Hide' : 'Show' }}</button>
          </div>
        </div>

        <button type="submit" :disabled="currentUser.loading" class="w-full py-2 bg-vet-orange text-white rounded">
          {{ currentUser.loading ? 'Signing in…' : 'Sign in' }}
        </button>
      </form>

      <div class="mt-6">
        <div class="text-sm font-medium mb-2">Quick demo logins</div>
        <div class="flex flex-wrap gap-2">
          <button class="px-3 py-1 bg-slate-100 rounded" @click="fillDemo('customer@example.com', 'password123')">Customer</button>
          <button class="px-3 py-1 bg-slate-100 rounded" @click="fillDemo('delivery@example.com', 'delivery123')">Delivery</button>
          <button class="px-3 py-1 bg-slate-100 rounded" @click="fillDemo('driver@example.com', 'driver123')">Driver</button>
          <button class="px-3 py-1 bg-slate-100 rounded" @click="fillDemo('staff@example.com', 'staff123')">Staff</button>
          <button class="px-3 py-1 bg-slate-100 rounded" @click="fillDemo('admin@vet.com', 'admin')">Admin</button>
          <button class="px-3 py-1 bg-slate-100 rounded" @click="fillDemo('superadmin@example.com', 'super123')">Super Admin</button>
        </div>
      </div>

      <p class="mt-4 text-xs text-vet-muted">Demo credentials:
        <strong>customer@example.com</strong> / <strong>password123</strong>,
        <strong>staff@example.com</strong> / <strong>staff123</strong>,
        <strong>delivery@example.com</strong> / <strong>delivery123</strong>,
        <strong>driver@example.com</strong> / <strong>driver123</strong>,
        <strong>admin@vet.com</strong> / <strong>admin</strong>,
        <strong>superadmin@example.com</strong> / <strong>super123</strong>
      </p>
    </div>
  </div>
</template>