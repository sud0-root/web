
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

const DB_CONFIG = {
  host: "127.0.0.1",
  port: 3307,
  user: "root",
  password: ""
};

async function init() {
  const connection = await mysql.createConnection(DB_CONFIG);

  try {
    const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
    const statements = schema
      .split(";")
      .map(s => s.trim())
      .filter(s => s.length > 0);

    for (const stmt of statements) {
      await connection.query(stmt);
    }
    console.log("База данных games_db создана и заполнена.");
  } catch (err) {
    console.error("Ошибка инициализации:", err.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

init();
