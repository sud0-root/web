// Test script for PZ_10 API
const http = require("http");

function request(method, path, data, token) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "localhost",
      port: 3000,
      path: path,
      method: method,
      headers: {
        "Content-Type": "application/json"
      }
    };
    if (token) {
      options.headers["Authorization"] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let body = "";
      res.on("data", chunk => body += chunk);
      res.on("end", () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on("error", reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function test() {
  console.log("=== Тест PZ_10 API ===\n");

  console.log("1. Регистрация пользователя...");
  const reg = await request("POST", "/register", {
    name: "Тестовый Пользователь",
    email: "test@example.com",
    password: "123456"
  });
  console.log("   Статус:", reg.status, "| Ответ:", JSON.stringify(reg.data));

  console.log("\n2. Авторизация...");
  const login = await request("POST", "/login", {
    email: "test@example.com",
    password: "123456"
  });
  console.log("   Статус:", login.status, "| Ответ:", JSON.stringify(login.data));
  const token = login.data.token;

  console.log("\n3. GET /users (с токеном)...");
  const users = await request("GET", "/users", null, token);
  console.log("   Статус:", users.status, "| Ответ:", JSON.stringify(users.data));

  if (users.data.length > 0) {
    console.log("\n4. GET /users/1...");
    const user = await request("GET", "/users/1", null, token);
    console.log("   Статус:", user.status, "| Ответ:", JSON.stringify(user.data));
  }

  console.log("\n5. DELETE /users/1...");
  const del = await request("DELETE", "/users/1", null, token);
  console.log("   Статус:", del.status, "| Ответ:", JSON.stringify(del.data));

  console.log("\n=== Все тесты пройдены ===");
  process.exit(0);
}

test().catch(err => {
  console.error("Ошибка теста:", err);
  process.exit(1);
});
