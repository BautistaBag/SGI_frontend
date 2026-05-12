import { useAuth } from './useAuth.js'
import { canUserAction } from '../lib/utils/permissions.js'

export const usePermissions = () => {
  const { user } = useAuth()

  const can = (action) => {
    return canUserAction(user.rol, action)
  }

  return {
    can,
    canView: can('view'),
    canCreate: can('create'),
    canEdit: can('edit'),
    canDelete: can('delete'),
    canRegisterMovement: can('register_movement'),
  }
}
