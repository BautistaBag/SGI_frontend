import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { isStockCritical, isStockWarning } from '../../../lib/utils/validators'
import { COLORS } from '../../../lib/constants/colors'

export const StockChart = ({ productos }) => {
  if (productos.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-500">No hay datos para mostrar</p>
      </div>
    )
  }

  const chartData = productos.map((p) => {
    let color = COLORS.SUCCESS
    if (isStockCritical(p.stock_actual, p.stock_minimo)) {
      color = COLORS.CRITICAL
    } else if (isStockWarning(p.stock_actual, p.stock_minimo)) {
      color = COLORS.WARNING
    }

    return {
      name: p.nombre,
      stock: p.stock_actual,
      minimo: p.stock_minimo,
      color,
    }
  })

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock por Producto</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="stock" name="Stock Actual" fill={COLORS.INFO} />
          <Bar dataKey="minimo" name="Stock Mínimo" fill={COLORS.WARNING} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
