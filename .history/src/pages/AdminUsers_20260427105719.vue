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
  <div class="users-page">

    <div class="page-header">
      <div>
        <h1 class="page-title">User Management</h1>
        <p class="page-sub">Manage administrator, staff, and customer accounts.</p>
      </div>
      <button class="btn-primary" @click="showModal = true">+ Add User</button>
    </div>

    <!-- Summary cards -->
    <div class="role-summary">
      <div v-for="role in ['Administrator','Manager','Staff','Customer']" :key="role" class="role-card">
        <div class="role-dot" :style="{ background: roleColors[role].color }"></div>
        <div>
          <div class="role-count">{{ users.filter(u => u.role === role).length }}</div>
          <div class="role-name">{{ role }}{{ users.filter(u=>u.role===role).length!==1 ? 's':'' }}</div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters-bar">
      <div class="search-wrap">
        <svg class="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input v-model="search" class="search-input" placeholder="Search users…" />
      </div>
      <div class="role-tabs">
        <button
          v-for="r in ['all','Administrator','Manager','Staff','Customer']"
          :key="r"
          class="tab-btn"
          :class="{ active: filterRole === r }"
          @click="filterRole = r"
        >{{ r === 'all' ? 'All Roles' : r }}</button>
      </div>
    </div>

    <!-- Table -->
    <div class="table-card">
      <table class="users-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Orders</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filtered.length === 0">
            <td colspan="7" style="text-align:center; padding:40px; color:var(--vet-muted);">No users found.</td>
          </tr>
          <tr v-for="user in filtered" :key="user.id" class="user-row">
            <td>
              <div class="user-cell">
                <div class="user-avatar" :style="{ background: avatarColor(user.id) }">
                  {{ getInitials(user.name) }}
                </div>
                <div>
                  <div class="user-name">{{ user.name }}</div>
                  <div class="user-id">#{{ String(user.id).padStart(4,'0') }}</div>
                </div>
              </div>
            </td>
            <td class="email-cell">{{ user.email }}</td>
            <td>
              <span class="role-badge" :style="{ background: roleColors[user.role].bg, color: roleColors[user.role].color }">
                {{ user.role }}
              </span>
            </td>
            <td>
              <span class="status-dot-wrap">
                <span class="status-dot" :style="{ background: statusColors[user.status].color }"></span>
                <span :style="{ color: statusColors[user.status].color, fontSize: '12px', fontWeight: 600 }">
                  {{ user.status }}
                </span>
              </span>
            </td>
            <td class="date-cell">{{ user.joined }}</td>
            <td class="orders-cell">{{ user.orders }}</td>
            <td>
              <div class="action-btns">
                <button class="act-btn edit">Edit</button>
                <button class="act-btn del" :disabled="user.role === 'Administrator'">Remove</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="record-count">{{ filtered.length }} of {{ users.length }} users</p>

    <!-- Add User Modal -->
    <div v-if="showModal" class="modal-backdrop" @click.self="showModal = false">
      <div class="modal-box">
        <div class="modal-header">
          <h3>Add New User</h3>
          <button class="modal-close" @click="showModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="field">
            <label class="field-label">Full Name</label>
            <input class="vet-field" type="text" placeholder="e.g. Sok Visal" />
          </div>
          <div class="field">
            <label class="field-label">Email</label>
            <input class="vet-field" type="email" placeholder="user@vet.com" />
          </div>
          <div class="field">
            <label class="field-label">Role</label>
            <select class="vet-field">
              <option>Administrator</option>
              <option>Manager</option>
              <option selected>Staff</option>
              <option>Customer</option>
            </select>
          </div>
          <div class="field">
            <label class="field-label">Temporary Password</label>
            <input class="vet-field" type="password" placeholder="••••••••" />
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-cancel" @click="showModal = false">Cancel</button>
          <button class="btn-primary" @click="showModal = false">Create User</button>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.users-page { display: flex; flex-direction: column; gap: 20px; }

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

/* Role summary */
.role-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}

.role-card {
  background: #fff;
  border-radius: var(--vet-radius-md);
  border: 1px solid var(--vet-border);
  padding: 16px 18px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.role-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.role-count { font-size: 22px; font-weight: 700; color: var(--vet-text); }
.role-name  { font-size: 12px; color: var(--vet-muted); }

/* Filters */
.filters-bar { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }

.search-wrap { position: relative; min-width: 200px; max-width: 280px; }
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

.role-tabs { display: flex; gap: 6px; flex-wrap: wrap; }
.tab-btn {
  padding: 7px 14px;
  border-radius: 20px;
  border: 1.5px solid var(--vet-border);
  background: #fff;
  font-size: 12px;
  font-weight: 600;
  color: var(--vet-muted);
  cursor: pointer;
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

.users-table { width: 100%; border-collapse: collapse; font-size: 13px; }

.users-table th {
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

.user-row { transition: background 0.12s; }
.user-row:hover { background: var(--vet-bg); }
.users-table td { padding: 13px 16px; border-bottom: 1px solid var(--vet-border); vertical-align: middle; }
.user-row:last-child td { border-bottom: none; }

.user-cell { display: flex; align-items: center; gap: 10px; }
.user-avatar {
  width: 34px; height: 34px;
  border-radius: 50%;
  color: #fff;
  font-weight: 700;
  font-size: 12px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.user-name { font-weight: 600; color: var(--vet-text); }
.user-id   { font-size: 11px; color: var(--vet-muted); }

.email-cell { color: var(--vet-muted); }
.date-cell  { color: var(--vet-muted); white-space: nowrap; }
.orders-cell { font-weight: 700; text-align: center; }

.role-badge, .status-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}

.status-dot-wrap { display: flex; align-items: center; gap: 6px; }
.status-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }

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
.act-btn.edit:hover  { border-color: var(--vet-orange); color: var(--vet-orange); }
.act-btn.del:hover:not(:disabled)  { border-color: #E24B4A; color: #E24B4A; }
.act-btn:disabled { opacity: 0.35; cursor: not-allowed; }

.record-count { font-size: 12px; color: var(--vet-muted); }

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal-box {
  background: #fff;
  border-radius: var(--vet-radius-lg);
  width: 100%;
  max-width: 440px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 24px 18px;
  border-bottom: 1px solid var(--vet-border);
}

.modal-header h3 { font-size: 17px; font-weight: 700; }

.modal-close {
  background: none;
  border: none;
  font-size: 16px;
  color: var(--vet-muted);
  cursor: pointer;
  padding: 4px;
}

.modal-body { padding: 24px; display: flex; flex-direction: column; gap: 16px; }

.field { display: flex; flex-direction: column; gap: 6px; }
.field-label { font-size: 13px; font-weight: 600; }

.vet-field {
  width: 100%;
  padding: 10px 14px;
  border: 1.5px solid var(--vet-border);
  border-radius: var(--vet-radius-sm);
  font-size: 14px;
  font-family: inherit;
  outline: none;
}
.vet-field:focus { border-color: var(--vet-orange); }

.modal-footer {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  padding: 16px 24px 22px;
  border-top: 1px solid var(--vet-border);
}

.btn-cancel {
  padding: 10px 20px;
  border-radius: var(--vet-radius-sm);
  border: 1.5px solid var(--vet-border);
  background: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}
</style>