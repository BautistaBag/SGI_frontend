import { useProductStore } from '../features/productos/store/productStore'
import { useAlertStore } from '../features/alertas/store/alertStore'
import { useAuth } from '../hooks/useAuth'
import { useEffect } from 'react'
import { StockChart } from '../features/productos/components/StockChart'

export const Dashboard = ({ onRegisterMovement }) => {
  const { user } = useAuth()
  const productos = useProductStore((state) => state.productos)
  const fetchProductos = useProductStore((state) => state.fetchProductos)
  const alerts = useAlertStore((state) => state.alerts)
  const fetchAlerts = useAlertStore((state) => state.fetchAlerts)

  useEffect(() => {
    fetchProductos()
    fetchAlerts()
  }, [])

  const totalProductos = productos.length
  const totalStockValue = productos.reduce((sum, p) => sum + (p.stock_actual * p.precio), 0)
  const alertasCount = alerts.length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Bienvenido, {user.nombre}</h1>
        <p className="text-gray-600 mt-1">Rol: <span className="font-semibold">{user.rol}</span></p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow p-6 text-white">
          <p className="text-blue-100 text-sm font-medium">Total de Productos</p>
          <p className="text-3xl font-bold mt-2">{totalProductos}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow p-6 text-white">
          <p className="text-green-100 text-sm font-medium">Valor Total de Stock</p>
          <p className="text-3xl font-bold mt-2">${totalStockValue.toLocaleString()}</p>
        </div>

        <div className={`bg-gradient-to-br ${alertasCount > 0 ? 'from-red-500 to-red-600' : 'from-gray-500 to-gray-600'} rounded-lg shadow p-6 text-white`}>
          <p className={`${alertasCount > 0 ? 'text-red-100' : 'text-gray-100'} text-sm font-medium`}>Alertas Activas</p>
          <p className="text-3xl font-bold mt-2">{alertasCount}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Stock por Producto (Top 10)</h2>
        {productos.length > 0 ? (
          <StockChart productos={productos.slice(0, 10)} />
        ) : (
          <p className="text-gray-500">No hay productos para mostrar</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 rounded-lg shadow p-6 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">📊 Quick Stats</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between">
              <span className="text-gray-600">Promedio Stock:</span>
              <span className="font-semibold text-gray-900">
                {(productos.reduce((sum, p) => sum + p.stock_actual, 0) / (totalProductos || 1)).toFixed(0)}
              </span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-600">Productos sin stock:</span>
              <span className="font-semibold text-gray-900">
                {productos.filter(p => p.stock_actual === 0).length}
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-green-50 rounded-lg shadow p-6 border border-green-200">
          <h3 className="text-lg font-semibold text-green-900 mb-3">🎯 Acciones Rápidas</h3>
          <p className="text-sm text-gray-600 mb-4">Usa el menú lateral para acceder a las funcionalidades principales</p>
          <ul className="space-y-2 text-sm">
            <li>✓ Ver y editar productos</li>
            <li>✓ Registrar movimientos</li>
            <li>✓ Monitorear alertas de stock</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
