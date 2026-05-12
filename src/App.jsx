import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { MainLayout } from './components/layout/MainLayout'
import { Dashboard } from './pages/Dashboard'
import { ProductosPage } from './features/productos/pages/ProductosPage'
import { MovimientosPage } from './features/movimientos/pages/MovimientosPage'
import { AlertasPage } from './features/alertas/pages/AlertasPage'
import { NotFound } from './pages/NotFound'
import { MovementForm } from './features/movimientos/components/MovementForm'
import { useMovementStore } from './features/movimientos/store/movementStore'
import { useProductStore } from './features/productos/store/productStore'

export default function App() {
  const [selectedProductForMovement, setSelectedProductForMovement] = useState(null)
  const registrarMovimiento = useMovementStore((state) => state.registrarMovimiento)
  const movimientoLoading = useMovementStore((state) => state.loading)
  const fetchProductos = useProductStore((state) => state.fetchProductos)

  const handleRegisterMovement = (producto) => {
    setSelectedProductForMovement(producto)
  }

  const handleConfirmMovement = async (tipo, cantidad, motivo) => {
    if (!tipo || !cantidad) return

    try {
      await registrarMovimiento(
        tipo.toUpperCase(),
        selectedProductForMovement.id,
        cantidad,
        motivo,
        1
      )
      setSelectedProductForMovement(null)
      fetchProductos()
    } catch (err) {
      console.error('Error al registrar movimiento:', err)
    }
  }

  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard onRegisterMovement={handleRegisterMovement} />} />
          <Route path="/productos" element={<ProductosPage onRegisterMovement={handleRegisterMovement} />} />
          <Route path="/movimientos" element={<MovimientosPage />} />
          <Route path="/alertas" element={<AlertasPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>

      {selectedProductForMovement && (
        <MovementForm
          producto={selectedProductForMovement}
          onSuccess={handleConfirmMovement}
          onCancel={() => setSelectedProductForMovement(null)}
          loading={movimientoLoading}
        />
      )}
    </Router>
  )
}
