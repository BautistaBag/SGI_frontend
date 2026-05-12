import { useUserStore } from '../store/userStore.js'

export const useAuth = () => {
  const user = useUserStore((state) => state.user)
  const setUser = useUserStore((state) => state.setUser)
  const setRole = useUserStore((state) => state.setRole)

  return {
    user,
    setUser,
    setRole,
    isAuthenticated: !!user,
  }
}
