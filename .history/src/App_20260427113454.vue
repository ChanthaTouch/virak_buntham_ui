<script setup lang="ts">
import { useRouter } from 'vue-router'
import useAuth from './stores/useAuth'

const router = useRouter()
const { currentUser, logout } = useAuth()

function handleLogout() {
  logout()
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-vet-bg">

    <!-- ── Top Navigation (authenticated only) ── -->
    <header v-if="currentUser.token" class="sticky top-0 z-50 bg-vet-orange shadow-card-lg">
      <div class="max-w-7xl mx-auto px-6 h-16 flex items-center gap-8">

        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2.5 flex-shrink-0">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect x="2" y="20" width="32" height="4" rx="1" fill="#3B2B8E" opacity="0.9"/>
            <rect x="4" y="16" width="28" height="5" rx="1" fill="#3B2B8E"/>
            <rect x="5" y="6" width="7" height="12" rx="1" fill="white" opacity="0.95"/>
            <rect x="14" y="3" width="8" height="15" rx="1" fill="white" opacity="0.95"/>
            <rect x="24" y="6" width="7" height="12" rx="1" fill="white" opacity="0.95"/>
            <text x="18" y="16" text-anchor="middle" font-family="Arial Black" font-size="6.5" font-weight="900" fill="white">VET</text>
          </svg>
          <span class="text-white font-bold text-lg tracking-wide">VET Express</span>
        </router-link>

        <!-- Nav links -->
        <nav class="flex items-center gap-1 flex-1">
          <router-link
            to="/"
            class="px-3.5 py-1.5 rounded-md text-sm font-medium text-white/80 hover:bg-white/15 hover:text-white transition-colors"
            active-class="bg-white/20 text-white font-semibold"
            exact
          >Dashboard</router-link>
          <router-link
            to="/orders"
            class="px-3.5 py-1.5 rounded-md text-sm font-medium text-white/80 hover:bg-white/15 hover:text-white transition-colors"
            active-class="bg-white/20 text-white font-semibold"
          >Orders</router-link>
          <router-link
            to="/admin/users"
            class="px-3.5 py-1.5 rounded-md text-sm font-medium text-white/80 hover:bg-white/15 hover:text-white transition-colors"
            active-class="bg-white/20 text-white font-semibold"
          >Users</router-link>
          <router-link
            to="/admin/permissions"
            class="px-3.5 py-1.5 rounded-md text-sm font-medium text-white/80 hover:bg-white/15 hover:text-white transition-colors"
            active-class="bg-white/20 text-white font-semibold"
          >Permissions</router-link>
        </nav>

        <!-- User info + logout -->
        <div class="flex items-center gap-3 ml-auto flex-shrink-0">
          <router-link to="/account" class="text-white font-semibold text-sm">{{ currentUser.user?.name }}</router-link>
          <router-link to="/account" class="text-xs text-white/70 bg-white/15 px-2.5 py-0.5 rounded-full">{{ currentUser.user?.role }}</router-link>
          <button
            @click="handleLogout"
            class="px-3.5 py-1.5 rounded-md border border-white/40 text-white text-sm font-medium hover:bg-white/20 transition-colors"
          >Logout</button>
        </div>

      </div>
    </header>

    <!-- ── Page Content ── -->
    <main
      class="flex-1"
      :class="currentUser.token ? 'max-w-7xl w-full mx-auto px-6 py-8' : ''"
    >
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

  </div>
</template>

<style>
@import './style.css';

.fade-enter-active,
.fade-leave-active { transition: opacity 0.18s ease; }
.fade-enter-from,
.fade-leave-to     { opacity: 0; }
</style>