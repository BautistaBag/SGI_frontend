import { create } from 'zustand'
import { movementService } from '../services/movementService'

export const useMovementStore = create((set) => ({
  movimientos: [],
  loading: false,
  error: null,

  registrarMovimiento: async (tipo, productId, cantidad, motivo, usuarioId) => {
    set({ loading: true, error: null })
    try {
      const data = tipo === 'ENTRADA'
        ? await movementService.registrarEntrada(productId, cantidad, motivo, usuarioId)
        : await movementService.registrarSalida(productId, cantidad, motivo, usuarioId)

      set({ loading: false })
      return data
    } catch (err) {
      set({ error: err.message, loading: false })
      throw err
    }
  },

  fetchHistorial: async (productId, skip = 0, limit = 50) => {
    set({ loading: true, error: null })
    try {
      const data = await movementService.getHistorialProducto(productId, skip, limit)
      set({ movimientos: data, loading: false })
    } catch (err) {
      set({ error: err.message, loading: false })
    }
  },
}))
