import { useAuth } from '../../hooks/useAuth.js'

export const Header = () => {
  const { user, setRole } = useAuth()

  const handleRoleChange = (e) => {
    setRole(e.target.value)
  }

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            S
          </div>
          <h1 className="text-2xl font-bold text-gray-900">SGI</h1>
          <span className="text-sm text-gray-500 ml-2">Sistema de Gestión de Inventario</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Usuario:</span>
            <span className="font-semibold text-gray-900">{user.nombre}</span>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Rol:</label>
            <select
              value={user.rol}
              onChange={handleRoleChange}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm bg-white cursor-pointer hover:border-gray-400"
            >
              <option value="ADMIN">ADMIN</option>
              <option value="OPERADOR">OPERADOR</option>
              <option value="LECTURA">LECTURA</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}
