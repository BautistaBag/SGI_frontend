import { useState, useEffect } from 'react'
import { ErrorAlert } from '../../../components/shared/ErrorAlert'
import { ConfirmDialog } from '../../../components/shared/ConfirmDialog'

export const ProductForm = ({ producto, onSave, onCancel, loading = false }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    stock_minimo: '',
  })
  const [error, setError] = useState(null)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    if (producto) {
      setFormData({
        nombre: producto.nombre,
        precio: producto.precio,
        stock_minimo: producto.stock_minimo,
      })
    }
  }, [producto])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setError(null)
  }

  const validateForm = () => {
    if (!formData.nombre.trim()) {
      setError('El nombre es requerido')
      return false
    }
    if (!formData.precio || parseFloat(formData.precio) <= 0) {
      setError('El precio debe ser mayor a 0')
      return false
    }
    if (!formData.stock_minimo || parseInt(formData.stock_minimo) < 0) {
      setError('El stock mínimo debe ser 0 o mayor')
      return false
    }
    return true
  }

  const handleSubmit = () => {
    if (!validateForm()) return
    setShowConfirm(true)
  }

  const handleConfirm = async () => {
    try {
      await onSave({
        ...formData,
        precio: parseFloat(formData.precio),
        stock_minimo: parseInt(formData.stock_minimo),
      })
      setShowConfirm(false)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Editar Producto</h2>

        {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Precio</label>
            <input
              type="number"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock Mínimo</label>
            <input
              type="number"
              name="stock_minimo"
              value={formData.stock_minimo}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Guardando...' : 'Guardar'}
          </button>
        </div>

        <ConfirmDialog
          title="Confirmar cambios"
          message="¿Deseas guardar los cambios en este producto?"
          isOpen={showConfirm}
          onConfirm={handleConfirm}
          onCancel={() => setShowConfirm(false)}
          loading={loading}
        />
      </div>
    </div>
  )
}
