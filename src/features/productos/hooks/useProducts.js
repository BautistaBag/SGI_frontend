import { useEffect } from 'react'
import { useProductStore } from '../store/productStore'

export const useProducts = (categoria = null, skip = 0, limit = 20) => {
  const productos = useProductStore((state) => state.productos)
  const categorias = useProductStore((state) => state.categorias)
  const loading = useProductStore((state) => state.loading)
  const error = useProductStore((state) => state.error)
  const filters = useProductStore((state) => state.filters)
  const fetchProductos = useProductStore((state) => state.fetchProductos)
  const fetchCategorias = useProductStore((state) => state.fetchCategorias)

  useEffect(() => {
    fetchProductos(categoria, skip, limit)
  }, [categoria, skip, limit])

  useEffect(() => {
    fetchCategorias()
  }, [])

  return {
    productos,
    categorias,
    loading,
    error,
    filters,
    refetch: () => fetchProductos(categoria, skip, limit),
  }
}
