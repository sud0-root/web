

const http = require("http");

// Порт, на котором сервер принимает подключения
const PORT = 3000;

const COLLEGE = "ГБПОУ РО «РКСИ»";
const STUDENT = "Немков Даниил";
const GROUP = "ИС-43";

const server = http.createServer((request, response) => {

  if (request.url === "/") {
    response.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8"
    });

    response.end(
      "Сервер успешно работает\n" +
        `Колледж: ${COLLEGE}\n` +
        `Студент: ${STUDENT}\n` +
        `Группа: ${GROUP}`
    );

    return;
  }

  response.writeHead(404, {
    "Content-Type": "text/plain; charset=utf-8"
  });

  response.end("Страница не найдена");
});

server.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
  console.log(`Откройте в браузере: http://localhost:${PORT}`);
});
