import { reactive, readonly } from 'vue'

interface User {
  name: string
  role: string
  email: string
}

const state = reactive<{
  user: User | null
  token: string | null
  loading: boolean
  error: string | null
}>({
  user: null,
  token: localStorage.getItem('vet_token'),
  loading: false,
  error: null,
})

if (state.token) {
  state.user = JSON.parse(localStorage.getItem('vet_user') || 'null')
}

export function useAuth() {
  async function login(identifier: string, password: string): Promise<boolean> {
    state.loading = true
    state.error = null
    await new Promise(r => setTimeout(r, 900))
    // demo users map (identifier -> { password, name, role })
    const demo: Record<string, { password: string; name: string; role: string; email?: string }> = {
      'admin': { password: 'admin', name: 'Virak Buntham', role: 'Admin', email: 'admin@vet.com' },
      'admin@vet.com': { password: 'admin', name: 'Virak Buntham', role: 'Admin', email: 'admin@vet.com' },

      'superadmin@example.com': { password: 'super123', name: 'Super Admin', role: 'Super Admin', email: 'superadmin@example.com' },

      'customer': { password: 'password123', name: 'Demo Customer', role: 'Customer', email: 'customer@example.com' },
      'customer@example.com': { password: 'password123', name: 'Demo Customer', role: 'Customer', email: 'customer@example.com' },

      'staff': { password: 'staff123', name: 'Branch Staff', role: 'Staff', email: 'staff@example.com' },
      'staff@example.com': { password: 'staff123', name: 'Branch Staff', role: 'Staff', email: 'staff@example.com' },

      'delivery': { password: 'delivery123', name: 'Delivery Rider', role: 'Delivery', email: 'delivery@example.com' },
      'delivery@example.com': { password: 'delivery123', name: 'Delivery Rider', role: 'Delivery', email: 'delivery@example.com' },

      'driver': { password: 'driver123', name: 'Route Driver', role: 'Driver', email: 'driver@example.com' },
      'driver@example.com': { password: 'driver123', name: 'Route Driver', role: 'Driver', email: 'driver@example.com' },
    }

    const record = demo[identifier]
    if (record && record.password === password) {
      const user: User = { name: record.name, role: record.role, email: record.email || identifier }
      state.user = user
      state.token = 'demo_token_' + Date.now()
      localStorage.setItem('vet_token', state.token)
      localStorage.setItem('vet_user', JSON.stringify(user))
      state.loading = false
      return true
    }

    state.error = 'Invalid credentials. Try demo credentials shown on the login page.'
    state.loading = false
    return false
  }

  function logout() {
    state.user = null
    state.token = null
    localStorage.removeItem('vet_token')
    localStorage.removeItem('vet_user')
  }

  return { currentUser: readonly(state), login, logout }
}

export default useAuth