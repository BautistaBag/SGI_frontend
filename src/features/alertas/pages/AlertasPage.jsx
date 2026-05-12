import { useEffect } from 'react'
import { useAlertStore } from '../store/alertStore'
import { NotificationCenter } from '../components/NotificationCenter'

export const AlertasPage = () => {
  const alerts = useAlertStore((state) => state.alerts)
  const loading = useAlertStore((state) => state.loading)
  const dismissedAlerts = useAlertStore((state) => state.dismissedAlerts)
  const fetchAlerts = useAlertStore((state) => state.fetchAlerts)
  const dismissAlert = useAlertStore((state) => state.dismissAlert)

  useEffect(() => {
    fetchAlerts()
    const interval = setInterval(fetchAlerts, 30000) // Refrescar cada 30 segundos
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Alertas de Inventario</h1>
        <div className="text-right">
          <p className="text-sm text-gray-600">Total de alertas:</p>
          <p className="text-3xl font-bold text-gray-900">{alerts.length}</p>
        </div>
      </div>

      <NotificationCenter
        alerts={alerts}
        loading={loading}
        dismissedAlerts={dismissedAlerts}
        onDismiss={dismissAlert}
        onRefresh={fetchAlerts}
      />
    </div>
  )
}
