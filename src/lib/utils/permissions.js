import { ROLES } from '../constants/roles.js'

const PERMISSIONS = {
  [ROLES.ADMIN]: ['view', 'create', 'edit', 'delete', 'register_movement'],
  [ROLES.OPERADOR]: ['view', 'register_movement'],
  [ROLES.LECTURA]: ['view'],
}

export const canUserAction = (userRole, action) => {
  if (!userRole || !PERMISSIONS[userRole]) {
    return false
  }
  return PERMISSIONS[userRole].includes(action)
}
