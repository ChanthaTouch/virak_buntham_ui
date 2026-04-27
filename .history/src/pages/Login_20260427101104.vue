<script setup lang="ts">
import { ref } from 'vue'
import { ROLES } from '../rbac/roles'
import { useRouter } from 'vue-router'
import useAuth from '../stores/useAuth'

const name = ref('Demo User')
const role = ref(ROLES.CUSTOMER)
const router = useRouter()
const { loginAs } = useAuth()

function submit() {
  loginAs({ id: Date.now(), name: name.value, role: role.value })
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50">
    <div class="w-full max-w-md bg-white p-6 rounded shadow">
      <h2 class="text-xl font-semibold mb-4">Login / Switch Role</h2>
      <label class="block mb-2 text-sm">Name</label>
      <input v-model="name" class="w-full p-2 border rounded mb-3" />

      <label class="block mb-2 text-sm">Role</label>
      <select v-model="role" class="w-full p-2 border rounded mb-4">
        <option :value="ROLES.CUSTOMER">Customer</option>
        <option :value="ROLES.DELIVERY">Delivery</option>
        <option :value="ROLES.DRIVER">Driver</option>
        <option :value="ROLES.STAFF">Staff</option>
        <option :value="ROLES.ADMIN">Admin</option>
        <option :value="ROLES.SUPER_ADMIN">Super Admin</option>
      </select>

      <button @click="submit" class="w-full bg-blue-600 text-white p-2 rounded">Enter</button>
    </div>
  </div>
  
</template>
