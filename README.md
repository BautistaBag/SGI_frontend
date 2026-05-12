# SGI Frontend - Sistema de Gestión de Inventario
> 📄 **Informe Técnico:** Podés leer el diseño del modelo y las estrategias de escalabilidad aquí: [Ver Informe PDF](./Informe_SGI.pdf)
Frontend React para el Sistema de Gestión de Inventario (SGI) con FastAPI backend.

## Tecnologías

- **React 18**: UI Framework
- **Vite**: Bundler rápido
- **Tailwind CSS**: Styling
- **PrimeReact**: Componentes de UI
- **Zustand**: State Management
- **Axios**: HTTP Client
- **Recharts**: Gráficos

## Setup

### Prerequisites
- Node.js 16+
- Backend running on `http://localhost:8000`

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Frontend estará disponible en `http://localhost:5173`

### Build

```bash
npm run build
```

## Estructura del Proyecto

```
src/
├── components/          # Componentes compartidos
│   ├── layout/         # Layout principal
│   └── shared/         # Componentes reutilizables
├── features/           # Features principales
│   ├── productos/      # Gestión de productos
│   ├── movimientos/    # Registro de movimientos
│   └── alertas/        # Centro de alertas
├── lib/                # Utilidades
│   ├── api/           # Configuración Axios
│   ├── constants/     # Constantes
│   └── utils/         # Funciones auxiliares
├── hooks/             # Custom hooks
├── store/             # Zustand stores
├── pages/             # Páginas
└── App.jsx           # Componente raíz
```

## Características

### Productos
- Listar productos con paginación
- Filtrar por categoría
- Ver stock en tiempo real
- Editar productos (ADMIN)
- Gráfico de stock por producto

### Movimientos
- Registrar entradas y salidas
- Validación de stock negativo
- Historial de movimientos
- Auditoría de cambios

### Alertas
- Centro de notificaciones
- Alertas de stock crítico (rojo)
- Alertas de advertencia (amarillo)
- Auto-refresh cada 30 segundos

### Control de Acceso
- 3 roles: ADMIN, OPERADOR, LECTURA
- Permisos basados en roles
- Switch de rol para testing

## Variables de Entorno

`.env.local`:
```
VITE_API_URL=http://localhost:8000
```

## Testing

1. **Dev Server**: `npm run dev`
2. **Backend check**: `curl http://localhost:8000/api/health`
3. **Productos listing**: Verificar tabla carga
4. **Filtros**: Cambiar categoría
5. **Stock bajo**: Verificar colores
6. **Gráfico**: Verificar barras se renderizan
7. **Movimientos**: Registrar entrada/salida
8. **Alertas**: Verificar notificaciones
9. **Permisos**: Cambiar rol y verificar botones

## API Endpoints Usados

- `GET /api/productos` - Listar productos
- `GET /api/productos/stock/bajo` - Productos con stock bajo
- `GET /api/categorias` - Listar categorías
- `POST /api/movimientos/entrada` - Registrar entrada
- `POST /api/movimientos/salida` - Registrar salida
- `PUT /api/productos/{id}` - Actualizar producto
- `GET /api/health` - Health check

## Notas

- Usuario simulado: "Operador Demo" con rol OPERADOR
- Puedes cambiar el rol en el Header para testear permisos
- Backend debe estar corriendo en `http://localhost:8000`
- CORS habilitado en backend para desarrollo local

## Próximas Mejoras

- Autenticación real con JWT
- Paginación completa en todas las tablas
- Exportar datos a Excel/PDF
- Gráficos históricos de stock
- Búsqueda avanzada
- Más temas de UI
