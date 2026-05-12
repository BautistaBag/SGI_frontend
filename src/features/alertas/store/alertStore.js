import { create } from 'zustand'
import { alertService } from '../services/alertService'

export const useAlertStore = create((set) => ({
  alerts: [],
  loading: false,
  error: null,
  dismissedAlerts: [],

  fetchAlerts: async () => {
    set({ loading: true, error: null })
    try {
      const data = await alertService.getProductosStockBajo()
      set({ alerts: data, loading: false })
    } catch (err) {
      set({ error: err.message, loading: false })
    }
  },

  dismissAlert: (productId) => set((state) => ({
    dismissedAlerts: [...state.dismissedAlerts, productId],
  })),

  resetDismissed: () => set({ dismissedAlerts: [] }),
}))
