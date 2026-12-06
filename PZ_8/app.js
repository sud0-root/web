

const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let plants = [
  {
    id: 1,
    name: "Монстера",
    price: 2490,
    category: "Комнатные",
    description: "Резные листья, неприхотливая"
  },
  {
    id: 2,
    name: "Фикус лирата",
    price: 3190,
    category: "Комнатные",
    description: "Крупные скульптурные листья"
  },
  {
    id: 3,
    name: "Сансевиерия",
    price: 1290,
    category: "Комнатные",
    description: "Переживёт почти всё: редкий полив и тень"
  },
  {
    id: 4,
    name: "Эхинокактус",
    price: 990,
    category: "Суккуленты",
    description: "Компактный любитель солнца"
  },
  {
    id: 5,
    name: "Спатифиллум",
    price: 1990,
    category: "Цветущие",
    description: "Цветёт почти круглый год, очищает воздух"
  }
];

app.get("/plants", (req, res) => {
  const { category } = req.query;
  let result = plants;
  if (category) {
    result = plants.filter(p =>
      p.category.toLowerCase() === category.toLowerCase()
    );
  }
  res.status(200).json(result);
});

app.get("/plants/:id", (req, res) => {
  const id = Number(req.params.id);
  const plant = plants.find(p => p.id === id);

  if (!plant) {
    return res.status(404).json({
      message: "Растение не найдено"
    });
  }

  res.status(200).json(plant);
});

app.post("/plants", (req, res) => {
  const { name, price, category, description } = req.body;

  // Валидация обязательных полей
  if (!name || !price || !category) {
    return res.status(400).json({
      message: "Необходимо заполнить все обязательные поля: name, price, category"
    });
  }

  const newPlant = {
    id: Date.now(), // простой уникальный ID
    name,
    price: Number(price),
    category,
    description: description || ""
  };

  plants.push(newPlant);
  res.status(201).json(newPlant);
});

app.put("/plants/:id", (req, res) => {
  const id = Number(req.params.id);
  const plant = plants.find(p => p.id === id);

  if (!plant) {
    return res.status(404).json({
      message: "Растение не найдено"
    });
  }

  const { name, price, category, description } = req.body;

  plant.name = name ?? plant.name;
  plant.price = price !== undefined ? Number(price) : plant.price;
  plant.category = category ?? plant.category;
  plant.description = description ?? plant.description;

  res.status(200).json(plant);
});

app.delete("/plants/:id", (req, res) => {
  const id = Number(req.params.id);
  const plant = plants.find(p => p.id === id);

  if (!plant) {
    return res.status(404).json({
      message: "Растение не найдено"
    });
  }

  plants = plants.filter(p => p.id !== id);

  res.status(200).json({
    message: "Растение успешно удалено"
  });
});

app.get("/plants/search", (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({
      message: "Параметр name обязателен"
    });
  }

  const result = plants.filter(p =>
    p.name.toLowerCase().includes(name.toLowerCase())
  );

  res.status(200).json(result);
});

app.listen(PORT, () => {
  console.log(`REST API запущен: http://localhost:${PORT}`);
  console.log("Доступные маршруты:");
  console.log("  GET    /plants");
  console.log("  GET    /plants/:id");
  console.log("  POST   /plants");
  console.log("  PUT    /plants/:id");
  console.log("  DELETE /plants/:id");
  console.log("  GET    /plants/search?name=...");
  console.log("  GET    /plants?category=...");
});
