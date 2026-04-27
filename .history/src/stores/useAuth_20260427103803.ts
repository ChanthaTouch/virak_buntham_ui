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

    if ((identifier === 'admin' || identifier === 'admin@vet.com') && password === 'password') {
      const user: User = { name: 'Virak Buntham', role: 'Administrator', email: 'admin@vet.com' }
      state.user = user
      state.token = 'demo_token_' + Date.now()
      localStorage.setItem('vet_token', state.token)
      localStorage.setItem('vet_user', JSON.stringify(user))
      state.loading = false
      return true
    }

    state.error = 'Invalid credentials. Try admin / password'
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