

DROP DATABASE IF EXISTS games_db;
CREATE DATABASE games_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE games_db;

CREATE TABLE games (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    genre VARCHAR(100) NOT NULL,
    release_year INT
) ENGINE = InnoDB;

INSERT INTO games (title, genre, release_year) VALUES
    ('Minecraft', 'Sandbox', 2011),
    ('Counter-Strike 2', 'Shooter', 2023),
    ('The Witcher 3', 'RPG', 2015),
    ('Cyberpunk 2077', 'RPG', 2020),
    ('Elden Ring', 'RPG', 2022),
    ('Dota 2', 'MOBA', 2013);
