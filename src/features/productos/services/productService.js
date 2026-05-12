import axiosInstance from '../../../lib/api/axiosInstance'
import { ENDPOINTS } from '../../../lib/api/endpoints'

export const productService = {
  getProductos: (categoria = null, skip = 0, limit = 20) => {
    const params = { skip, limit }
    if (categoria) {
      params.categoria = categoria
    }
    return axiosInstance.get(ENDPOINTS.PRODUCTOS, { params })
      .then(res => res.data)
  },

  getProductoById: (id) => {
    return axiosInstance.get(`${ENDPOINTS.PRODUCTOS}/${id}`)
      .then(res => res.data)
  },

  createProducto: (data) => {
    return axiosInstance.post(ENDPOINTS.PRODUCTOS, data)
      .then(res => res.data)
  },

  updateProducto: (id, data) => {
    return axiosInstance.put(`${ENDPOINTS.PRODUCTOS}/${id}`, data)
      .then(res => res.data)
  },

  deleteProducto: (id) => {
    return axiosInstance.delete(`${ENDPOINTS.PRODUCTOS}/${id}`)
      .then(res => res.data)
  },

  getProductosStockBajo: (skip = 0, limit = 100) => {
    return axiosInstance.get(ENDPOINTS.PRODUCTOS_STOCK_BAJO, { params: { skip, limit } })
      .then(res => res.data)
  },

  getCategorias: (skip = 0, limit = 100) => {
    return axiosInstance.get(ENDPOINTS.CATEGORIAS, { params: { skip, limit } })
      .then(res => res.data)
  },
}
