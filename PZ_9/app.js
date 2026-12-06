

const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());

app.get("/games", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM games");
    res.json(rows);
  } catch (err) {
    console.error("Ошибка запроса /games:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/games/rpg", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM games WHERE genre = 'RPG'"
    );
    res.json(rows);
  } catch (err) {
    console.error("Ошибка запроса /games/rpg:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
  console.log(`  GET /games       — все игры`);
  console.log(`  GET /games/rpg   — только RPG`);
});
