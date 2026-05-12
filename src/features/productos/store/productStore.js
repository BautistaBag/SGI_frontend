import { create } from 'zustand'
import { productService } from '../services/productService'

export const useProductStore = create((set) => ({
  productos: [],
  categorias: [],
  loading: false,
  error: null,
  filters: {
    categoria: null,
    skip: 0,
    limit: 20,
  },

  fetchProductos: async (categoria = null, skip = 0, limit = 20) => {
    set({ loading: true, error: null })
    try {
      const data = await productService.getProductos(categoria, skip, limit)
      set({
        productos: data,
        filters: { categoria, skip, limit },
        loading: false,
      })
    } catch (err) {
      set({ error: err.message, loading: false })
    }
  },

  fetchCategorias: async () => {
    try {
      const data = await productService.getCategorias()
      set({ categorias: data })
    } catch (err) {
      set({ error: err.message })
    }
  },

  setFilters: (filters) => set({ filters }),
}))
