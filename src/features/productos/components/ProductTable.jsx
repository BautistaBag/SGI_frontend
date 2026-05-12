import { formatCurrency, formatNumber } from '../../../lib/utils/formatters'
import { isStockCritical } from '../../../lib/utils/validators'
import { usePermissions } from '../../../hooks/usePermissions'

export const ProductTable = ({ productos, loading, error, onEdit, onRegisterMovement, onRefresh }) => {
  const { canEdit, canRegisterMovement } = usePermissions()

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-500">Cargando productos...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 rounded-lg shadow p-6">
        <p className="text-red-600">Error: {error}</p>
      </div>
    )
  }

  if (productos.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-500">No hay productos para mostrar</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Nombre</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Categoría</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Precio</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Stock</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Mínimo</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {productos.map((producto) => {
              const isCritical = isStockCritical(producto.stock_actual, producto.stock_minimo)
              const rowClass = isCritical ? 'bg-red-50' : 'hover:bg-gray-50'

              return (
                <tr key={producto.id} className={rowClass}>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{producto.nombre}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{producto.categoria?.nombre || 'Sin categoría'}</td>
                  <td className="px-6 py-4 text-sm text-right text-gray-900">{formatCurrency(producto.precio)}</td>
                  <td className={`px-6 py-4 text-sm text-right font-semibold ${isCritical ? 'text-critical' : 'text-gray-900'}`}>
                    {formatNumber(producto.stock_actual)}
                    {isCritical && <span className="ml-2 text-xs bg-critical text-white px-2 py-1 rounded">Crítico</span>}
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-gray-600">{formatNumber(producto.stock_minimo)}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex gap-2 justify-center">
                      {canEdit && (
                        <button
                          onClick={() => onEdit(producto)}
                          className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          Editar
                        </button>
                      )}
                      {canRegisterMovement && (
                        <button
                          onClick={() => onRegisterMovement(producto)}
                          className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600"
                        >
                          Movimiento
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center">
        <p className="text-sm text-gray-600">{productos.length} producto(s)</p>
        <button
          onClick={onRefresh}
          className="px-4 py-2 text-sm bg-gray-200 text-gray-900 rounded hover:bg-gray-300"
        >
          Refrescar
        </button>
      </div>
    </div>
  )
}
