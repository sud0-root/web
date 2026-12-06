
-- SQL-запросы

-- Запросы выполняются по базе данных green_home, спроектированной
-- в практической работе №4. Реализовано 15 запросов различной
-- сложности: от простых выборок до JOIN, агрегатных функций,
-- подзапросов и изменения данных.
--

-- через run_queries.js (node run_queries.js).

USE green_home;

SELECT * FROM products;

SELECT id, name, price
FROM products
WHERE price > 2000;

SELECT id, name, email
FROM users
WHERE email = '[EMAIL_4]';

SELECT *
FROM orders
ORDER BY order_date DESC
LIMIT 10;

SELECT COUNT(*) AS total_products
FROM products;

SELECT id, order_date, status, total
FROM orders
WHERE user_id = 1;

SELECT p.name AS product, c.name AS category
FROM products p
JOIN categories c ON p.category_id = c.id;

SELECT o.id, o.order_date, u.name, u.email
FROM orders o
JOIN users u ON o.user_id = u.id;

UPDATE products
SET price = 1300
WHERE id = 3;

DELETE FROM users WHERE id = 4;

-- связующую таблицу order_items — связь «многие ко многим»)
SELECT o.id AS order_id, p.name AS product, oi.quantity, oi.price,
       (oi.quantity * oi.price) AS line_total
FROM order_items oi
JOIN orders o ON oi.order_id = o.id
JOIN products p ON oi.product_id = p.id;

SELECT o.id AS order_id, u.name AS customer,
       SUM(oi.quantity * oi.price) AS order_total
FROM orders o
JOIN users u ON o.user_id = u.id
JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.id, u.name;

SELECT p.id, p.name
FROM products p
LEFT JOIN order_items oi ON oi.product_id = p.id
WHERE oi.id IS NULL;

SELECT c.name AS category, COUNT(p.id) AS count,
       ROUND(AVG(p.price), 2) AS avg_price
FROM categories c
LEFT JOIN products p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY avg_price DESC;

-- на складе (подзапрос + сортировка + LIMIT)
SELECT p.name, p.price, p.stock,
       (SELECT category_id FROM products WHERE id = p.id) AS category_ref
FROM products p
ORDER BY p.price DESC
LIMIT 3;
