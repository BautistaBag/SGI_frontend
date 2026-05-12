import { Link, useLocation } from 'react-router-dom'

export const Sidebar = () => {
  const location = useLocation()

  const links = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/productos', label: 'Productos', icon: '📦' },
    { path: '/movimientos', label: 'Movimientos', icon: '🔄' },
    { path: '/alertas', label: 'Alertas', icon: '⚠️' },
  ]

  return (
    <aside className="w-64 bg-gray-900 text-white">
      <nav className="p-6">
        <ul className="space-y-4">
          {links.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                  location.pathname === link.path
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <span className="text-lg">{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
