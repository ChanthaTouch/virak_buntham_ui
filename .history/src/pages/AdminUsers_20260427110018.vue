<script setup lang="ts">
import { ref, computed } from 'vue'

interface User {
  id: number
  name: string
  email: string
  role: 'Administrator' | 'Manager' | 'Staff' | 'Customer'
  status: 'active' | 'inactive' | 'suspended'
  joined: string
  orders: number
}

const users = ref<User[]>([
  { id: 1, name: 'Virak Buntham',  email: 'admin@vet.com',       role: 'Administrator', status: 'active',    joined: '01 Jan 2023', orders: 0   },
  { id: 2, name: 'Sok Sophea',     email: 'sophea@vet.com',      role: 'Manager',       status: 'active',    joined: '15 Mar 2023', orders: 24  },
  { id: 3, name: 'Chea Bunna',     email: 'bunna@vet.com',       role: 'Staff',         status: 'active',    joined: '02 Jun 2023', orders: 142 },
  { id: 4, name: 'Lim Chandy',     email: 'chandy@vet.com',      role: 'Staff',         status: 'inactive',  joined: '10 Aug 2023', orders: 87  },
  { id: 5, name: 'Pich Sreyleak',  email: 'sreyleak@gmail.com',  role: 'Customer',      status: 'active',    joined: '22 Sep 2023', orders: 12  },
  { id: 6, name: 'Heng Ratha',     email: 'ratha@gmail.com',     role: 'Customer',      status: 'active',    joined: '04 Dec 2023', orders: 5   },
  { id: 7, name: 'Mao Piseth',     email: 'piseth@gmail.com',    role: 'Customer',      status: 'suspended', joined: '18 Jan 2024', orders: 3   },
  { id: 8, name: 'Keo Daro',       email: 'daro@vet.com',        role: 'Manager',       status: 'active',    joined: '05 Feb 2024', orders: 67  },
])

const search = ref('')
const filterRole = ref('all')
const showModal = ref(false)

const filtered = computed(() => {
  let list = users.value
  if (filterRole.value !== 'all') list = list.filter(u => u.role === filterRole.value)
  if (search.value.trim()) {
    const q = search.value.toLowerCase()
    list = list.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
  }
  return list
})

const roleColors: Record<string, { bg: string; color: string }> = {
  Administrator: { bg: '#EEEAF8', color: '#3B2B8E' },
  Manager:       { bg: '#FFF0EA', color: '#C94410' },
  Staff:         { bg: '#EAF3DE', color: '#3B6D11' },
  Customer:      { bg: '#E6F1FB', color: '#185FA5' },
}

const statusColors: Record<string, { bg: string; color: string }> = {
  active:    { bg: '#EAFFF4', color: '#1DA769' },
  inactive:  { bg: '#F1EFE8', color: '#5F5E5A' },
  suspended: { bg: '#FCEBEB', color: '#A32D2D' },
}

function getInitials(name: string) {
  return name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()
}

const avatarColors = ['#E8541A', '#3B2B8E', '#1DA769', '#185FA5', '#854F0B', '#A32D2D']
function avatarColor(id: number) { return avatarColors[id % avatarColors.length] }
</script>

<template>
  <div class="flex flex-col gap-5">

    <!-- Page Header -->
    <div class="flex items-start justify-between flex-wrap gap-3">
      <div>
        <h1 class="text-2xl font-bold">User Management</h1>
        <p class="text-sm text-vet-muted mt-1">Manage administrator, staff, and customer accounts.</p>
      </div>
      <button 
        @click="showModal = true"
        class="px-5 py-2.5 rounded-md bg-vet-orange text-white font-bold text-sm hover:bg-vet-orange-dark transition-colors"
      >
        + Add User
      </button>
    </div>

    <!-- Role Summary Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div 
        v-for="role in ['Administrator','Manager','Staff','Customer']" 
        :key="role" 
        class="bg-white border border-vet-border rounded-xl p-5 flex items-center gap-4"
      >
        <div 
          class="w-3 h-3 rounded-full flex-shrink-0" 
          :style="{ background: roleColors[role].color }"
        ></div>
        <div>
          <div class="text-2xl font-bold text-vet-text">
            {{ users.filter(u => u.role === role).length }}
          </div>
          <div class="text-xs text-vet-muted">
            {{ role }}{{ users.filter(u => u.role === role).length !== 1 ? 's' : '' }}
          </div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="flex items-center gap-4 flex-wrap">
      <!-- Search -->
      <div class="relative flex-1 min-w-[200px] max-w-[280px]">
        <svg class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-vet-muted" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input 
          v-model="search" 
          class="w-full pl-10 pr-4 py-2.5 border border-vet-border rounded-md focus:border-vet-orange outline-none text-sm bg-white"
          placeholder="Search users…" 
        />
      </div>

      <!-- Role Tabs -->
      <div class="flex gap-1.5 flex-wrap">
        <button
          v-for="r in ['all','Administrator','Manager','Staff','Customer']"
          :key="r"
          class="px-4 py-1.5 text-xs font-semibold rounded-full border border-vet-border bg-white hover:border-vet-orange hover:text-vet-orange transition-all capitalize"
          :class="{ 
            'bg-vet-orange border-vet-orange text-white': filterRole === r 
          }"
          @click="filterRole = r"
        >
          {{ r === 'all' ? 'All Roles' : r }}
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white border border-vet-border rounded-xl shadow overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="bg-vet-bg">
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">User</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Email</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Role</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Status</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Joined</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Orders</th>
            <th class="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-widest text-vet-muted">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filtered.length === 0">
            <td colspan="7" class="px-4 py-10 text-center text-vet-muted">No users found.</td>
          </tr>
          <tr 
            v-for="user in filtered" 
            :key="user.id" 
            class="hover:bg-vet-bg transition-colors border-b border-vet-border last:border-b-0"
          >
            <!-- User Cell -->
            <td class="px-4 py-4">
              <div class="flex items-center gap-3">
                <div 
                  class="w-9 h-9 rounded-full text-white font-bold text-xs flex items-center justify-center flex-shrink-0"
                  :style="{ background: avatarColor(user.id) }"
                >
                  {{ getInitials(user.name) }}
                </div>
                <div>
                  <div class="font-semibold text-vet-text">{{ user.name }}</div>
                  <div class="text-xs text-vet-muted">#{{ String(user.id).padStart(4, '0') }}</div>
                </div>
              </div>
            </td>

            <td class="px-4 py-4 text-vet-muted">{{ user.email }}</td>

            <!-- Role -->
            <td class="px-4 py-4">
              <span 
                class="px-3 py-1 text-xs font-bold rounded-full whitespace-nowrap"
                :style="{ background: roleColors[user.role].bg, color: roleColors[user.role].color }"
              >
                {{ user.role }}
              </span>
            </td>

            <!-- Status -->
            <td class="px-4 py-4">
              <div class="flex items-center gap-2">
                <span 
                  class="w-2 h-2 rounded-full flex-shrink-0"
                  :style="{ background: statusColors[user.status].color }"
                ></span>
                <span 
                  class="text-xs font-semibold capitalize"
                  :style="{ color: statusColors[user.status].color }"
                >
                  {{ user.status }}
                </span>
              </div>
            </td>

            <td class="px-4 py-4 text-vet-muted whitespace-nowrap">{{ user.joined }}</td>
            <td class="px-4 py-4 font-bold text-center">{{ user.orders }}</td>

            <!-- Actions -->
            <td class="px-4 py-4">
              <div class="flex gap-2">
                <button class="px-3 py-1.5 text-xs font-semibold border border-vet-border rounded hover:border-vet-orange hover:text-vet-orange transition-colors">
                  Edit
                </button>
                <button 
                  class="px-3 py-1.5 text-xs font-semibold border border-vet-border rounded hover:border-red-500 hover:text-red-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  :disabled="user.role === 'Administrator'"
                >
                  Remove
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="text-xs text-vet-muted">
      {{ filtered.length }} of {{ users.length }} users
    </p>

    <!-- Add User Modal -->
    <div 
      v-if="showModal" 
      class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      @click.self="showModal = false"
    >
      <div class="bg-white rounded-2xl w-full max-w-md shadow-2xl">
        <!-- Modal Header -->
        <div class="flex items-center justify-between px-6 py-5 border-b border-vet-border">
          <h3 class="text-lg font-bold">Add New User</h3>
          <button 
            @click="showModal = false"
            class="text-vet-muted hover:text-vet-text text-xl leading-none"
          >
            ✕
          </button>
        </div>

        <!-- Modal Body -->
        <div class="p-6 space-y-5">
          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-vet-text">Full Name</label>
            <input 
              type="text" 
              class="w-full px-4 py-3 border border-vet-border rounded-md focus:border-vet-orange outline-none text-sm"
              placeholder="e.g. Sok Visal" 
            />
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-vet-text">Email</label>
            <input 
              type="email" 
              class="w-full px-4 py-3 border border-vet-border rounded-md focus:border-vet-orange outline-none text-sm"
              placeholder="user@vet.com" 
            />
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-vet-text">Role</label>
            <select class="w-full px-4 py-3 border border-vet-border rounded-md focus:border-vet-orange outline-none text-sm bg-white">
              <option>Administrator</option>
              <option>Manager</option>
              <option selected>Staff</option>
              <option>Customer</option>
            </select>
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-vet-text">Temporary Password</label>
            <input 
              type="password" 
              class="w-full px-4 py-3 border border-vet-border rounded-md focus:border-vet-orange outline-none text-sm"
              placeholder="••••••••" 
            />
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="flex gap-3 justify-end px-6 py-5 border-t border-vet-border">
          <button 
            @click="showModal = false"
            class="px-6 py-2.5 border border-vet-border rounded-md font-semibold text-sm hover:bg-vet-bg transition-colors"
          >
            Cancel
          </button>
          <button 
            @click="showModal = false"
            class="px-6 py-2.5 bg-vet-orange text-white rounded-md font-semibold text-sm hover:bg-vet-orange-dark transition-colors"
          >
            Create User
          </button>
        </div>
      </div>
    </div>

  </div>
</template>