<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuth } from '../stores/useAuth'

const router = useRouter()
const { currentUser, logout } = useAuth()

function handleLogout() {
  logout()
  router.push('/login')
}
</script>

<template>
  <div class="max-w-md mx-auto px-4 py-6">
    <div class="bg-white rounded-xl p-6 shadow-sm border border-vet-border">
      <div class="flex items-center gap-4">
        <div class="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-3xl">👤</div>
        <div>
          <div class="font-semibold text-lg">{{ currentUser.user?.name }}</div>
          <div class="text-sm text-vet-muted">{{ currentUser.user?.email }}</div>
          <div class="text-xs text-vet-muted mt-1">Role: <strong>{{ currentUser.user?.role }}</strong></div>
        </div>
      </div>

      <div class="mt-6 space-y-3">
        <button class="w-full px-4 py-2 bg-vet-orange text-white rounded" @click="handleLogout">Logout</button>
        <button class="w-full px-4 py-2 border rounded" @click="router.back()">Back</button>
      </div>
    </div>
  </div>
</template>
