import { isStockCritical } from '../../../lib/utils/validators'
import { formatNumber, formatCurrency } from '../../../lib/utils/formatters'

export const LowStockAlert = ({ producto, onDismiss, isDismissed }) => {
  if (isDismissed) return null

  const isCritical = isStockCritical(producto.stock_actual, producto.stock_minimo)

  return (
    <div className={`border-l-4 p-4 rounded ${isCritical ? 'bg-red-50 border-critical' : 'bg-yellow-50 border-warning'}`}>
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 text-lg">{producto.nombre}</h4>
          <p className="text-sm text-gray-600 mt-1">
            Categoría: <span className="font-medium">{producto.categoria?.nombre || 'N/A'}</span>
          </p>
          <p className="text-sm text-gray-600">
            Precio: <span className="font-medium">{formatCurrency(producto.precio)}</span>
          </p>

          <div className="mt-3 flex gap-6">
            <div>
              <p className="text-xs text-gray-500 uppercase">Stock Actual</p>
              <p className={`text-lg font-bold ${isCritical ? 'text-critical' : 'text-warning'}`}>
                {formatNumber(producto.stock_actual)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">Stock Mínimo</p>
              <p className="text-lg font-semibold text-gray-900">{formatNumber(producto.stock_minimo)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">Diferencia</p>
              <p className="text-lg font-semibold text-gray-900">
                -{formatNumber(producto.stock_minimo - producto.stock_actual)}
              </p>
            </div>
          </div>

          <span className={`inline-block mt-3 px-3 py-1 text-xs font-bold text-white rounded ${
            isCritical ? 'bg-critical' : 'bg-warning'
          }`}>
            {isCritical ? '🔴 CRÍTICO' : '🟡 ADVERTENCIA'}
          </span>
        </div>

        <button
          onClick={onDismiss}
          className="ml-4 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  )
}
