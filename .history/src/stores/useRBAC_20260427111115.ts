import { ref } from 'vue'
import { ROLE_PERMISSIONS, ROLES } from '../rbac/roles'
import { ALL_PERMISSIONS } from '../rbac/permissions'

const STORAGE_KEY = 'rbac_matrix_v1'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {}
  // clone default
  return JSON.parse(JSON.stringify(ROLE_PERMISSIONS))
}

const matrix = ref<Record<string, string[]>>(load())

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(matrix.value))
  } catch (e) {}
}

export function useRBAC() {
  function has(role: string, permission: string) {
    const perms = matrix.value[role] || []
    return perms.includes(permission)
  }

  function toggle(role: string, permission: string) {
    const perms = matrix.value[role] || []
    const idx = perms.indexOf(permission)
    if (idx === -1) perms.push(permission)
    else perms.splice(idx, 1)
    matrix.value = { ...matrix.value, [role]: perms }
    persist()
  }

  function getRoles() {
    return Object.keys(matrix.value)
  }

  function getPermissionsForRole(role: string) {
    return matrix.value[role] || []
  }

  function reset() {
    matrix.value = JSON.parse(JSON.stringify(ROLE_PERMISSIONS))
    persist()
  }

  return { matrix, has, toggle, getRoles, getPermissionsForRole, ALL_PERMISSIONS, reset }
}

export default useRBAC
