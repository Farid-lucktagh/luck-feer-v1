# LuckFeer - Sistema de Gestión de Ferretería

## Descripción General del Proyecto

LuckFeer es un sistema web completo de gestión para ferreterías que permite administrar inventario, clientes, ventas, reportes y usuarios. El sistema está diseñado con una interfaz moderna, intuitiva y optimizada para uso en PC y tablet.

## Especificaciones Técnicas

### Stack Tecnológico
- **Frontend:** Next.js 15 con App Router
- **UI Framework:** React 18+ con TypeScript
- **Styling:** Tailwind CSS v4
- **Componentes:** shadcn/ui
- **Gráficos:** Recharts
- **Base de Datos:** MySQL/PostgreSQL (compatible)
- **Autenticación:** Sistema de sesiones personalizado

### Esquema de Colores
- **Primario:** Azul oscuro (#1e3a8a - blue-900)
- **Acento:** Naranja (#f97316 - orange-500)
- **Fondo:** Gris oscuro (#0f172a - slate-950)
- **Secundario:** Gris (#1e293b - slate-800)
- **Texto:** Blanco/Gris claro

## Funcionalidades Principales

### 1. Sistema de Autenticación
**Ubicación:** `/login`

**Características:**
- Login con email y contraseña
- Validación de credenciales
- Redirección automática al dashboard
- Diseño temático con elementos de ferretería
- Logo LuckFeer con icono de herramientas

**Credenciales de Prueba:**
- Admin: `admin@luckfeer.com` / `admin123`
- Vendedor: `vendedor@luckfeer.com` / `vendedor123`
- Cajero: `cajero@luckfeer.com` / `cajero123`

### 2. Dashboard Principal
**Ubicación:** `/dashboard`

**Elementos:**
- **Sidebar de navegación** con menús:
  - Dashboard
  - Productos
  - Categorías
  - Clientes
  - Ventas
  - Reportes
  - Usuarios
  - Configuración

- **Tarjetas de resumen:**
  - Ventas del día con comparación porcentual
  - Total de productos en inventario
  - Clientes activos
  - Ingresos mensuales con tendencia

- **Actividad reciente:**
  - Lista de últimas acciones del sistema
  - Timestamps relativos
  - Iconos por tipo de acción

- **Alertas de stock bajo:**
  - Productos con inventario crítico
  - Botón de reorden rápido
  - Visual de cantidad actual vs mínima

### 3. Gestión de Productos
**Ubicación:** `/dashboard/productos`

**Funcionalidades:**
- **Listado de productos** en tabla con:
  - Nombre del producto
  - Categoría
  - Precio unitario
  - Stock disponible
  - Proveedor
  - Estado (activo/inactivo)
  - Acciones (editar/eliminar)

- **Búsqueda en tiempo real** por nombre o SKU
- **Filtrado por categoría** con dropdown
- **Agregar nuevo producto:**
  - Nombre, descripción
  - SKU único
  - Categoría
  - Precio y costo
  - Stock inicial
  - Nivel mínimo de stock
  - Proveedor
  - Estado

- **Editar producto** con formulario pre-llenado
- **Eliminar producto** con confirmación
- **Indicadores visuales:**
  - Verde: Stock normal
  - Amarillo: Stock bajo
  - Rojo: Stock crítico

### 4. Gestión de Categorías
**Ubicación:** `/dashboard/categorias`

**Funcionalidades:**
- **Listado de categorías** en tabla con:
  - Nombre de categoría
  - Color identificador
  - Cantidad de productos
  - Fecha de creación
  - Acciones (editar/eliminar)

- **Búsqueda** por nombre de categoría
- **Agregar categoría:**
  - Nombre
  - Descripción
  - Color (selector visual)

- **Editar categoría** con datos actuales
- **Eliminar categoría** con validación
- **Badges de colores** para identificación visual

### 5. Gestión de Clientes
**Ubicación:** `/dashboard/clientes`

**Funcionalidades:**
- **Listado de clientes** con:
  - Nombre completo
  - Tipo y número de documento (Cédula/RUC/Pasaporte)
  - Teléfono y email
  - Compras totales realizadas
  - Estado (activo/inactivo/VIP)
  - Acciones (editar/eliminar)

- **Búsqueda** por nombre o documento
- **Agregar cliente:**
  - Nombre completo
  - Tipo de documento
  - Número de documento
  - Teléfono
  - Email
  - Dirección
  - Estado

- **Editar información** del cliente
- **Eliminar cliente** con confirmación
- **Clasificación automática:**
  - VIP: >$5,000 en compras
  - Regular: Cliente activo
  - Inactivo: Sin compras recientes

### 6. Módulo de Ventas
**Ubicación:** `/dashboard/ventas`

**Funcionalidades:**
- **Formulario de venta:**
  - Selector de cliente con búsqueda
  - Buscador de productos por nombre/SKU
  - Agregado múltiple de productos
  - Ajuste de cantidades
  - Validación de stock disponible
  - Método de pago (efectivo/tarjeta/transferencia)

- **Carrito de compra:**
  - Lista de productos seleccionados
  - Cantidad editable
  - Precio unitario y subtotal
  - Botón para eliminar items

- **Cálculos automáticos:**
  - Subtotal de productos
  - IVA (12%)
  - Total a pagar
  - Actualización en tiempo real

- **Ventas recientes:**
  - Últimas 10 transacciones
  - Cliente, total y fecha
  - Acceso rápido a detalles

- **Procesar venta:**
  - Registro en base de datos
  - Actualización de inventario
  - Generación de ticket/factura
  - Actualización de historial del cliente

### 7. Reportes y Analíticas
**Ubicación:** `/dashboard/reportes`

**Funcionalidades:**
- **Métricas principales:**
  - Ventas totales del período
  - Número de transacciones
  - Ticket promedio
  - Productos vendidos

- **Gráfica de Ventas por Día:**
  - Chart de área con gradiente naranja
  - Últimos 7 días
  - Tooltips con valores exactos
  - Indicador de tendencia
  - Total acumulado destacado

- **Productos Más Vendidos:**
  - Tarjetas visuales con ranking
  - Top 5 productos
  - Badge de categoría
  - Barra de progreso de ventas
  - Unidades vendidas
  - Revenue generado
  - Indicador de tendencia (+/-%)
  - Íconos por tipo de producto

- **Reporte de Stock Bajo:**
  - Tabla de productos críticos
  - Stock actual vs mínimo
  - Días estimados de inventario
  - Botón de reorden
  - Filtro por urgencia

- **Filtros de período:**
  - Hoy
  - Última semana
  - Último mes
  - Rango personalizado

### 8. Gestión de Usuarios
**Ubicación:** `/dashboard/usuarios`

**Funcionalidades:**
- **Listado de usuarios del sistema:**
  - Nombre completo
  - Email
  - Rol (Administrador/Vendedor/Cajero)
  - Estado (activo/inactivo)
  - Última conexión
  - Acciones (editar/eliminar)

- **Roles y permisos:**
  - **Administrador:** Acceso total
  - **Vendedor:** Productos, clientes, ventas
  - **Cajero:** Solo ventas y consultas

- **Agregar usuario:**
  - Nombre completo
  - Email único
  - Contraseña segura
  - Rol asignado
  - Estado inicial

- **Editar usuario:**
  - Cambiar información
  - Modificar rol
  - Resetear contraseña
  - Activar/desactivar

- **Registro de actividad** por usuario

### 9. Configuración
**Ubicación:** `/dashboard/configuracion`

**Opciones:**
- Datos de la empresa
- Logo y branding
- Configuración de IVA
- Formatos de documentos
- Métodos de pago activos
- Configuración de notificaciones
- Backup de base de datos

## Diseño y UX

### Layout
- **Sidebar fijo** en escritorio
- **Menú hamburguesa** en tablet
- **Header** con breadcrumbs y usuario
- **Contenido principal** con padding consistente
- **Responsive design** para 1024px+ (tablet) y 1440px+ (desktop)

### Componentes Reutilizables
- Buttons con estados (default, hover, disabled)
- Cards con shadow y border
- Dialogs modales para formularios
- Alerts para notificaciones
- Badges para estados
- Tables con pagination
- Select y Input con validación
- Date Pickers
- Search bars
- Dropdowns con iconos

### Animaciones
- Transiciones suaves en hover (200ms)
- Fade in para modales
- Skeleton loaders para carga
- Toast notifications
- Smooth scroll

### Accesibilidad
- Contraste WCAG AA
- Navegación por teclado
- ARIA labels
- Focus visible
- Mensajes de error claros

## Flujos de Usuario

### Flujo de Venta Completa
1. Login al sistema
2. Navegar a Ventas
3. Seleccionar cliente (o crear nuevo)
4. Buscar y agregar productos
5. Ajustar cantidades
6. Revisar cálculos automáticos
7. Seleccionar método de pago
8. Procesar venta
9. Ver confirmación
10. Imprimir ticket (opcional)

### Flujo de Reabastecimiento
1. Revisar Dashboard → Alertas de stock bajo
2. O ir a Reportes → Stock bajo
3. Identificar productos críticos
4. Clic en "Reordenar"
5. Ir a Productos → Editar
6. Actualizar cantidad de stock
7. Registrar proveedor y costo

### Flujo de Registro de Cliente
1. Navegar a Clientes
2. Clic en "Agregar Cliente"
3. Llenar formulario
4. Validar documento único
5. Guardar cliente
6. Ver en listado
7. Usar en próxima venta

## Datos de Ejemplo

### Categorías
- Herramientas Manuales
- Herramientas Eléctricas
- Materiales de Construcción
- Plomería
- Electricidad
- Pinturas
- Ferretería General
- Seguridad

### Productos (ejemplos)
- Martillo de garra 16oz - $12.50
- Taladro Dewalt 20V - $145.00
- Cemento Holcim 50kg - $8.75
- Pintura Latex Blanco 4L - $22.50
- Cable eléctrico #12 AWG - $1.85/m
- Tubo PVC 1/2" - $3.25

### Métodos de Pago
- Efectivo
- Tarjeta de Crédito
- Tarjeta de Débito
- Transferencia Bancaria

## Notas Técnicas

### Seguridad
- Passwords hasheados
- Validación de sesiones
- CSRF protection
- Input sanitization
- SQL injection prevention
- XSS protection

### Performance
- Code splitting por ruta
- Lazy loading de componentes
- Optimización de imágenes
- Caché de datos estáticos
- Debounce en búsquedas

### Mantenimiento
- Código modular y reutilizable
- Componentes documentados
- Tipado estricto con TypeScript
- Naming conventions consistentes
- Git workflow establecido

## Próximas Funcionalidades (Roadmap)

### Fase 2
- Generación de facturas PDF
- Sistema de notificaciones
- Dashboard de análisis avanzado
- Gestión de proveedores
- Control de cuentas por cobrar

### Fase 3
- App móvil (React Native)
- Lector de códigos de barras
- Integración con POS físico
- Multi-sucursal
- API REST pública

### Fase 4
- Sistema de fidelización
- Promociones y descuentos
- Inventario por lotes
- Trazabilidad completa
- BI y predicción de ventas
