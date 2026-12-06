

const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

const DB_CONFIG = {
  host: "127.0.0.1",
  port: 3307,
  user: "root",
  password: ""
};

const DIR = __dirname;

function splitStatements(sql) {
  return sql
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function printTable(label, rows) {
  console.log(`\n${"=".repeat(70)}`);
  console.log(`Результат: ${label}`);
  console.log(`${"=".repeat(70)}`);
  if (!Array.isArray(rows)) {
    console.log(JSON.stringify(rows));
    return;
  }
  if (rows.length === 0) {
    console.log("(строк не найдено)");
    return;
  }
  const cols = Object.keys(rows[0]);
  const widths = {};
  for (const col of cols) {
    widths[col] = Math.max(
      col.length,
      ...rows.map((r) => String(r[col] == null ? "NULL" : r[col]).length)
    );
  }
  const line = cols.map((c) => "-".repeat(widths[c] + 2)).join("+");
  const fmt = (r) =>
    cols.map((c) => String(r[c] == null ? "NULL" : r[c]).padEnd(widths[c])).join(" | ");
  console.log("+" + line + "+");
  console.log("| " + cols.map((c) => c.padEnd(widths[c])).join(" | ") + " |");
  console.log("+" + line + "+");
  for (const r of rows) console.log("| " + fmt(r) + " |");
  console.log("+" + line + "+");
}

(async () => {
  const connection = await mysql.createConnection(DB_CONFIG);

  try {

    console.log("Создание базы green_home (схема + данные)...");
    const schema = fs.readFileSync(path.join(DIR, "schema.sql"), "utf8");
    const seed = fs.readFileSync(path.join(DIR, "seed.sql"), "utf8");
    for (const stmt of splitStatements(schema)) {
      await connection.query(stmt);
    }
    for (const stmt of splitStatements(seed)) {
      await connection.query(stmt);
    }
    console.log("База данных готова.");

    const queriesFile = fs.readFileSync(path.join(DIR, "queries.sql"), "utf8");

    // Находим блок «USE green_home;» и пропускаем его, оставляем остальные
    const body = queriesFile.replace(/USE\s+green_home\s*;/i, "");
    const statements = splitStatements(body);

    let number = 0;
    for (const stmt of statements) {
      number += 1;
      // Первая непустая строка запроса без комментариев — для подписи
      const label =
        stmt
          .split("\n")
          .map((line) => line.trim())
          .find((line) => line && !line.startsWith("--")) || "запрос";
      console.log(`\n>>> Запрос ${number}: ${label}`);

      const [rows] = await connection.query(stmt);
      if (Array.isArray(rows)) printTable(`запрос ${number}`, rows);
      else console.log("Запрос выполнен.");
    }
    console.log(`\nВыполнено запросов: ${number}`);
  } finally {
    await connection.end();
  }
})().catch((error) => {
  console.error("Ошибка выполнения:", error.message);
  process.exit(1);
});
