

function PlantCard({ title, description, category, image, isActive, careLevel, difficulty }) {
  return (
    <article className="plant-card">
      <img src={image} alt={title} className="plant-card__image" />
      <div className="plant-card__body">
        <span className="plant-card__category">{category}</span>
        <h3 className="plant-card__title">{title}</h3>
        <p className="plant-card__description">{description}</p>
        <div className="plant-card__meta">
          <span className="plant-card__difficulty">
            Сложность: {difficulty === "easy" ? "Легко" : difficulty === "medium" ? "Средне" : "Сложно"}
          </span>
          <span className="plant-card__care">Уход: {careLevel}/5</span>
        </div>
        <span className={`plant-card__status ${isActive ? "active" : "inactive"}`}>
          {isActive ? "В наличии" : "Нет в наличии"}
        </span>
      </div>
    </article>
  );
}

export default PlantCard;
