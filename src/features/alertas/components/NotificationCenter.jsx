import { LowStockAlert } from './LowStockAlert'
import { LoadingSpinner } from '../../../components/shared/LoadingSpinner'
import { isStockCritical } from '../../../lib/utils/validators'

export const NotificationCenter = ({ alerts, loading, onRefresh, dismissedAlerts, onDismiss }) => {
  const criticalAlerts = alerts.filter((a) => isStockCritical(a.stock_actual, a.stock_minimo))
  const warningAlerts = alerts.filter((a) => !isStockCritical(a.stock_actual, a.stock_minimo))

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Centro de Notificaciones</h2>
        <button
          onClick={onRefresh}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Refrescar
        </button>
      </div>

      {loading ? (
        <LoadingSpinner message="Cargando alertas..." />
      ) : alerts.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-2xl mb-2">✅</p>
          <p className="text-lg font-semibold text-gray-900">¡Todos los productos están OK!</p>
          <p className="text-gray-600">No hay alertas de stock bajo en este momento.</p>
        </div>
      ) : (
        <>
          {criticalAlerts.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-critical mb-3">🔴 CRÍTICO ({criticalAlerts.length})</h3>
              <div className="space-y-3">
                {criticalAlerts.map((alert) => (
                  <LowStockAlert
                    key={alert.id}
                    producto={alert}
                    isDismissed={dismissedAlerts.includes(alert.id)}
                    onDismiss={() => onDismiss(alert.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {warningAlerts.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-warning mb-3">🟡 ADVERTENCIA ({warningAlerts.length})</h3>
              <div className="space-y-3">
                {warningAlerts.map((alert) => (
                  <LowStockAlert
                    key={alert.id}
                    producto={alert}
                    isDismissed={dismissedAlerts.includes(alert.id)}
                    onDismiss={() => onDismiss(alert.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
