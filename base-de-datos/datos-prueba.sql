-- =============================================
-- LuckFeer - Hardware Store Management System
-- Sample Data (Seeders)
-- =============================================

-- =============================================
-- SEED: users
-- Description: Create sample users with different roles
-- Password: 'password123' (should be hashed in production)
-- =============================================
INSERT INTO users (name, email, password, role, status) VALUES
('Admin LuckFeer', 'admin@luckfeer.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'active'),
('Juan Pérez', 'juan.perez@luckfeer.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'vendedor', 'active'),
('María García', 'maria.garcia@luckfeer.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'cajero', 'active'),
('Carlos Rodríguez', 'carlos.rodriguez@luckfeer.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'vendedor', 'active');

-- =============================================
-- SEED: categories
-- Description: Hardware store product categories
-- =============================================
INSERT INTO categories (name, description, color, status) VALUES
('Herramientas Manuales', 'Martillos, destornilladores, llaves, alicates y más', '#3B82F6', 'active'),
('Herramientas Eléctricas', 'Taladros, sierras, lijadoras y equipos eléctricos', '#F97316', 'active'),
('Materiales de Construcción', 'Cemento, arena, bloques y materiales básicos', '#10B981', 'active'),
('Pintura y Acabados', 'Pinturas, brochas, rodillos y acabados', '#8B5CF6', 'active'),
('Plomería', 'Tubos, conexiones, grifos y accesorios', '#06B6D4', 'active'),
('Electricidad', 'Cables, interruptores, enchufes y material eléctrico', '#EAB308', 'active'),
('Ferretería General', 'Tornillos, clavos, bisagras y herrajes', '#6B7280', 'active'),
('Jardinería', 'Herramientas de jardín, mangueras y accesorios', '#22C55E', 'active');

-- =============================================
-- SEED: suppliers
-- Description: Sample suppliers for the hardware store
-- =============================================
INSERT INTO suppliers (name, contact_person, phone, email, address, status) VALUES
('Distribuidora Nacional S.A.', 'Pedro Martínez', '0998765432', 'ventas@disnacional.com', 'Av. Principal 123, Quito', 'active'),
('Herramientas del Pacífico', 'Ana López', '0987654321', 'info@herrapacifico.com', 'Calle Comercio 456, Guayaquil', 'active'),
('Importadora Tools Ecuador', 'Luis Sánchez', '0976543210', 'pedidos@toolsec.com', 'Parque Industrial, Cuenca', 'active'),
('Materiales Andinos', 'Carmen Flores', '0965432109', 'ventas@matandinos.com', 'Sector Norte, Quito', 'active'),
('Pinturama S.A.', 'Roberto Díaz', '0954321098', 'contacto@pinturama.com', 'Av. Americas, Quito', 'active');

-- =============================================
-- SEED: products
-- Description: Sample hardware products
-- =============================================
INSERT INTO products (name, description, category_id, supplier_id, sku, price, cost, stock_quantity, min_stock_level, status) VALUES
-- Herramientas Manuales
('Martillo de Garra 16oz', 'Martillo con garra para carpintería', 1, 1, 'HER-MAR-001', 12.50, 8.00, 45, 10, 'active'),
('Destornillador Plano 6"', 'Destornillador plano profesional', 1, 1, 'HER-DES-001', 3.50, 2.00, 120, 20, 'active'),
('Juego de Llaves Allen', 'Set de 9 llaves hexagonales', 1, 2, 'HER-LLA-001', 8.75, 5.50, 35, 15, 'active'),
('Alicate Universal 8"', 'Alicate multiuso para electricistas', 1, 2, 'HER-ALI-001', 9.99, 6.50, 28, 10, 'active'),

-- Herramientas Eléctricas
('Taladro Percutor 650W', 'Taladro con percusión para concreto', 2, 3, 'HER-TAL-001', 89.99, 60.00, 15, 5, 'active'),
('Sierra Circular 7 1/4"', 'Sierra circular para madera', 2, 3, 'HER-SIE-001', 125.00, 85.00, 8, 3, 'active'),
('Lijadora Orbital', 'Lijadora eléctrica orbital 250W', 2, 3, 'HER-LIJ-001', 45.50, 30.00, 12, 5, 'active'),
('Esmeril Angular 4 1/2"', 'Amoladora angular 750W', 2, 2, 'HER-ESM-001', 65.00, 42.00, 10, 5, 'active'),

-- Materiales de Construcción
('Cemento Gris 50kg', 'Cemento portland tipo I', 3, 4, 'MAT-CEM-001', 7.80, 6.20, 250, 50, 'active'),
('Arena de Río m³', 'Arena lavada para construcción', 3, 4, 'MAT-ARE-001', 25.00, 18.00, 80, 20, 'active'),
('Bloque de 15cm', 'Bloque de hormigón estándar', 3, 4, 'MAT-BLO-001', 0.45, 0.30, 5000, 500, 'active'),
('Varilla de Hierro 12mm', 'Varilla corrugada 6 metros', 3, 4, 'MAT-VAR-001', 8.50, 6.00, 180, 50, 'active'),

-- Pintura y Acabados
('Pintura Látex Blanco 4L', 'Pintura latex interior/exterior', 4, 5, 'PIN-LAT-001', 22.50, 15.00, 65, 15, 'active'),
('Esmalte Sintético Negro 1L', 'Esmalte brillante para metal', 4, 5, 'PIN-ESM-001', 12.00, 8.00, 45, 10, 'active'),
('Brocha 3 Pulgadas', 'Brocha profesional para pintura', 4, 5, 'PIN-BRO-001', 4.50, 2.80, 90, 20, 'active'),
('Rodillo con Bandeja', 'Kit de rodillo 9" con bandeja', 4, 5, 'PIN-ROD-001', 6.75, 4.20, 55, 15, 'active'),

-- Plomería
('Tubo PVC 1/2" x 3m', 'Tubo presión agua fría', 5, 1, 'PLO-TUB-001', 3.20, 2.10, 200, 40, 'active'),
('Codo PVC 1/2" 90°', 'Conexión codo agua fría', 5, 1, 'PLO-COD-001', 0.35, 0.20, 450, 100, 'active'),
('Grifo Lavamanos Cromado', 'Grifo mezclador cromado', 5, 2, 'PLO-GRI-001', 28.50, 18.00, 25, 8, 'active'),
('Sifón Flexible Universal', 'Sifón para lavabo extensible', 5, 2, 'PLO-SIF-001', 5.80, 3.50, 40, 10, 'active'),

-- Electricidad
('Cable Gemelo 2x12 AWG', 'Cable eléctrico por metro', 6, 3, 'ELE-CAB-001', 1.85, 1.20, 800, 200, 'active'),
('Interruptor Simple', 'Interruptor conmutador simple', 6, 3, 'ELE-INT-001', 2.50, 1.50, 150, 30, 'active'),
('Tomacorriente Doble', 'Tomacorriente polarizado 110V', 6, 3, 'ELE-TOM-001', 3.20, 2.00, 120, 25, 'active'),
('Breaker 20A Monofásico', 'Interruptor termomagnético', 6, 3, 'ELE-BRE-001', 8.90, 5.80, 60, 15, 'active'),

-- Ferretería General
('Tornillos Madera 1" x100', 'Caja de tornillos para madera', 7, 1, 'FER-TOR-001', 2.80, 1.80, 200, 40, 'active'),
('Clavos 2" x1kg', 'Clavos de construcción', 7, 1, 'FER-CLA-001', 1.90, 1.20, 180, 35, 'active'),
('Bisagra 3" Cromada', 'Par de bisagras para puerta', 7, 1, 'FER-BIS-001', 4.50, 2.80, 95, 20, 'active'),
('Candado 40mm', 'Candado de seguridad con llaves', 7, 2, 'FER-CAN-001', 6.50, 4.20, 70, 15, 'active'),

-- Jardinería
('Pala Jardinera Mango Largo', 'Pala para jardín con mango madera', 8, 1, 'JAR-PAL-001', 15.50, 10.00, 30, 8, 'active'),
('Rastrillo Metálico', 'Rastrillo 14 dientes reforzado', 8, 1, 'JAR-RAS-001', 12.00, 8.00, 25, 8, 'active'),
('Manguera 1/2" x 15m', 'Manguera para jardín reforzada', 8, 2, 'JAR-MAN-001', 18.50, 12.00, 35, 10, 'active'),
('Tijera de Podar 8"', 'Tijera profesional para jardinería', 8, 2, 'JAR-TIJ-001', 14.75, 9.50, 20, 8, 'active');

-- =============================================
-- SEED: customers
-- Description: Sample customers
-- =============================================
INSERT INTO customers (name, document_type, document_number, phone, email, address, customer_type, total_purchases, status) VALUES
('Constructora Pérez S.A.', 'ruc', '1792345678001', '0998765432', 'ventas@constperez.com', 'Av. República 456, Quito', 'vip', 15280.50, 'active'),
('María Fernanda Torres', 'cedula', '1712345678', '0987654321', 'mf.torres@email.com', 'Calle Los Álamos 789, Quito', 'regular', 340.25, 'active'),
('Jorge Luis Mendoza', 'cedula', '1723456789', '0976543210', 'jl.mendoza@email.com', 'Av. Principal 234, Quito', 'regular', 892.75, 'active'),
('Edificaciones Modernas', 'ruc', '1793456789001', '0965432109', 'info@edifmodernas.com', 'Sector Norte, Quito', 'vip', 28450.00, 'active'),
('Andrea Salazar', 'cedula', '1734567890', '0954321098', 'a.salazar@email.com', 'Calle 10 de Agosto 567, Quito', 'regular', 156.80, 'active'),
('Carlos Ramírez', 'cedula', '1745678901', '0943210987', 'c.ramirez@email.com', 'Av. Amazonas 890, Quito', 'regular', 678.90, 'active'),
('Inmobiliaria del Valle', 'ruc', '1794567890001', '0932109876', 'contacto@inmovalle.com', 'Plaza Central, Quito', 'vip', 45670.25, 'active'),
('Patricia Núñez', 'cedula', '1756789012', '0921098765', 'p.nunez@email.com', 'Barrio La Floresta, Quito', 'regular', 234.50, 'active');

-- =============================================
-- SEED: sales
-- Description: Sample sales transactions
-- =============================================
INSERT INTO sales (customer_id, user_id, subtotal, tax_amount, total_amount, payment_method, status, created_at) VALUES
-- Sales from today
(1, 2, 450.00, 54.00, 504.00, 'transfer', 'completed', NOW()),
(3, 2, 125.50, 15.06, 140.56, 'cash', 'completed', NOW()),
(2, 3, 89.75, 10.77, 100.52, 'card', 'completed', NOW()),

-- Sales from yesterday
(4, 2, 1250.00, 150.00, 1400.00, 'transfer', 'completed', DATE_SUB(NOW(), INTERVAL 1 DAY)),
(5, 3, 67.80, 8.14, 75.94, 'cash', 'completed', DATE_SUB(NOW(), INTERVAL 1 DAY)),
(6, 2, 234.50, 28.14, 262.64, 'card', 'completed', DATE_SUB(NOW(), INTERVAL 1 DAY)),

-- Sales from 2 days ago
(7, 2, 3450.00, 414.00, 3864.00, 'transfer', 'completed', DATE_SUB(NOW(), INTERVAL 2 DAY)),
(8, 3, 156.25, 18.75, 175.00, 'cash', 'completed', DATE_SUB(NOW(), INTERVAL 2 DAY)),
(1, 2, 890.00, 106.80, 996.80, 'transfer', 'completed', DATE_SUB(NOW(), INTERVAL 2 DAY)),

-- Sales from last week
(2, 3, 345.60, 41.47, 387.07, 'card', 'completed', DATE_SUB(NOW(), INTERVAL 7 DAY)),
(3, 2, 567.80, 68.14, 635.94, 'cash', 'completed', DATE_SUB(NOW(), INTERVAL 7 DAY)),
(4, 2, 2100.00, 252.00, 2352.00, 'transfer', 'completed', DATE_SUB(NOW(), INTERVAL 7 DAY));

-- =============================================
-- SEED: sale_items
-- Description: Items for each sale
-- =============================================
INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, total_price) VALUES
-- Sale 1
(1, 1, 5, 12.50, 62.50),
(1, 5, 2, 89.99, 179.98),
(1, 13, 10, 22.50, 225.00),

-- Sale 2
(2, 2, 10, 3.50, 35.00),
(2, 3, 3, 8.75, 26.25),
(2, 23, 8, 2.80, 22.40),

-- Sale 3
(3, 15, 2, 3.20, 6.40),
(3, 16, 15, 0.35, 5.25),
(3, 19, 5, 1.85, 9.25),

-- Sale 4
(4, 9, 50, 7.80, 390.00),
(4, 11, 100, 0.45, 45.00),
(4, 12, 30, 8.50, 255.00),

-- Sale 5
(5, 25, 20, 2.80, 56.00),
(5, 26, 5, 1.90, 9.50),

-- Sale 6
(6, 17, 3, 28.50, 85.50),
(6, 18, 8, 5.80, 46.40),
(6, 22, 15, 8.90, 133.50),

-- Sale 7
(7, 6, 10, 125.00, 1250.00),
(7, 7, 15, 45.50, 682.50),
(7, 8, 20, 65.00, 1300.00),

-- Sale 8
(8, 29, 3, 15.50, 46.50),
(8, 30, 2, 12.00, 24.00),
(8, 31, 4, 18.50, 74.00),

-- Sale 9
(9, 5, 5, 89.99, 449.95),
(9, 13, 8, 22.50, 180.00),
(9, 14, 10, 12.00, 120.00),

-- Sale 10
(10, 19, 50, 1.85, 92.50),
(10, 20, 30, 2.50, 75.00),
(10, 21, 25, 3.20, 80.00),

-- Sale 11
(11, 1, 15, 12.50, 187.50),
(11, 4, 10, 9.99, 99.90),
(11, 27, 25, 4.50, 112.50),

-- Sale 12
(12, 9, 100, 7.80, 780.00),
(12, 10, 50, 25.00, 1250.00);

-- =============================================
-- SEED: activity_logs
-- Description: Sample activity logs
-- =============================================
INSERT INTO activity_logs (user_id, action, description, created_at) VALUES
(2, 'sale_created', 'Nueva venta registrada #1 por $504.00', NOW()),
(2, 'sale_created', 'Nueva venta registrada #2 por $140.56', NOW()),
(3, 'sale_created', 'Nueva venta registrada #3 por $100.52', NOW()),
(1, 'user_created', 'Nuevo usuario creado: Carlos Rodríguez', DATE_SUB(NOW(), INTERVAL 1 DAY)),
(2, 'product_updated', 'Stock actualizado para Taladro Percutor 650W', DATE_SUB(NOW(), INTERVAL 1 DAY)),
(1, 'category_created', 'Nueva categoría creada: Jardinería', DATE_SUB(NOW(), INTERVAL 2 DAY)),
(2, 'customer_created', 'Nuevo cliente registrado: Patricia Núñez', DATE_SUB(NOW(), INTERVAL 3 DAY)),
(3, 'sale_created', 'Nueva venta registrada #4 por $1400.00', DATE_SUB(NOW(), INTERVAL 3 DAY));

-- Update customer total_purchases based on completed sales
UPDATE customers c
SET total_purchases = (
    SELECT COALESCE(SUM(s.total_amount), 0)
    FROM sales s
    WHERE s.customer_id = c.id AND s.status = 'completed'
);
