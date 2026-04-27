<script setup lang="ts">
import { ref } from 'vue'
import useAuth from '../stores/useAuth'
import { PERMISSIONS } from '../rbac/permissions'

const { currentUser, hasPermission } = useAuth()

const orders = ref([
  { id: 1, status: 'Created', customer: 'Alice' },
  { id: 2, status: 'In Transit', customer: 'Bob' },
])

function createOrder() {
  orders.value.push({ id: Date.now(), status: 'Created', customer: currentUser.value.name })
}

function updateStatus(o: any, status: string) {
  o.status = status
}
</script>

<template>
  <div class="p-6">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold">Orders</h1>
      <div class="text-sm">Role: <em>{{ currentUser.role }}</em></div>
    </div>

    <div class="mb-4">
      <button v-if="hasPermission(PERMISSIONS.CREATE_ORDER) || hasPermission(PERMISSIONS.CREATE_ORDER_FOR_CUSTOMER)" @click="createOrder" class="px-3 py-1 bg-green-600 text-white rounded">Create Order</button>
    </div>

    <div class="space-y-3">
      <div v-for="o in orders" :key="o.id" class="p-4 bg-white rounded shadow flex items-center justify-between">
        <div>
          <div class="font-medium">Order #{{ o.id }}</div>
          <div class="text-sm text-slate-500">Customer: {{ o.customer }} — Status: {{ o.status }}</div>
        </div>
        <div class="flex gap-2">
          <button v-if="hasPermission(PERMISSIONS.UPDATE_STATUS_PICKED_UP)" @click="updateStatus(o, 'Picked Up')" class="px-2 py-1 bg-amber-300 rounded">Picked Up</button>
          <button v-if="hasPermission(PERMISSIONS.UPDATE_STATUS_IN_TRANSIT)" @click="updateStatus(o, 'In Transit')" class="px-2 py-1 bg-blue-300 rounded">In Transit</button>
          <button v-if="hasPermission(PERMISSIONS.UPDATE_STATUS_DELIVERED)" @click="updateStatus(o, 'Delivered')" class="px-2 py-1 bg-green-300 rounded">Delivered</button>
        </div>
      </div>
    </div>
  </div>
</template>
