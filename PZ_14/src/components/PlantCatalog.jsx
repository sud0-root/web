

import { useState, useMemo } from "react";
import PlantCard from "./PlantCard";
import ItemStats from "./ItemStats";

function PlantCatalog({ plants }) {
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState(new Set());

  // Получение уникальных категорий
  const categories = useMemo(() => [
    "Все",
    ...new Set(plants.map(p => p.category))
  ], [plants]);

  // Фильтрация
  const filteredPlants = useMemo(() => {
    return plants.filter(plant => {
      const matchesCategory = selectedCategory === "Все" || plant.category === selectedCategory;
      const matchesSearch = plant.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [plants, selectedCategory, searchQuery]);

  // Переключение избранного
  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isFavorite = (id) => favorites.has(id);

  // Статистика для ItemStats
  const stats = useMemo(() => ({
    total: plants.length,
    filtered: filteredPlants.length,
    favorites: favorites.size,
    categories: new Set(plants.map(p => p.category)).size,
    active: plants.filter(p => p.isActive).length
  }), [plants, filteredPlants, favorites]);

  return (
    <section className="plant-catalog">
      <ItemStats stats={stats} />

      <div className="catalog-controls">
        <div className="catalog-search">
          <input
            type="text"
            placeholder="Поиск по названию..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="catalog-categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="plant-grid">
        {filteredPlants.length > 0 ? (
          filteredPlants.map(plant => (
            <PlantCard
              key={plant.id}
              plant={plant}
              isFavorite={isFavorite(plant.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))
        ) : (
          <p className="no-results">По вашему запросу ничего не найдено.</p>
        )}
      </div>
    </section>
  );
}

export default PlantCatalog;
