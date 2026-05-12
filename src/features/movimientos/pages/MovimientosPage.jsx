import { useState } from 'react'
import { useMovementStore } from '../store/movementStore'
import { useProductStore } from '../../productos/store/productStore'
import { MovementForm } from '../components/MovementForm'
import { ErrorAlert } from '../../../components/shared/ErrorAlert'
import { formatDate } from '../../../lib/utils/formatters'
import { useAuth } from '../../../hooks/useAuth'

export const MovimientosPage = () => {
  const { user } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [error, setError] = useState(null)

  const registrarMovimiento = useMovementStore((state) => state.registrarMovimiento)
  const movimientoLoading = useMovementStore((state) => state.loading)
  const productos = useProductStore((state) => state.productos)
  const fetchProductos = useProductStore((state) => state.fetchProductos)

  const handleOpenForm = (producto) => {
    setSelectedProduct(producto)
    setShowForm(true)
  }

  const handleConfirmMovement = async (tipo, cantidad, motivo) => {
    try {
      if (!cantidad) {
        setError('Debes ingresar una cantidad')
        return
      }

      await registrarMovimiento(tipo, selectedProduct.id, cantidad, motivo, user.id)
      setShowForm(false)
      setSelectedProduct(null)
      fetchProductos()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Movimientos de Inventario</h1>
      </div>

      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Registrar Movimiento</h2>
          <p className="text-gray-600 mb-4">Selecciona un producto para registrar entrada o salida de inventario.</p>

          {productos.length === 0 ? (
            <p className="text-gray-500 italic">No hay productos disponibles</p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {productos.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleOpenForm(p)}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-blue-50 border border-gray-200 rounded-lg transition"
                >
                  <p className="font-semibold text-gray-900">{p.nombre}</p>
                  <p className="text-sm text-gray-600">Stock: {p.stock_actual} | Categoría: {p.categoria?.nombre}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Información</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Usuario registrado:</p>
              <p className="font-semibold text-gray-900">{user.nombre} ({user.rol})</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total de productos:</p>
              <p className="font-semibold text-gray-900">{productos.length}</p>
            </div>
            <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
              <p className="font-semibold mb-2">Tipos de movimiento:</p>
              <ul className="space-y-1">
                <li>✓ Entrada: Compra, devolución, ajuste positivo</li>
                <li>✓ Salida: Venta, descuento, ajuste negativo</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {showForm && selectedProduct && (
        <MovementForm
          producto={selectedProduct}
          onSuccess={handleConfirmMovement}
          onCancel={() => {
            setShowForm(false)
            setSelectedProduct(null)
          }}
          loading={movimientoLoading}
        />
      )}
    </div>
  )
}
