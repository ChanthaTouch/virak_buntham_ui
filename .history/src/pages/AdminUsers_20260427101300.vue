<script setup lang="ts">
import { ref } from 'vue'
import { ROLES } from '../rbac/roles'
import useAuth from '../stores/useAuth'

const { hasPermission } = useAuth()

const users = ref([
  { id: 1, name: 'Alice', role: ROLES.CUSTOMER },
  { id: 2, name: 'Branch Staff', role: ROLES.STAFF },
])

function addUser() {
  users.value.push({ id: Date.now(), name: 'New User', role: ROLES.CUSTOMER })
}

</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Manage Users</h1>
    <div v-if="!hasPermission('manage_users')" class="text-red-500">You don't have permission to manage users.</div>

    <div v-else>
      <button @click="addUser" class="mb-4 px-3 py-1 bg-indigo-600 text-white rounded">Add User</button>
      <div class="space-y-2">
        <div v-for="u in users" :key="u.id" class="p-3 bg-white rounded shadow flex items-center justify-between">
          <div>{{ u.name }} — <em>{{ u.role }}</em></div>
          <div><button class="px-2 py-1 bg-slate-200 rounded">Edit</button></div>
        </div>
      </div>
    </div>
  </div>
</template>
