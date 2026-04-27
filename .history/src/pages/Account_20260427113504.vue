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
  <div class="min-h-screen bg-vet-bg px-4 py-6">
    <div class="max-w-md mx-auto">
      <div class="bg-white rounded-xl p-4 shadow-card border border-vet-border mb-4 flex items-center gap-4">
        <div class="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-3xl">👤</div>
        <div>
          <div class="font-semibold text-lg">{{ currentUser.user?.name || 'Guest' }}</div>
          <div class="text-sm text-vet-muted">{{ currentUser.user?.role || 'No role' }}</div>
          <div class="text-xs text-vet-muted mt-1">{{ currentUser.user?.email || '' }}</div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-card border border-vet-border">
        <h3 class="font-medium mb-3">Account</h3>
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <div class="text-sm text-vet-muted">Name</div>
            <div class="text-sm">{{ currentUser.user?.name }}</div>
          </div>
          <div class="flex items-center justify-between">
            <div class="text-sm text-vet-muted">Email</div>
            <div class="text-sm">{{ currentUser.user?.email }}</div>
          </div>
          <div class="flex items-center justify-between">
            <div class="text-sm text-vet-muted">Role</div>
            <div class="text-sm">{{ currentUser.user?.role }}</div>
          </div>
        </div>

        <div class="mt-6">
          <button @click="handleLogout" class="w-full py-2 bg-red-600 text-white rounded">Logout</button>
        </div>
      </div>
    </div>
  </div>
</template>
