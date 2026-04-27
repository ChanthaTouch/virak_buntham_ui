<script setup lang="ts">
import useAuth from '../stores/useAuth'
import { ROLES } from '../rbac/roles'

const { currentUser, setRole, hasPermission } = useAuth()

function switchTo(role: string) {
  setRole(role)
}
</script>

<template>
  <div class="p-6">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold">Dashboard</h1>
      <div class="text-sm">User: <strong>{{ currentUser.name }}</strong> — Role: <em>{{ currentUser.role }}</em></div>
    </div>

    <div class="grid gap-4 grid-cols-1 md:grid-cols-3">
      <div class="p-4 bg-white rounded shadow">
        <h3 class="font-semibold">Orders</h3>
        <p class="text-sm">Create and track orders.</p>
        <div class="mt-3">
          <button v-if="hasPermission('create_order')" class="mr-2 px-3 py-1 bg-green-500 text-white rounded">Create Order</button>
          <button class="px-3 py-1 bg-slate-200 rounded">View Orders</button>
        </div>
      </div>

      <div class="p-4 bg-white rounded shadow">
        <h3 class="font-semibold">Admin</h3>
        <p class="text-sm">Manage system users and roles.</p>
        <div class="mt-3">
          <button v-if="hasPermission('manage_users')" class="px-3 py-1 bg-indigo-600 text-white rounded">Manage Users</button>
        </div>
      </div>

      <div class="p-4 bg-white rounded shadow">
        <h3 class="font-semibold">Quick Role Switch</h3>
        <div class="mt-3 flex gap-2 flex-wrap">
          <button @click="switchTo(ROLES.CUSTOMER)" class="px-2 py-1 bg-slate-100 rounded">Customer</button>
          <button @click="switchTo(ROLES.DELIVERY)" class="px-2 py-1 bg-slate-100 rounded">Delivery</button>
          <button @click="switchTo(ROLES.DRIVER)" class="px-2 py-1 bg-slate-100 rounded">Driver</button>
          <button @click="switchTo(ROLES.STAFF)" class="px-2 py-1 bg-slate-100 rounded">Staff</button>
          <button @click="switchTo(ROLES.ADMIN)" class="px-2 py-1 bg-slate-100 rounded">Admin</button>
          <button @click="switchTo(ROLES.SUPER_ADMIN)" class="px-2 py-1 bg-slate-100 rounded">Super Admin</button>
        </div>
      </div>
    </div>
  </div>
</template>
