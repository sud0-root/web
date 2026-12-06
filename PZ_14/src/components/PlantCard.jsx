

import { useState } from "react";

function PlantCard({ plant, onToggleFavorite, isFavorite }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="plant-card">
      <img src={plant.image} alt={plant.title} className="plant-card__image" />
      <div className="plant-card__body">
        <span className="plant-card__category">{plant.category}</span>
        <h3 className="plant-card__title">{plant.title}</h3>
        <p className="plant-card__description">{plant.description}</p>
        <div className="plant-card__meta">
          <span className="plant-card__difficulty">
            Сложность: {plant.difficulty === "easy" ? "Легко" : plant.difficulty === "medium" ? "Средне" : "Сложно"}
          </span>
          <span className="plant-card__care">Уход: {plant.careLevel}/5</span>
        </div>
        <div className="plant-card__actions">
          <button
            className={`plant-card__favorite ${isFavorite ? "active" : ""}`}
            onClick={() => onToggleFavorite(plant.id)}
            aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
          >
            {isFavorite ? "★ В избранном" : "☆ В избранное"}
          </button>
          <button
            className="plant-card__details"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "Скрыть описание" : "Подробнее"}
          </button>
        </div>
        {isOpen && (
          <div className="plant-card__extra">
            <p><strong>Категория:</strong> {plant.category}</p>
            <p><strong>Сложность ухода:</strong> {plant.difficulty === "easy" ? "Легко" : plant.difficulty === "medium" ? "Средне" : "Сложно"} ({plant.careLevel}/5)</p>
            <p><strong>Статус:</strong> {plant.isActive ? "В наличии" : "Нет в наличии"}</p>
          </div>
        )}
      </div>
    </article>
  );
}

export default PlantCard;
