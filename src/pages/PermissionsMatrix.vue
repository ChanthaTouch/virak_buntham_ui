<script setup lang="ts">
import { computed } from 'vue'
import useRBAC from '../stores/useRBAC'
import { useAuth } from '../stores/useAuth'
import { PERMISSIONS } from '../rbac/permissions'

const { matrix, has, toggle, getRoles } = useRBAC()
const { currentUser } = useAuth()

const roles = computed(() => getRoles())

const rows = [
  { key: 'create_order', label: 'Create Order', perms: [PERMISSIONS.CREATE_ORDER, PERMISSIONS.CREATE_ORDER_FOR_CUSTOMER] },
  { key: 'track_order', label: 'Track Order', perms: [PERMISSIONS.TRACK_ORDER] },
  { key: 'update_status', label: 'Update Status', perms: [
    PERMISSIONS.UPDATE_STATUS_PICKED_UP,
    PERMISSIONS.UPDATE_STATUS_IN_TRANSIT,
    PERMISSIONS.UPDATE_STATUS_DELIVERING,
    PERMISSIONS.UPDATE_STATUS_DELIVERED,
    PERMISSIONS.UPDATE_STATUS_RECEIVED,
    PERMISSIONS.UPDATE_STATUS_READY_TO_SHIP,
  ]},
  { key: 'assign_delivery', label: 'Assign Delivery', perms: [PERMISSIONS.ASSIGN_TO_ROUTE] },
  { key: 'manage_users', label: 'Manage Users', perms: [PERMISSIONS.MANAGE_USERS] },
  { key: 'view_reports', label: 'View Reports', perms: [PERMISSIONS.VIEW_REPORTS] },
  { key: 'system_settings', label: 'System Settings', perms: [PERMISSIONS.SYSTEM_CONFIG] },
]

function roleHasAny(role: string, perms: string[]) {
  return perms.some(p => has(role, p))
}

function isAdminLike() {
  const r = currentUser.user?.role || ''
  return /admin/i.test(r) || /super/i.test(r)
}

function toggleGroup(role: string, perms: string[]) {
  if (!isAdminLike()) return
  const any = roleHasAny(role, perms)
  if (any) {
    // remove all present perms
    perms.forEach(p => { if (has(role, p)) toggle(role, p) })
  } else {
    // add all missing perms
    perms.forEach(p => { if (!has(role, p)) toggle(role, p) })
  }
}
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Permission Matrix</h1>
    <div class="overflow-auto">
      <table class="min-w-full bg-white">
        <thead>
          <tr class="text-left border-b">
            <th class="p-3">Feature / Action</th>
            <th v-for="r in roles" :key="r" class="p-3">{{ r }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.key" class="border-b">
            <td class="p-3 font-medium">{{ row.label }}</td>
            <td v-for="r in roles" :key="r" class="p-3">
              <div class="flex items-center">
                <button @click="toggleGroup(r, row.perms)" :class="['w-8 h-8 rounded flex items-center justify-center', roleHasAny(r, row.perms) ? 'bg-green-100 text-green-700' : 'bg-red-50 text-red-400']" :title="roleHasAny(r, row.perms) ? 'Enabled' : 'Disabled'">
                  <span v-if="roleHasAny(r, row.perms)">✓</span>
                  <span v-else>✕</span>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="mt-4 text-sm text-slate-500">Note: Click a cell to toggle permission (Admin/Super Admin only).</div>
  </div>
</template>
