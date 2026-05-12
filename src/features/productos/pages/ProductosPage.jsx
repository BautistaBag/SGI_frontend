import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import { useProductStore } from '../store/productStore'
import { productService } from '../services/productService'
import { ProductTable } from '../components/ProductTable'
import { ProductFilters } from '../components/ProductFilters'
import { StockChart } from '../components/StockChart'
import { ProductForm } from '../components/ProductForm'
import { ErrorAlert } from '../../../components/shared/ErrorAlert'
import { usePermissions } from '../../../hooks/usePermissions'

export const ProductosPage = ({ onRegisterMovement }) => {
  const { productos, categorias, loading, error, filters, refetch } = useProducts()
  const fetchProductos = useProductStore((state) => state.fetchProductos)
  const { canEdit } = usePermissions()

  const [editingProducto, setEditingProducto] = useState(null)
  const [updateLoading, setUpdateLoading] = useState(false)
  const [updateError, setUpdateError] = useState(null)

  const handleFilterChange = (categoria) => {
    fetchProductos(categoria, 0, 20)
  }

  const handleEdit = (producto) => {
    if (!canEdit) return
    setEditingProducto(producto)
  }

  const handleSaveProduct = async (updatedData) => {
    setUpdateLoading(true)
    setUpdateError(null)
    try {
      await productService.updateProducto(editingProducto.id, updatedData)
      setEditingProducto(null)
      refetch()
    } catch (err) {
      setUpdateError(err.message)
    } finally {
      setUpdateLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Productos</h1>
      </div>

      {updateError && <ErrorAlert message={updateError} onClose={() => setUpdateError(null)} />}

      <ProductFilters
        categorias={categorias}
        selectedCategoria={filters.categoria}
        onFilterChange={handleFilterChange}
      />

      <ProductTable
        productos={productos}
        loading={loading}
        error={error}
        onEdit={handleEdit}
        onRegisterMovement={onRegisterMovement}
        onRefresh={refetch}
      />

      <StockChart productos={productos} />

      {editingProducto && (
        <ProductForm
          producto={editingProducto}
          onSave={handleSaveProduct}
          onCancel={() => setEditingProducto(null)}
          loading={updateLoading}
        />
      )}
    </div>
  )
}
