import { create } from 'zustand'
import { ROLES } from '../lib/constants/roles.js'

export const useUserStore = create((set) => ({
  user: {
    id: 1,
    nombre: 'Operador Demo',
    rol: ROLES.OPERADOR,
  },
  setUser: (user) => set({ user }),
  setRole: (rol) => set((state) => ({
    user: { ...state.user, rol },
  })),
}))
