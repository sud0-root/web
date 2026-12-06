// ProductCard — карточка товара (используется несколько раз)

function ProductCard({ name, description, image, price = "2490 ₽" }) {
  return (
    <article className="card">
      <img className="card__image" src={image} alt={name} />
      <div className="card__body">
        <h3 className="card__title">{name}</h3>
        <p className="card__text">{description}</p>
        <button className="button button--dark card__button">Подробнее</button>
      </div>
    </article>
  );
}

export default ProductCard;
