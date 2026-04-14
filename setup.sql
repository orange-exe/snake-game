-- Snake Game Database Setup
-- Run this in phpMyAdmin SQL tab
-- Created for college project

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS snake_game_db;

USE snake_game_db;

-- Step 2: Users table (for login/register)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    score INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 3: Game state table (for fake multiplayer)
CREATE TABLE IF NOT EXISTS game_state (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    x INT DEFAULT 400,
    y INT DEFAULT 300,
    score INT DEFAULT 0,
    size INT DEFAULT 15,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Optional: Add some test data to see multiplayer
-- INSERT INTO users (username, password, score) VALUES ('testplayer', MD5('password123'), 50);
-- INSERT INTO game_state (username, x, y, score, size, updated_at) VALUES ('testplayer', 200, 150, 50, 20, NOW());