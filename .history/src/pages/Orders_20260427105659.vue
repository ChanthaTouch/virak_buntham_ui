<script setup lang="ts">
import { ref, computed } from 'vue'

interface Order {
  id: string
  customer: string
  route: string
  type: string
  date: string
  amount: string
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed'
}

const orders = ref<Order[]>([
  { id: 'VET-00124', customer: 'Sok Visal',     route: 'Phnom Penh → Siem Reap', type: 'Bus',       date: '27 Apr 2026', amount: '$14.00', status: 'confirmed'  },
  { id: 'VET-00123', customer: 'Chan Dara',      route: 'Phnom Penh → Koh Kong',  type: 'Speedboat', date: '27 Apr 2026', amount: '$28.00', status: 'pending'    },
  { id: 'VET-00122', customer: 'Heng Sothy',     route: 'Battambang → Poipet',    type: 'Bus',       date: '26 Apr 2026', amount: '$9.00',  status: 'completed'  },
  { id: 'VET-00121', customer: 'Lim Bopha',      route: 'Phnom Penh → Kampot',    type: 'Bus',       date: '26 Apr 2026', amount: '$11.00', status: 'confirmed'  },
  { id: 'VET-00120', customer: 'Pich Rachana',   route: 'Koh Kong → Sihanoukville',type: 'Speedboat', date: '25 Apr 2026', amount: '$32.00', status: 'cancelled'  },
  { id: 'VET-00119', customer: 'Mao Chanthy',    route: 'Siem Reap → Phnom Penh', type: 'Bus',       date: '25 Apr 2026', amount: '$14.00', status: 'completed'  },
  { id: 'VET-00118', customer: 'Nget Sokhom',    route: 'Phnom Penh → Kampong Cham', type: 'Bus',    date: '24 Apr 2026', amount: '$8.00',  status: 'confirmed'  },
  { id: 'VET-00117', customer: 'Keo Sreymom',    route: 'Battambang → Siem Reap', type: 'Bus',       date: '24 Apr 2026', amount: '$7.00',  status: 'pending'    },
])

const search = ref('')
const filterStatus = ref<string>('all')
const currentPage = ref(1)
const perPage = 6

const filtered = computed(() => {
  let list = orders.value
  if (filterStatus.value !== 'all') {
    list = list.filter(o => o.status === filterStatus.value)
  }
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(o =>
      o.id.toLowerCase().includes(q) ||
      o.customer.toLowerCase().includes(q) ||
      o.route.toLowerCase().includes(q)
    )
  }
  return list
})

const paginated = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filtered.value.slice(start, start + perPage)
})

const totalPages = computed(() => Math.ceil(filtered.value.length / perPage))

const statusColors: Record<string, { bg: string; color: string }> = {
  confirmed:  { bg: '#EAF3DE', color: '#3B6D11' },
  pending:    { bg: '#FAEEDA', color: '#854F0B' },
  cancelled:  { bg: '#FCEBEB', color: '#A32D2D' },
  completed:  { bg: '#E6F1FB', color: '#185FA5' },
}
</script>

<template>
  <div class="flex flex-col gap-5">

    <!-- Page Header -->
    <div class="flex items-start justify-between flex-wrap gap-3">
      <div>
        <h1 class="text-2xl font-bold">Orders</h1>
        <p class="text-sm text-vet-muted mt-1">Manage all travel and delivery bookings.</p>
      </div>
      <button class="px-5 py-2.5 rounded-md bg-vet-orange text-white font-bold text-sm hover:bg-vet-orange-dark transition-colors">
        + New Booking
      </button>
    </div>

    <!-- Filters -->
    <div class="flex items-center gap-4 flex-wrap">
      <!-- Search -->
      <div class="relative flex-1 min-w-[200px] max-w-[320px]">
        <svg class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-vet-muted" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input 
          v-model="search" 
          class="w-full pl-10 pr-4 py-2.5 border border-vet-border rounded-md focus:border-vet-orange outline-none text-sm bg-white"
          placeholder="Search orders, customers…" 
        />
      </div>

      <!-- Status Tabs -->
      <div class="flex gap-1.5 flex-wrap">
        <button
          v-for="s in ['all','confirmed','pending','completed','cancelled']"
          :key="s"
          class="px-4 py-1.5 text-xs font-semibold rounded-full border border-vet-border bg-white hover:border-vet-orange hover:text-vet-orange transition-all capitalize"
          :class="{ 
            'bg-vet-orange border-vet-orange text-white': filterStatus === s 
          }"
          @click="filterStatus = s; currentPage = 1"
        >
          {{ s }}
        </button>
      </div>
    </div>

    <!-- Table Card -->
    <div class="bg-white border border-vet-border rounded-xl shadow overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="bg-vet-bg">
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Order ID</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Customer</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Route</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Type</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Date</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Amount</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Status</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="paginated.length === 0">
            <td colspan="8" class="px-4 py-10 text-center text-vet-muted">No orders found.</td>
          </tr>
          <tr 
            v-for="order in paginated" 
            :key="order.id" 
            class="hover:bg-vet-bg transition-colors border-b border-vet-border last:border-b-0"
          >
            <td class="px-4 py-4 font-bold text-vet-orange font-mono">{{ order.id }}</td>
            
            <td class="px-4 py-4">
              <div class="flex items-center gap-3">
                <div class="w-7 h-7 rounded-full bg-vet-orange-soft text-vet-orange font-bold text-sm flex items-center justify-center flex-shrink-0">
                  {{ order.customer.charAt(0) }}
                </div>
                {{ order.customer }}
              </div>
            </td>

            <td class="px-4 py-4 text-vet-muted max-w-[200px]">{{ order.route }}</td>
            
            <td class="px-4 py-4">
              <span class="px-3 py-1 text-xs font-semibold bg-vet-navy-soft text-vet-navy rounded-full">
                {{ order.type }}
              </span>
            </td>

            <td class="px-4 py-4 text-vet-muted whitespace-nowrap">{{ order.date }}</td>
            <td class="px-4 py-4 font-bold">{{ order.amount }}</td>

            <td class="px-4 py-4">
              <span 
                class="px-3 py-1 text-xs font-bold rounded-full whitespace-nowrap"
                :style="{ 
                  backgroundColor: statusColors[order.status].bg, 
                  color: statusColors[order.status].color 
                }"
              >
                {{ order.status }}
              </span>
            </td>

            <td class="px-4 py-4">
              <div class="flex gap-2">
                <button class="px-3 py-1.5 text-xs font-semibold border border-vet-border rounded hover:border-vet-navy hover:text-vet-navy transition-colors">
                  View
                </button>
                <button class="px-3 py-1.5 text-xs font-semibold border border-vet-border rounded hover:border-vet-orange hover:text-vet-orange transition-colors">
                  Edit
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="flex items-center gap-2 flex-wrap">
      <button 
        class="px-4 py-2 text-sm font-semibold border border-vet-border rounded-md hover:border-vet-orange hover:text-vet-orange disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        :disabled="currentPage === 1"
        @click="currentPage--"
      >
        ← Prev
      </button>

      <button
        v-for="p in totalPages"
        :key="p"
        class="px-4 py-2 text-sm font-semibold border border-vet-border rounded-md hover:border-vet-orange hover:text-vet-orange transition-colors"
        :class="{ 'bg-vet-orange border-vet-orange text-white': currentPage === p }"
        @click="currentPage = p"
      >
        {{ p }}
      </button>

      <button 
        class="px-4 py-2 text-sm font-semibold border border-vet-border rounded-md hover:border-vet-orange hover:text-vet-orange disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        :disabled="currentPage === totalPages"
        @click="currentPage++"
      >
        Next →
      </button>
    </div>

    <p class="text-xs text-vet-muted">
      Showing {{ paginated.length }} of {{ filtered.length }} orders
    </p>

  </div>
</template>