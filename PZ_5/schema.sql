
-- Проектирование базы данных для веб-приложения

--
-- Сущности:
--   categories      – категории растений (1:M с products)
--   products        – каталог растений
--   users           – пользователи / покупатели
--   orders          – заказы (1:M с users)
--   order_items     – позиции заказа (M:M между orders и products)
--   reviews         – отзывы о растениях (M:1 с users, M:1 с products)
--

--   categories 1 : M products
--   users      1 : M orders
--   orders     1 : M order_items  (M:M orders <-> products)
--   products   1 : M order_items
--   users      1 : M reviews
--   products   1 : M reviews

DROP DATABASE IF EXISTS green_home;
CREATE DATABASE green_home
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE green_home;

-- 1. Категории растений

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,          -- название категории
    description VARCHAR(255)                    -- краткое описание
) ENGINE = InnoDB;

-- 2. Товары (растения)

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,                   -- внешний ключ к categories
    name VARCHAR(150) NOT NULL,                 -- название растения
    price DECIMAL(10, 2) NOT NULL,              -- цена в рублях
    description TEXT,                           -- описание и уход
    image VARCHAR(255),                         -- путь к изображению
    stock INT NOT NULL DEFAULT 0,               -- остаток на складе
    CONSTRAINT fk_products_category
        FOREIGN KEY (category_id) REFERENCES categories (id)
) ENGINE = InnoDB;

-- 3. Пользователи

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,                 -- ФИО или имя
    email VARCHAR(150) NOT NULL UNIQUE,         -- логин (уникальный)
    phone VARCHAR(30),
    address VARCHAR(255),                       -- адрес доставки
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB;

-- 4. Заказы

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,                       -- внешний ключ к users
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(30) NOT NULL DEFAULT 'new',  -- new / paid / shipped / done
    total DECIMAL(10, 2) NOT NULL DEFAULT 0,
    CONSTRAINT fk_orders_user
        FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE = InnoDB;

-- 5. Позиции заказа (связующая таблица для M:M orders - products)

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,                      -- внешний ключ к orders
    product_id INT NOT NULL,                    -- внешний ключ к products
    quantity INT NOT NULL DEFAULT 1,            -- количество
    price DECIMAL(10, 2) NOT NULL,              -- цена на момент покупки
    CONSTRAINT fk_items_order
        FOREIGN KEY (order_id) REFERENCES orders (id)
        ON DELETE CASCADE,
    CONSTRAINT fk_items_product
        FOREIGN KEY (product_id) REFERENCES products (id)
) ENGINE = InnoDB;

-- 6. Отзывы

CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,                    -- внешний ключ к products
    user_id INT NOT NULL,                       -- внешний ключ к users
    rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_reviews_product
        FOREIGN KEY (product_id) REFERENCES products (id)
        ON DELETE CASCADE,
    CONSTRAINT fk_reviews_user
        FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE = InnoDB;

-- categories (1) ───< (M) products
--   Одна категория содержит много товаров. Внешний ключ
--   products.category_id -> categories.id.
--
-- users (1) ───< (M) orders
--   Один пользователь оформляет много заказов. Внешний ключ
--   orders.user_id -> users.id.
--
-- orders (M) ───> (M) products через order_items
--   Один заказ содержит много товаров, один товар встречается во многих
--   заказах. Связь «многие ко многим» реализована через связующую
--   таблицу order_items с внешними ключами на orders и products.
--
-- users (1) ───< (M) reviews
--   Один пользователь оставляет много отзывов. Внешний ключ
--   reviews.user_id -> users.id.
--
-- products (1) ───< (M) reviews
--   У одного растения может быть много отзывов. Внешний ключ
--   reviews.product_id -> products.id.

