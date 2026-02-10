# LuckFeer Database Setup Guide

Este documento explica cómo configurar la base de datos completa para el sistema LuckFeer.

## Requisitos Previos

- MySQL 8.0+ o MariaDB 10.5+
- Acceso a phpMyAdmin, MySQL Workbench, o terminal MySQL

## Archivos SQL Incluidos

1. **schema.sql** - Estructura completa de las 8 tablas con índices y relaciones
2. **seed_data.sql** - Datos de prueba para todas las tablas
3. **views_and_procedures.sql** - Vistas y procedimientos almacenados útiles

## Instalación Paso a Paso

### Opción 1: Terminal MySQL

\`\`\`bash
# 1. Crear la base de datos
mysql -u root -p -e "CREATE DATABASE luckfeer CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 2. Importar el schema
mysql -u root -p luckfeer < schema.sql

# 3. Importar datos de prueba
mysql -u root -p luckfeer < seed_data.sql

# 4. Importar vistas y procedimientos
mysql -u root -p luckfeer < views_and_procedures.sql
\`\`\`

### Opción 2: phpMyAdmin

1. Accede a phpMyAdmin
2. Crea una nueva base de datos llamada `luckfeer`
   - Collation: `utf8mb4_unicode_ci`
3. Selecciona la base de datos `luckfeer`
4. Ve a la pestaña "Importar"
5. Importa los archivos en este orden:
   - `schema.sql`
   - `seed_data.sql`
   - `views_and_procedures.sql`

### Opción 3: MySQL Workbench

1. Abre MySQL Workbench
2. Conecta a tu servidor MySQL
3. Ejecuta: `CREATE DATABASE luckfeer CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
4. Abre cada archivo SQL y ejecútalo en orden:
   - `schema.sql`
   - `seed_data.sql`
   - `views_and_procedures.sql`

## Configuración de Conexión

### Para Laravel (.env)

\`\`\`env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=luckfeer
DB_USERNAME=tu_usuario
DB_PASSWORD=tu_contraseña
\`\`\`

### Para Next.js (Usar con Prisma o conexión directa)

\`\`\`env
DATABASE_URL="mysql://usuario:contraseña@localhost:3306/luckfeer"
\`\`\`

## Estructura de Tablas

### 1. users
- Usuarios del sistema con roles (admin, vendedor, cajero)
- Password: `password123` para todos los usuarios de prueba

### 2. categories
- 8 categorías de productos predefinidas con colores

### 3. suppliers
- 5 proveedores de ejemplo con información de contacto

### 4. products
- 32 productos distribuidos en todas las categorías
- Incluye precios, costos, stock y niveles mínimos

### 5. customers
- 8 clientes (4 regulares, 4 VIP)
- Con historial de compras

### 6. sales
- 12 ventas de ejemplo con diferentes fechas
- Métodos de pago variados

### 7. sale_items
- Detalles de productos vendidos en cada transacción

### 8. activity_logs
- Registro de actividades del sistema

## Vistas Disponibles

### low_stock_products
Productos por debajo del stock mínimo

\`\`\`sql
SELECT * FROM low_stock_products;
\`\`\`

### sales_summary_today
Resumen de ventas del día actual

\`\`\`sql
SELECT * FROM sales_summary_today;
\`\`\`

### top_selling_products
Top 10 productos más vendidos

\`\`\`sql
SELECT * FROM top_selling_products;
\`\`\`

### customer_purchase_summary
Estadísticas de compras por cliente

\`\`\`sql
SELECT * FROM customer_purchase_summary;
\`\`\`

## Procedimiento Almacenado

### process_sale
Procesa una venta completa con actualización de stock

\`\`\`sql
-- Ejemplo de uso:
CALL process_sale(
    1,  -- customer_id
    2,  -- user_id
    'cash',  -- payment_method
    '[{"product_id": 1, "quantity": 5}, {"product_id": 2, "quantity": 3}]'  -- sale_items JSON
);
\`\`\`

## Credenciales de Prueba

### Usuarios del Sistema

| Email | Password | Rol |
|-------|----------|-----|
| admin@luckfeer.com | password123 | admin |
| juan.perez@luckfeer.com | password123 | vendedor |
| maria.garcia@luckfeer.com | password123 | cajero |
| carlos.rodriguez@luckfeer.com | password123 | vendedor |

## Verificación de Instalación

Ejecuta estas consultas para verificar que todo está correcto:

\`\`\`sql
-- Verificar tablas creadas
SHOW TABLES;

-- Verificar cantidad de registros
SELECT 
    'users' as tabla, COUNT(*) as registros FROM users
UNION ALL
SELECT 'categories', COUNT(*) FROM categories
UNION ALL
SELECT 'suppliers', COUNT(*) FROM suppliers
UNION ALL
SELECT 'products', COUNT(*) FROM products
UNION ALL
SELECT 'customers', COUNT(*) FROM customers
UNION ALL
SELECT 'sales', COUNT(*) FROM sales
UNION ALL
SELECT 'sale_items', COUNT(*) FROM sale_items
UNION ALL
SELECT 'activity_logs', COUNT(*) FROM activity_logs;
\`\`\`

**Resultado esperado:**
- users: 4
- categories: 8
- suppliers: 5
- products: 32
- customers: 8
- sales: 12
- sale_items: 24+
- activity_logs: 8

## Mantenimiento

### Resetear datos de prueba

\`\`\`sql
-- Eliminar todos los datos (mantiene estructura)
TRUNCATE activity_logs;
TRUNCATE sale_items;
TRUNCATE sales;
TRUNCATE products;
TRUNCATE customers;
TRUNCATE suppliers;
TRUNCATE categories;
TRUNCATE users;

-- Luego reimportar seed_data.sql
\`\`\`

### Backup de la base de datos

\`\`\`bash
mysqldump -u root -p luckfeer > luckfeer_backup_$(date +%Y%m%d).sql
\`\`\`

## Soporte

Para problemas con la base de datos:
1. Verifica que MySQL esté corriendo
2. Confirma permisos del usuario
3. Revisa los logs de MySQL
4. Asegúrate de usar utf8mb4 para soporte completo de caracteres

## Notas Importantes

- Las contraseñas están hasheadas con bcrypt
- El IVA está configurado al 12%
- Todos los precios en USD
- Las fechas usan el timezone del servidor MySQL
