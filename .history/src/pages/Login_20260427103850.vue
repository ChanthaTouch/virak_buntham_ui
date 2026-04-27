<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import useAuth from '../stores/useAuth'

const router  = useRouter()
const { currentUser, login } = useAuth()

const identifier = ref('')
const password   = ref('')
const showPwd    = ref(false)
const activeLang = ref('kh')

async function handleLogin() {
  if (!identifier.value || !password.value) return
  const ok = await login(identifier.value, password.value)
  if (ok) router.push('/')
}
</script>

<template>
  <div class="min-h-screen flex">

    <!-- ── Left: Brand Hero ── -->
    <div class="hidden lg:flex flex-col items-center justify-center flex-[1.1] bg-vet-orange relative overflow-hidden px-12 py-16">
      <!-- Background glow blobs -->
      <div class="absolute top-[-60px] left-[-60px] w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-[-40px] right-[-40px] w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

      <div class="relative z-10 flex flex-col items-center text-center gap-5">
        <!-- Logo -->
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <rect x="5"  y="68" width="110" height="13" rx="3" fill="#3B2B8E" opacity="0.85"/>
          <rect x="12" y="52" width="96"  height="18" rx="3" fill="#3B2B8E"/>
          <rect x="14" y="14" width="24" height="42" rx="4" fill="white" opacity="0.95"/>
          <rect x="48" y="5"  width="24" height="52" rx="4" fill="white" opacity="0.95"/>
          <rect x="82" y="14" width="24" height="42" rx="4" fill="white" opacity="0.95"/>
          <rect x="14" y="52" width="24" height="16" rx="0" fill="#3B2B8E"/>
          <rect x="48" y="52" width="24" height="16" rx="0" fill="#3B2B8E"/>
          <rect x="82" y="52" width="24" height="16" rx="0" fill="#3B2B8E"/>
          <polygon points="5,70 38,54 60,70" fill="#C94410" opacity="0.5"/>
          <text x="60" y="48" text-anchor="middle" font-family="Arial Black" font-size="18" font-weight="900" fill="white">VET</text>
        </svg>

        <h1 class="text-white font-bold text-4xl tracking-tight">VET Express</h1>
        <p class="text-white/75 text-base leading-relaxed max-w-[260px]">
          Cambodia's trusted transport &amp; logistics platform
        </p>

        <!-- Stats -->
        <div class="flex items-center gap-7 mt-6 bg-white/12 rounded-xl px-8 py-5">
          <div class="flex flex-col items-center gap-1">
            <span class="text-white font-bold text-2xl">500K+</span>
            <span class="text-white/65 text-xs">Customers</span>
          </div>
          <div class="w-px h-9 bg-white/25"></div>
          <div class="flex flex-col items-center gap-1">
            <span class="text-white font-bold text-2xl">24/7</span>
            <span class="text-white/65 text-xs">Support</span>
          </div>
          <div class="w-px h-9 bg-white/25"></div>
          <div class="flex flex-col items-center gap-1">
            <span class="text-white font-bold text-2xl">20+</span>
            <span class="text-white/65 text-xs">Destinations</span>
          </div>
        </div>

        <!-- Trust badges -->
        <div class="flex gap-3 mt-4 flex-wrap justify-center">
          <span class="bg-white/15 text-white/80 text-xs px-3 py-1 rounded-full">🚌 Bus Tickets</span>
          <span class="bg-white/15 text-white/80 text-xs px-3 py-1 rounded-full">⛵ Speedboat</span>
          <span class="bg-white/15 text-white/80 text-xs px-3 py-1 rounded-full">📦 Delivery</span>
          <span class="bg-white/15 text-white/80 text-xs px-3 py-1 rounded-full">⚡ EV Charging</span>
        </div>
      </div>
    </div>

    <!-- ── Right: Login Form ── -->
    <div class="flex-1 flex items-center justify-center bg-vet-bg px-6 py-12">
      <div class="w-full max-w-md bg-white rounded-2xl shadow-card p-10">

        <!-- Header -->
        <div class="mb-8">
          <!-- Mobile logo -->
          <div class="flex items-center gap-2 mb-6 lg:hidden">
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
              <rect x="2" y="20" width="32" height="4" rx="1" fill="#3B2B8E"/>
              <rect x="4" y="16" width="28" height="5" rx="1" fill="#3B2B8E"/>
              <rect x="5" y="6" width="7" height="12" rx="1" fill="#E8541A"/>
              <rect x="14" y="3" width="8" height="15" rx="1" fill="#E8541A"/>
              <rect x="24" y="6" width="7" height="12" rx="1" fill="#E8541A"/>
            </svg>
            <span class="font-bold text-vet-orange text-xl">VET Express</span>
          </div>
          <h2 class="text-2xl font-bold text-gray-900">Welcome back</h2>
          <p class="text-vet-muted text-sm mt-1">Sign in to your admin account</p>
        </div>

        <!-- Error alert -->
        <div v-if="currentUser.error"
          class="flex items-start gap-2.5 bg-red-50 border-l-4 border-red-400 text-red-700 rounded-lg px-4 py-3 mb-6 text-sm">
          <span class="mt-0.5">⚠️</span>
          <span>{{ currentUser.error }}</span>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-5">

          <!-- Identifier -->
          <div>
            <label class="block text-sm font-semibold text-gray-800 mb-1.5">
              Phone / Email
            </label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-vet-muted">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </span>
              <input
                v-model="identifier"
                type="text"
                placeholder="admin or admin@vet.com"
                autocomplete="username"
                required
                class="w-full pl-10 pr-4 py-3 border border-vet-border rounded-lg text-sm text-gray-900 bg-white placeholder-gray-300 outline-none focus:border-vet-orange focus:ring-2 focus:ring-vet-orange/15 transition-all"
              />
            </div>
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-semibold text-gray-800 mb-1.5">Password</label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-vet-muted">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input
                v-model="password"
                :type="showPwd ? 'text' : 'password'"
                placeholder="••••••••"
                autocomplete="current-password"
                required
                class="w-full pl-10 pr-11 py-3 border border-vet-border rounded-lg text-sm text-gray-900 bg-white placeholder-gray-300 outline-none focus:border-vet-orange focus:ring-2 focus:ring-vet-orange/15 transition-all"
              />
              <button
                type="button"
                @click="showPwd = !showPwd"
                class="absolute right-3.5 top-1/2 -translate-y-1/2 text-vet-muted hover:text-gray-700 transition-colors"
              >
                <svg v-if="!showPwd" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                </svg>
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Remember + Forgot -->
          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2 text-vet-muted cursor-pointer">
              <input type="checkbox" class="w-4 h-4 accent-vet-orange rounded" />
              Remember me
            </label>
            <a href="#" class="text-vet-orange font-semibold hover:text-vet-orange-dk transition-colors">
              Forgot password?
            </a>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="currentUser.loading"
            class="w-full py-3.5 bg-vet-orange hover:bg-vet-orange-dk disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-base rounded-lg transition-colors flex items-center justify-center gap-2 mt-2"
          >
            <svg v-if="currentUser.loading" class="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="white" stroke-width="3"/>
              <path class="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            <span>{{ currentUser.loading ? 'Signing in…' : 'Sign In' }}</span>
          </button>
        </form>

        <!-- Demo hint -->
        <p class="text-center text-xs text-vet-muted mt-5">
          Demo credentials: <span class="font-semibold text-gray-600">admin</span> /
          <span class="font-semibold text-gray-600">password</span>
        </p>

        <!-- Language switcher -->
        <div class="flex justify-center gap-6 mt-6 pt-5 border-t border-vet-border">
          <button
            v-for="lang in [{ code:'kh', label:'ភាសាខ្មែរ' }, { code:'en', label:'English' }, { code:'zh', label:'中文' }]"
            :key="lang.code"
            @click="activeLang = lang.code"
            class="text-sm transition-colors"
            :class="activeLang === lang.code
              ? 'text-vet-orange font-bold border-b-2 border-vet-orange pb-0.5'
              : 'text-vet-muted hover:text-gray-700'"
          >{{ lang.label }}</button>
        </div>

        <p class="text-right text-[11px] text-gray-300 mt-3">v 2.1.6</p>
      </div>
    </div>

  </div>
</template>