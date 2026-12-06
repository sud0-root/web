

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">Растения для&nbsp;каждого дома</h1>
          <p className="hero__text">
            Найди идеальное растение для уюта, стиля и чистого воздуха
          </p>
          <div className="hero__actions">
            <button className="button button--dark">Подобрать растение</button>
            <button className="button button--outline">Коллекция</button>
          </div>
        </div>
        <div className="hero__image-wrap">
          <img className="hero__image" src="/images/monstera.jpg" alt="Монстера в кашпо" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
