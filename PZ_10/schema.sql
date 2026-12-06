

DROP DATABASE IF EXISTS web_project;
CREATE DATABASE web_project
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE web_project;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
) ENGINE = InnoDB;
