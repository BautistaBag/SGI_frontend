export const ProductFilters = ({ categorias, selectedCategoria, onFilterChange }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="flex items-center gap-4">
        <label className="text-sm font-semibold text-gray-700">Filtrar por categoría:</label>
        <select
          value={selectedCategoria || ''}
          onChange={(e) => onFilterChange(e.target.value || null)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todas</option>
          {categorias.map((cat) => (
            <option key={cat.id} value={cat.nombre}>
              {cat.nombre}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
