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
  <div class="min-h-screen pb-28 bg-slate-50">

    <!-- Desktop layout (md+) -->
    <div class="hidden md:block max-w-6xl mx-auto px-6 py-6">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-2xl font-bold">Dashboard</h1>
          <div class="text-sm text-vet-muted">Welcome back — {{ currentUser.user?.name }}</div>
        </div>
        <div class="flex items-center gap-3">
          <router-link to="/orders" class="px-4 py-2 bg-vet-orange text-white rounded">+ New Order</router-link>
          <router-link to="/admin/permissions" class="px-4 py-2 border rounded">Permissions</router-link>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div class="col-span-2">
          <div class="grid grid-cols-3 gap-4 mb-4">
            <div v-for="svc in services" :key="svc.label" class="bg-white rounded-xl p-4 flex items-center gap-3 border border-vet-border">
              <div class="w-12 h-12 rounded-lg flex items-center justify-center text-2xl">{{ svc.icon }}</div>
              <div>
                <div class="font-medium">{{ svc.label.split('\n')[0] }}</div>
                <div class="text-xs text-vet-muted">{{ svc.label.split('\n')[1] || '' }}</div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-4 border border-vet-border">
            <h3 class="font-semibold mb-3">Popular Destinations</h3>
            <div class="grid grid-cols-3 gap-3">
              <div v-for="d in destinations" :key="d.name" class="rounded-lg overflow-hidden border border-vet-border">
                <div class="h-20" :style="{ background: `linear-gradient(135deg, ${d.gradFrom}, ${d.gradTo})` }"></div>
                <div class="p-3">
                  <div class="font-semibold text-sm">{{ d.name }}</div>
                  <div class="text-sm text-vet-orange font-bold mt-2">{{ d.from }} ~ {{ d.to }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div class="bg-white rounded-xl p-4 border border-vet-border mb-4">
            <h3 class="font-semibold mb-2">Quick Actions</h3>
            <div class="space-y-2">
              <div v-for="d in delivery" :key="d.label" class="p-2 border rounded">{{ d.icon }} {{ d.label }}</div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-4 border border-vet-border">
            <h3 class="font-semibold mb-2">Account</h3>
            <div class="text-sm">Name: {{ currentUser.user?.name }}</div>
            <div class="text-sm text-vet-muted">Role: {{ currentUser.user?.role }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile layout (sm) -->
    <div class="md:hidden">
      <!-- Mobile header (orange) -->
      <header class="bg-vet-orange text-white py-3 shadow-md sticky top-0 z-40">
        <div class="max-w-md mx-auto px-4 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <img src="/src/assets/hero.png" alt="logo" class="w-9 h-9 rounded-sm bg-white/10" />
            <span class="font-semibold text-lg">VET Express</span>
          </div>
          <div class="flex items-center gap-3">
            <button class="text-sm">🇰🇭</button>
            <button class="text-sm">💬</button>
            <button class="text-sm">🔔</button>
          </div>
        </div>
      </header>

      <!-- Profile card -->
      <div class="max-w-md mx-auto px-4 mt-4">
        <div class="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm border border-vet-border">
          <div class="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center text-2xl">👤</div>
          <div>
            <div class="font-semibold text-lg">{{ currentUser.user?.name || 'សួស្ដី, អញ្ជើញចូល' }}</div>
            <div class="text-sm text-vet-muted">{{ currentUser.user?.role || 'មកទស្សនា' }}</div>
          </div>
        </div>
      </div>

      <!-- Services grid (6 tiles) -->
      <div class="max-w-md mx-auto px-4 mt-4">
        <div class="grid grid-cols-3 gap-3">
          <router-link v-for="svc in services.slice(0,6)" :key="svc.label" :to="svc.route" class="bg-white rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm border border-vet-border">
            <div class="w-14 h-14 bg-white/5 rounded-lg flex items-center justify-center text-2xl mb-2">{{ svc.icon }}</div>
            <div class="text-xs leading-tight whitespace-pre-line font-medium">{{ svc.label }}</div>
          </router-link>
        </div>
      </div>

      <!-- Quick actions row -->
      <div class="max-w-md mx-auto px-4 mt-4">
        <div class="grid grid-cols-3 gap-3">
          <div v-for="d in delivery" :key="d.label" class="bg-white rounded-lg p-3 text-center shadow-sm border border-vet-border text-xs">{{ d.icon }}<div class="mt-2">{{ d.label }}</div></div>
        </div>
      </div>

      <!-- Carousel / Promo placeholder -->
      <div class="max-w-md mx-auto px-4 mt-4">
        <div class="bg-white rounded-xl p-4 shadow-sm border border-vet-border">
          <div class="h-36 bg-slate-100 rounded-md flex items-center justify-center text-slate-500">[ Promo carousel placeholder ]</div>
        </div>
      </div>

      <!-- Destinations horizontal scroll -->
      <div class="max-w-md mx-auto px-4 mt-4">
        <h3 class="text-sm font-semibold mb-3">កន្លែងពេញនិយម</h3>
        <div class="flex gap-3 overflow-x-auto pb-3">
          <div v-for="d in destinations" :key="d.name" class="min-w-[220px] bg-white rounded-xl shadow-sm border border-vet-border overflow-hidden">
            <div class="h-28" :style="{ background: `linear-gradient(135deg, ${d.gradFrom}, ${d.gradTo})` }"></div>
            <div class="p-3">
              <div class="font-semibold text-sm">{{ d.name }}</div>
              <div class="text-sm text-vet-orange font-bold mt-2">{{ d.from }} ~ {{ d.to }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Spacer for bottom nav -->
      <div class="h-28"></div>

      <!-- Bottom navigation (fixed) -->
      <nav class="fixed bottom-4 left-0 right-0 z-50 flex items-center justify-center pointer-events-none md:hidden">
        <div class="max-w-md w-full px-4 pointer-events-auto">
          <div class="bg-white rounded-3xl shadow-xl border border-vet-border flex items-center justify-between px-4 py-2">
            <button class="flex-1 text-center text-sm text-vet-orange">🏠<div class="text-xs">ទំព័រ</div></button>
            <button class="flex-1 text-center text-sm"><div>🔲</div><div class="text-xs">ប្រតិ</div></button>
            <button class="-mt-6 bg-vet-orange text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg">📷</button>
            <button class="flex-1 text-center text-sm"><div>🏆</div><div class="text-xs">សេវាកម្ម</div></button>
            <button class="flex-1 text-center text-sm"><div>📍</div><div class="text-xs">ទីតាំង</div></button>
          </div>
        </div>
      </nav>

    </div>

  </div>
</template>