<script setup lang="ts">
import useAuth from '../stores/useAuth'

const { currentUser } = useAuth()

const services = [
  { icon: '🚌', label: 'Bus Tickets\n(China Route)', bg: 'bg-vet-orange-lt', route: '/orders' },
  { icon: '🔥', label: 'Bus Tickets\n(VIP)',         bg: 'bg-amber-50',       route: '/orders' },
  { icon: '⛵', label: 'Speedboat\nTickets',          bg: 'bg-blue-50',        route: '/orders' },
  { icon: '⚡', label: 'EV Charging\nStation',        bg: 'bg-green-50',       route: '/orders' },
  { icon: '🚐', label: 'Car Rental\nService',         bg: 'bg-purple-50',      route: '/orders' },
  { icon: '🛒', label: 'Store\n& Shop',               bg: 'bg-teal-50',        route: '/orders' },
]

const stats = [
  { label: 'Total Orders',   value: '12,480', change: '+8.2%',  up: true,  icon: '📦' },
  { label: 'Revenue (USD)',  value: '$48,290', change: '+12.4%', up: true,  icon: '💰' },
  { label: 'Active Users',   value: '3,204',  change: '+5.1%',  up: true,  icon: '👥' },
  { label: 'Pending Orders', value: '134',    change: '-3.2%',  up: false, icon: '⏳' },
]

const destinations = [
  { name: 'Apikjun Resort',          from: '$100', to: '$474', gradFrom: '#4a9eca', gradTo: '#1a5a7a' },
  { name: 'Camping Park Ratanakiri', from: '$70',  to: '$189', gradFrom: '#6aad4a', gradTo: '#2d5a1a' },
  { name: 'Sihanoukville Beach',     from: '$45',  to: '$220', gradFrom: '#4a7aea', gradTo: '#1a3a8a' },
]

const delivery = [
  { icon: '📦', label: 'Local Delivery'  },
  { icon: '🛵', label: 'Express Delivery'},
  { icon: '🌏', label: 'International'   },
]
</script>

<template>
  <div class="flex flex-col gap-6">

    <!-- Page Header -->
    <div class="flex items-start justify-between gap-4 flex-wrap">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          Dashboard
          <span class="text-lg font-normal text-vet-muted ml-1">
            — Good morning, {{ currentUser.user?.name?.split(' ')[0] }}!
          </span>
        </h1>
        <p class="text-sm text-vet-muted mt-1">Here's what's happening with VET Express today.</p>
      </div>
      <div class="flex gap-2.5">
        <button class="px-4 py-2.5 border border-vet-border bg-white rounded-lg text-sm font-semibold text-gray-700 hover:border-vet-orange hover:text-vet-orange transition-colors">
          📊 Export Report
        </button>
        <router-link to="/orders"
          class="px-4 py-2.5 bg-vet-orange hover:bg-vet-orange-dk text-white text-sm font-bold rounded-lg transition-colors">
          + New Order
        </router-link>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in stats" :key="stat.label"
        class="bg-white border border-vet-border rounded-xl p-5 flex items-center gap-3.5 shadow-card hover:-translate-y-0.5 hover:shadow-lg transition-all"
      >
        <span class="text-3xl flex-shrink-0">{{ stat.icon }}</span>
        <div class="flex-1 min-w-0">
          <div class="text-xl font-bold text-gray-900 truncate">{{ stat.value }}</div>
          <div class="text-xs text-vet-muted mt-0.5">{{ stat.label }}</div>
        </div>
        <span
          class="text-xs font-bold px-2 py-1 rounded-full flex-shrink-0"
          :class="stat.up ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'"
        >
          {{ stat.up ? '↑' : '↓' }} {{ stat.change }}
        </span>
      </div>
    </div>

    <!-- Main 2-col Grid -->
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-5">

      <!-- Services card -->
      <div class="bg-white border border-vet-border rounded-xl p-5 shadow-card">
        <h2 class="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4 pb-3 border-b border-vet-border">
          Services
        </h2>
        <div class="grid grid-cols-3 gap-3">
          <router-link
            v-for="svc in services" :key="svc.label"
            :to="svc.route"
            class="flex flex-col items-center gap-2 p-3 border border-vet-border rounded-xl hover:border-vet-orange hover:-translate-y-0.5 transition-all group"
          >
            <div :class="[svc.bg, 'w-13 h-13 rounded-xl flex items-center justify-center text-2xl']"
                 style="width:52px;height:52px;">
              {{ svc.icon }}
            </div>
            <span class="text-[11px] text-gray-700 text-center leading-snug font-medium group-hover:text-vet-orange transition-colors whitespace-pre-line">
              {{ svc.label }}
            </span>
          </router-link>
        </div>
      </div>

      <!-- Right column -->
      <div class="flex flex-col gap-5">

        <!-- Delivery Services -->
        <div class="bg-white border border-vet-border rounded-xl p-5 shadow-card">
          <h2 class="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4 pb-3 border-b border-vet-border">
            Delivery Services
          </h2>
          <div class="flex gap-3">
            <div
              v-for="d in delivery" :key="d.label"
              class="flex-1 flex items-center gap-2.5 p-3 bg-vet-bg border border-vet-border rounded-xl cursor-pointer hover:border-vet-orange transition-colors"
            >
              <span class="text-xl">{{ d.icon }}</span>
              <span class="text-xs font-semibold text-gray-700 leading-snug">{{ d.label }}</span>
            </div>
          </div>
        </div>

        <!-- Destinations -->
        <div class="bg-white border border-vet-border rounded-xl p-5 shadow-card">
          <h2 class="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4 pb-3 border-b border-vet-border">
            Popular Destinations
          </h2>
          <div class="flex flex-col gap-3">
            <div
              v-for="d in destinations" :key="d.name"
              class="border border-vet-border rounded-xl overflow-hidden"
            >
              <div
                class="h-20 flex items-end p-2.5"
                :style="{ background: `linear-gradient(135deg, ${d.gradFrom}, ${d.gradTo})` }"
              >
                <span class="text-white text-xs font-bold drop-shadow">{{ d.name }}</span>
              </div>
              <div class="flex items-center justify-between px-3 py-2.5">
                <span class="text-vet-orange font-bold text-sm">{{ d.from }} ~ {{ d.to }}</span>
                <button class="text-xs font-semibold text-vet-orange border border-vet-orange px-3 py-1 rounded-lg hover:bg-vet-orange hover:text-white transition-colors">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Promo Banner -->
    <div class="bg-gradient-to-r from-vet-orange to-vet-orange-dk rounded-xl p-6 flex items-center justify-between gap-4 flex-wrap">
      <div>
        <h3 class="text-white font-bold text-lg">🎉 Special Promotion — Ship across Asia</h3>
        <p class="text-white/80 text-sm mt-1">Best delivery rates in Cambodia. Book before May 31.</p>
      </div>
      <router-link
        to="/orders"
        class="px-5 py-2.5 bg-white text-vet-orange font-bold text-sm rounded-lg hover:opacity-90 transition-opacity flex-shrink-0"
      >
        Book Now →
      </router-link>
    </div>

  </div>
</template>