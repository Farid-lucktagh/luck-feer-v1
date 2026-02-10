-- =============================================
-- LuckFeer - Useful Views and Stored Procedures
-- =============================================

-- =============================================
-- VIEW: low_stock_products
-- Description: Products below minimum stock level
-- =============================================
CREATE OR REPLACE VIEW low_stock_products AS
SELECT 
    p.id,
    p.name,
    p.sku,
    c.name as category_name,
    s.name as supplier_name,
    p.stock_quantity,
    p.min_stock_level,
    (p.min_stock_level - p.stock_quantity) as units_needed,
    p.price
FROM products p
JOIN categories c ON p.category_id = c.id
JOIN suppliers s ON p.supplier_id = s.id
WHERE p.stock_quantity < p.min_stock_level
    AND p.status = 'active'
ORDER BY (p.min_stock_level - p.stock_quantity) DESC;

-- =============================================
-- VIEW: sales_summary_today
-- Description: Today's sales summary
-- =============================================
CREATE OR REPLACE VIEW sales_summary_today AS
SELECT 
    COUNT(*) as total_sales,
    SUM(total_amount) as total_revenue,
    SUM(tax_amount) as total_tax,
    AVG(total_amount) as average_sale
FROM sales
WHERE DATE(created_at) = CURDATE()
    AND status = 'completed';

-- =============================================
-- VIEW: top_selling_products
-- Description: Best selling products by quantity
-- =============================================
CREATE OR REPLACE VIEW top_selling_products AS
SELECT 
    p.id,
    p.name,
    p.sku,
    c.name as category_name,
    SUM(si.quantity) as total_sold,
    SUM(si.total_price) as total_revenue,
    COUNT(DISTINCT si.sale_id) as times_sold
FROM products p
JOIN sale_items si ON p.id = si.product_id
JOIN sales s ON si.sale_id = s.id
JOIN categories c ON p.category_id = c.id
WHERE s.status = 'completed'
GROUP BY p.id, p.name, p.sku, c.name
ORDER BY total_sold DESC
LIMIT 10;

-- =============================================
-- VIEW: customer_purchase_summary
-- Description: Customer purchase statistics
-- =============================================
CREATE OR REPLACE VIEW customer_purchase_summary AS
SELECT 
    c.id,
    c.name,
    c.document_number,
    c.customer_type,
    COUNT(s.id) as total_orders,
    SUM(s.total_amount) as total_spent,
    AVG(s.total_amount) as average_order_value,
    MAX(s.created_at) as last_purchase_date
FROM customers c
LEFT JOIN sales s ON c.id = s.customer_id AND s.status = 'completed'
WHERE c.status = 'active'
GROUP BY c.id, c.name, c.document_number, c.customer_type
ORDER BY total_spent DESC;

-- =============================================
-- STORED PROCEDURE: process_sale
-- Description: Complete sale transaction with stock update
-- =============================================
DELIMITER $$

CREATE PROCEDURE process_sale(
    IN p_customer_id BIGINT,
    IN p_user_id BIGINT,
    IN p_payment_method VARCHAR(20),
    IN p_sale_items JSON
)
BEGIN
    DECLARE v_sale_id BIGINT;
    DECLARE v_subtotal DECIMAL(10,2) DEFAULT 0;
    DECLARE v_tax_amount DECIMAL(10,2) DEFAULT 0;
    DECLARE v_total_amount DECIMAL(10,2) DEFAULT 0;
    DECLARE v_item_index INT DEFAULT 0;
    DECLARE v_item_count INT;
    DECLARE v_product_id BIGINT;
    DECLARE v_quantity INT;
    DECLARE v_unit_price DECIMAL(10,2);
    DECLARE v_total_price DECIMAL(10,2);
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Error processing sale';
    END;
    
    START TRANSACTION;
    
    -- Get item count
    SET v_item_count = JSON_LENGTH(p_sale_items);
    
    -- Calculate totals
    WHILE v_item_index < v_item_count DO
        SET v_product_id = JSON_EXTRACT(p_sale_items, CONCAT('$[', v_item_index, '].product_id'));
        SET v_quantity = JSON_EXTRACT(p_sale_items, CONCAT('$[', v_item_index, '].quantity'));
        
        -- Get product price
        SELECT price INTO v_unit_price FROM products WHERE id = v_product_id;
        SET v_total_price = v_unit_price * v_quantity;
        SET v_subtotal = v_subtotal + v_total_price;
        
        SET v_item_index = v_item_index + 1;
    END WHILE;
    
    -- Calculate tax (12% IVA)
    SET v_tax_amount = v_subtotal * 0.12;
    SET v_total_amount = v_subtotal + v_tax_amount;
    
    -- Create sale
    INSERT INTO sales (customer_id, user_id, subtotal, tax_amount, total_amount, payment_method, status)
    VALUES (p_customer_id, p_user_id, v_subtotal, v_tax_amount, v_total_amount, p_payment_method, 'completed');
    
    SET v_sale_id = LAST_INSERT_ID();
    
    -- Insert sale items and update stock
    SET v_item_index = 0;
    WHILE v_item_index < v_item_count DO
        SET v_product_id = JSON_EXTRACT(p_sale_items, CONCAT('$[', v_item_index, '].product_id'));
        SET v_quantity = JSON_EXTRACT(p_sale_items, CONCAT('$[', v_item_index, '].quantity'));
        
        SELECT price INTO v_unit_price FROM products WHERE id = v_product_id;
        SET v_total_price = v_unit_price * v_quantity;
        
        -- Insert sale item
        INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, total_price)
        VALUES (v_sale_id, v_product_id, v_quantity, v_unit_price, v_total_price);
        
        -- Update product stock
        UPDATE products 
        SET stock_quantity = stock_quantity - v_quantity 
        WHERE id = v_product_id;
        
        SET v_item_index = v_item_index + 1;
    END WHILE;
    
    -- Update customer total purchases
    UPDATE customers 
    SET total_purchases = total_purchases + v_total_amount 
    WHERE id = p_customer_id;
    
    -- Log activity
    INSERT INTO activity_logs (user_id, action, description)
    VALUES (p_user_id, 'sale_created', CONCAT('Nueva venta #', v_sale_id, ' por $', v_total_amount));
    
    COMMIT;
    
    SELECT v_sale_id as sale_id, v_total_amount as total_amount;
END$$

DELIMITER ;
