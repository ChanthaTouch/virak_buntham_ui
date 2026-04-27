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
  <div class="orders-page">

    <div class="page-header">
      <div>
        <h1 class="page-title">Orders</h1>
        <p class="page-sub">Manage all travel and delivery bookings.</p>
      </div>
      <button class="btn-primary">+ New Booking</button>
    </div>

    <!-- Filters -->
    <div class="filters-bar">
      <div class="search-wrap">
        <svg class="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input v-model="search" class="search-input" placeholder="Search orders, customers…" />
      </div>
      <div class="status-tabs">
        <button
          v-for="s in ['all','confirmed','pending','completed','cancelled']"
          :key="s"
          class="tab-btn"
          :class="{ active: filterStatus === s }"
          @click="filterStatus = s; currentPage = 1"
        >
          {{ s.charAt(0).toUpperCase() + s.slice(1) }}
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="table-card">
      <table class="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Route</th>
            <th>Type</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="paginated.length === 0">
            <td colspan="8" class="empty-row">No orders found.</td>
          </tr>
          <tr v-for="order in paginated" :key="order.id" class="order-row">
            <td class="id-cell">{{ order.id }}</td>
            <td>
              <div class="customer-cell">
                <div class="cust-avatar">{{ order.customer.charAt(0) }}</div>
                {{ order.customer }}
              </div>
            </td>
            <td class="route-cell">{{ order.route }}</td>
            <td>
              <span class="type-badge">{{ order.type }}</span>
            </td>
            <td class="date-cell">{{ order.date }}</td>
            <td class="amount-cell">{{ order.amount }}</td>
            <td>
              <span
                class="status-badge"
                :style="{ background: statusColors[order.status].bg, color: statusColors[order.status].color }"
              >
                {{ order.status }}
              </span>
            </td>
            <td>
              <div class="action-btns">
                <button class="act-btn view">View</button>
                <button class="act-btn edit">Edit</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="pagination" v-if="totalPages > 1">
      <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">← Prev</button>
      <button
        v-for="p in totalPages"
        :key="p"
        class="page-btn"
        :class="{ active: currentPage === p }"
        @click="currentPage = p"
      >{{ p }}</button>
      <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">Next →</button>
    </div>

    <p class="record-count">Showing {{ paginated.length }} of {{ filtered.length }} orders</p>

  </div>
</template>

<style scoped>
.orders-page { display: flex; flex-direction: column; gap: 20px; }

.page-header { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
.page-title { font-size: 24px; font-weight: 700; }
.page-sub { font-size: 14px; color: var(--vet-muted); margin-top: 4px; }

.btn-primary {
  padding: 10px 20px;
  border-radius: var(--vet-radius-sm);
  background: var(--vet-orange);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: background 0.15s;
}
.btn-primary:hover { background: var(--vet-orange-dark); }

/* Filters */
.filters-bar { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }

.search-wrap { position: relative; flex: 1; min-width: 200px; max-width: 320px; }
.search-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); color: var(--vet-muted); }
.search-input {
  width: 100%;
  padding: 9px 12px 9px 34px;
  border: 1.5px solid var(--vet-border);
  border-radius: var(--vet-radius-sm);
  font-size: 13px;
  background: #fff;
  outline: none;
  font-family: inherit;
}
.search-input:focus { border-color: var(--vet-orange); }

.status-tabs { display: flex; gap: 6px; flex-wrap: wrap; }
.tab-btn {
  padding: 7px 14px;
  border-radius: 20px;
  border: 1.5px solid var(--vet-border);
  background: #fff;
  font-size: 12px;
  font-weight: 600;
  color: var(--vet-muted);
  cursor: pointer;
  text-transform: capitalize;
  transition: all 0.15s;
}
.tab-btn:hover { border-color: var(--vet-orange); color: var(--vet-orange); }
.tab-btn.active { background: var(--vet-orange); border-color: var(--vet-orange); color: #fff; }

/* Table */
.table-card {
  background: #fff;
  border-radius: var(--vet-radius-md);
  border: 1px solid var(--vet-border);
  box-shadow: var(--vet-shadow);
  overflow-x: auto;
}

.orders-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.orders-table th {
  padding: 13px 16px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--vet-muted);
  border-bottom: 1px solid var(--vet-border);
  background: var(--vet-bg);
  white-space: nowrap;
}

.order-row { transition: background 0.12s; }
.order-row:hover { background: var(--vet-bg); }

.orders-table td {
  padding: 13px 16px;
  border-bottom: 1px solid var(--vet-border);
  color: var(--vet-text);
  vertical-align: middle;
}

.order-row:last-child td { border-bottom: none; }

.id-cell { font-weight: 700; color: var(--vet-orange); font-family: monospace; }

.customer-cell { display: flex; align-items: center; gap: 8px; }
.cust-avatar {
  width: 28px; height: 28px;
  border-radius: 50%;
  background: var(--vet-orange-soft);
  color: var(--vet-orange);
  font-weight: 700;
  font-size: 13px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

.route-cell { color: var(--vet-muted); max-width: 200px; }

.type-badge {
  padding: 3px 10px;
  border-radius: 20px;
  background: var(--vet-navy-soft);
  color: var(--vet-navy);
  font-size: 11px;
  font-weight: 600;
}

.date-cell { color: var(--vet-muted); white-space: nowrap; }
.amount-cell { font-weight: 700; }

.status-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: capitalize;
  white-space: nowrap;
}

.action-btns { display: flex; gap: 6px; }
.act-btn {
  padding: 5px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  border: 1.5px solid var(--vet-border);
  background: transparent;
  cursor: pointer;
  transition: all 0.12s;
}
.act-btn.view:hover { border-color: var(--vet-navy); color: var(--vet-navy); }
.act-btn.edit:hover { border-color: var(--vet-orange); color: var(--vet-orange); }

.empty-row { text-align: center; color: var(--vet-muted); padding: 40px; }

/* Pagination */
.pagination { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.page-btn {
  padding: 7px 13px;
  border-radius: var(--vet-radius-sm);
  border: 1.5px solid var(--vet-border);
  background: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.12s;
}
.page-btn:hover:not(:disabled) { border-color: var(--vet-orange); color: var(--vet-orange); }
.page-btn.active { background: var(--vet-orange); border-color: var(--vet-orange); color: #fff; }
.page-btn:disabled { opacity: 0.4; cursor: not-allowed; }

.record-count { font-size: 12px; color: var(--vet-muted); }
</style>