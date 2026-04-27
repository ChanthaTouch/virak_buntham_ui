<script setup lang="ts">
import { useRouter } from 'vue-router'
import useAuth from './stores/useAuth'

const router = useRouter()
const { currentUser } = useAuth()
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <header class="bg-white border-b">
      <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div class="font-bold">Virak Buntag</div>
        <nav class="flex gap-3">
          <router-link to="/" class="px-3 py-1 rounded hover:bg-slate-100">Dashboard</router-link>
          <router-link to="/orders" class="px-3 py-1 rounded hover:bg-slate-100">Orders</router-link>
          <router-link to="/admin/users" class="px-3 py-1 rounded hover:bg-slate-100">Users</router-link>
          <router-link to="/login" class="px-3 py-1 rounded hover:bg-slate-100">Login</router-link>
        </nav>
        <div class="text-sm">{{ currentUser.name }} — <em>{{ currentUser.role }}</em></div>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-4 py-6">
      <router-view />
    </main>
  </div>
</template>
