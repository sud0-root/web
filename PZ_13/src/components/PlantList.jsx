

import PlantCard from "./PlantCard";

function PlantList({ plants }) {
  // Обработка данных перед отрисовкой (задание 4)
  const activePlants = plants.filter(p => p.isActive);
  const sortedPlants = [...plants].sort((a, b) => a.careLevel - b.careLevel);
  const totalCount = plants.length;
  const activeCount = activePlants.length;

  // Вывод в консоль (задание 4)
  console.log("Всего элементов:", totalCount);
  console.log("Активных элементов:", activeCount);
  console.log("Отсортированный список (по careLevel):", sortedPlants);

  return (
    <section className="plant-list">
      <div className="plant-list__grid">
        {plants.map(plant => (
          <PlantCard key={plant.id} {...plant} />
        ))}
      </div>
    </section>
  );
}

export default PlantList;
