# LuckFeer - Sistema de Gestión de Ferretería

Sistema web completo para la gestión de una ferretería, desarrollado con Next.js 14.

## Estructura del Proyecto

```
luckfeer/
├── app/                          # Páginas de la aplicación (App Router)
│   ├── dashboard/                # Módulos del sistema
│   │   ├── categorias/           # Gestión de categorías
│   │   ├── clientes/             # Gestión de clientes
│   │   ├── facturacion/          # Facturación rápida (cajero)
│   │   ├── productos/            # Gestión de productos
│   │   ├── reportes/             # Reportes y estadísticas
│   │   ├── usuarios/             # Gestión de usuarios
│   │   └── ventas/               # Módulo de ventas
│   ├── login/                    # Página de inicio de sesión
│   ├── globals.css               # Estilos globales
│   ├── layout.tsx                # Layout principal
│   └── page.tsx                  # Página de inicio
│
├── base-de-datos/                # Scripts SQL
│   ├── esquema.sql               # Estructura de tablas
│   ├── datos-prueba.sql          # Datos de ejemplo
│   ├── vistas-procedimientos.sql # Vistas y procedimientos
│   └── LEEME.md                  # Instrucciones de instalación
│
├── components/                   # Componentes React
│   ├── ui/                       # Componentes de interfaz (shadcn/ui)
│   ├── add-*-dialog.tsx          # Diálogos para agregar registros
│   ├── edit-*-dialog.tsx         # Diálogos para editar registros
│   ├── *-table.tsx               # Tablas de datos
│   ├── *-header.tsx              # Encabezados de secciones
│   ├── sidebar.tsx               # Barra lateral de navegación
│   ├── dashboard-layout.tsx      # Layout del dashboard
│   ├── cashier-billing.tsx       # Sistema de facturación
│   └── ...                       # Otros componentes
│
├── contexts/                     # Contextos de React
│   └── auth-context.tsx          # Contexto de autenticación
│
├── documentacion/                # Documentación del proyecto
│   ├── DESCRIPCION_PROYECTO.md   # Descripción completa
│   ├── BASE_DE_DATOS.md          # Documentación de la BD
│   └── GUIA_INSTALACION.md       # Guía de instalación
│
├── hooks/                        # Hooks personalizados
├── lib/                          # Utilidades
└── public/                       # Archivos públicos
    └── images/
        ├── luckfeer-logo.jpg     # Logo de la empresa
        └── productos/            # Imágenes de productos
```

## Roles del Sistema

| Rol | Acceso |
|-----|--------|
| **Administrador** | Acceso completo a todos los módulos |
| **Vendedor** | Dashboard, Productos, Clientes, Ventas |
| **Cajero** | Dashboard, Facturación Rápida |

## Credenciales de Prueba

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| admin | admin123 | Administrador |
| vendedor | vendedor123 | Vendedor |
| cajero | cajero123 | Cajero |

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
http://localhost:3000
```

## Base de Datos

Los scripts SQL se encuentran en la carpeta `base-de-datos/`:

1. Ejecutar `esquema.sql` para crear las tablas
2. Ejecutar `datos-prueba.sql` para insertar datos de ejemplo
3. Ejecutar `vistas-procedimientos.sql` para crear vistas y procedimientos

## Tecnologías

- **Frontend**: Next.js 14, React 18, TypeScript
- **Estilos**: Tailwind CSS, shadcn/ui
- **Gráficos**: Recharts
- **Iconos**: Lucide React

## Características

- Sistema de autenticación con roles
- Gestión de productos con imágenes
- Gestión de clientes
- Sistema de ventas
- Facturación rápida para cajeros
- Reportes y estadísticas con gráficos
- Exportar facturas a PDF/Excel
- Diseño responsive
- Tema oscuro con colores azul marino y naranja
