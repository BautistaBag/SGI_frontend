import axiosInstance from '../../../lib/api/axiosInstance'
import { ENDPOINTS } from '../../../lib/api/endpoints'

export const movementService = {
  registrarSalida: (productId, cantidad, motivo = null, usuarioId = 1) => {
    const data = {
      tipo: 'SALIDA',
      producto_id: productId,
      cantidad,
      usuario_id: usuarioId
    }
    if (motivo) data.motivo = motivo
    return axiosInstance.post(ENDPOINTS.MOVIMIENTOS_SALIDA, data)
      .then(res => res.data)
  },

  registrarEntrada: (productId, cantidad, motivo = null, usuarioId = 1) => {
    const data = {
      tipo: 'ENTRADA',
      producto_id: productId,
      cantidad,
      usuario_id: usuarioId
    }
    if (motivo) data.motivo = motivo
    return axiosInstance.post(ENDPOINTS.MOVIMIENTOS_ENTRADA, data)
      .then(res => res.data)
  },

  getHistorialProducto: (productId, skip = 0, limit = 50) => {
    return axiosInstance.get(`${ENDPOINTS.MOVIMIENTOS_HISTORIAL}/${productId}`, { params: { skip, limit } })
      .then(res => res.data)
  },
}
