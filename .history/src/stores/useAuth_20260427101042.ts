import { ref, computed } from 'vue'
import { ROLES, ROLE_PERMISSIONS } from '../rbac/roles'

type User = {
  id: number
  name: string
  phone?: string
  role: string
}

const currentUser = ref<User>({ id: 1, name: 'Guest', role: ROLES.CUSTOMER })

export function useAuth() {
  function setRole(role: string) {
    currentUser.value.role = role
  }

  function loginAs(user: User) {
    currentUser.value = user
  }

  function hasPermission(permission: string) {
    const perms = ROLE_PERMISSIONS[currentUser.value.role] || []
    return perms.includes(permission) || currentUser.value.role === ROLES.SUPER_ADMIN
  }

  const isAdmin = computed(() => currentUser.value.role === ROLES.ADMIN || currentUser.value.role === ROLES.SUPER_ADMIN)

  return {
    currentUser,
    setRole,
    loginAs,
    hasPermission,
    isAdmin,
  }
}

export default useAuth
