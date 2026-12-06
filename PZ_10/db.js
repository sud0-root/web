
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "127.0.0.1",
  port: 3307,
  user: "root",
  password: "",
  database: "web_project",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

pool.getConnection()
  .then(conn => {
    console.log("Подключение к MySQL (web_project) успешно");
    conn.release();
  })
  .catch(err => {
    console.error("Ошибка подключения к MySQL:", err.message);
  });

module.exports = pool;
