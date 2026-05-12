import { useState, useEffect } from 'react'
import { isValidQuantity, canRemoveStock } from '../../../lib/utils/validators'
import { ErrorAlert } from '../../../components/shared/ErrorAlert'
import { ConfirmDialog } from '../../../components/shared/ConfirmDialog'
import { useAuth } from '../../../hooks/useAuth'
import { productService } from '../../productos/services/productService'

export const MovementForm = ({ producto, onSuccess, onCancel, loading = false }) => {
  const { user } = useAuth()
  const [tipo, setTipo] = useState('ENTRADA')
  const [cantidad, setCantidad] = useState('')
  const [motivo, setMotivo] = useState('')
  const [error, setError] = useState(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const [currentStock, setCurrentStock] = useState(null)

  useEffect(() => {
    if (producto) {
      setCurrentStock(producto.stock_actual)
    }
  }, [producto])

  const handleSubmit = () => {
    if (!validateForm()) return
    setShowConfirm(true)
  }

  const validateForm = () => {
    if (!cantidad || !isValidQuantity(parseInt(cantidad))) {
      setError('La cantidad debe ser un número mayor a 0')
      return false
    }

    if (tipo === 'SALIDA' && !canRemoveStock(currentStock, parseInt(cantidad))) {
      setError(`Stock insuficiente. Disponible: ${currentStock}`)
      return false
    }

    return true
  }

  const handleConfirmMovement = () => {
    onSuccess(tipo, parseInt(cantidad), motivo)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Registrar Movimiento</h2>

        {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

        <div className="space-y-4 mb-6">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Producto: <span className="font-bold">{producto?.nombre}</span></p>
            <p className="text-sm text-gray-600">Stock actual: <span className="font-semibold">{currentStock}</span></p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="ENTRADA"
                  checked={tipo === 'ENTRADA'}
                  onChange={(e) => { setTipo(e.target.value); setError(null) }}
                  className="mr-2"
                />
                <span className="text-sm">Entrada</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="SALIDA"
                  checked={tipo === 'SALIDA'}
                  onChange={(e) => { setTipo(e.target.value); setError(null) }}
                  className="mr-2"
                />
                <span className="text-sm">Salida</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
            <input
              type="number"
              value={cantidad}
              onChange={(e) => { setCantidad(e.target.value); setError(null) }}
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Motivo (opcional)</label>
            <textarea
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              placeholder="Describe el motivo del movimiento..."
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
            className={`flex-1 px-4 py-2 text-white rounded-lg disabled:opacity-50 ${tipo === 'ENTRADA' ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-600 hover:bg-orange-700'}`}
          >
            {loading ? 'Registrando...' : 'Confirmar'}
          </button>
        </div>

        <ConfirmDialog
          title={`Confirmar ${tipo === 'ENTRADA' ? 'Entrada' : 'Salida'}`}
          message={`¿Registrar ${tipo === 'ENTRADA' ? 'entrada' : 'salida'} de ${cantidad} unidades?`}
          isOpen={showConfirm}
          onConfirm={handleConfirmMovement}
          onCancel={() => setShowConfirm(false)}
          loading={loading}
        />
      </div>
    </div>
  )
}
