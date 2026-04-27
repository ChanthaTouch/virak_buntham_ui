<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../stores/useAuth'

const open = ref(false)
const router = useRouter()
const { currentUser, logout } = useAuth()

function toggle() { open.value = !open.value }

function doLogout() {
  logout()
  open.value = false
  router.push('/login')
}

function goProfile() {
  open.value = false
  router.push('/profile')
}
</script>

<template>
  <div class="relative">
    <button @click="toggle" class="flex items-center gap-3">
      <div class="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center">👤</div>
      <div class="text-sm text-white/90 hidden sm:block">{{ currentUser.user?.name }}</div>
    </button>

    <div v-if="open" class="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-card border border-vet-border text-sm">
      <button @click="goProfile" class="w-full text-left px-4 py-2 hover:bg-slate-50">Profile</button>
      <button @click="doLogout" class="w-full text-left px-4 py-2 text-red-600 hover:bg-slate-50">Logout</button>
    </div>
  </div>
</template>
