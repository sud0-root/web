

const features = [
  {
    number: "01",
    title: "Культура",
    text: "Мы создали сообщество, где растения — это образ жизни. Наши покупатели — от новичков до коллекционеров зелёного интерьера."
  },
  {
    number: "02",
    title: "Экспертиза",
    text: "Каждое растение проходит проверку нашими ботаниками. Мы знаем всё о видах, уходе и особенностях каждой модели."
  },
  {
    number: "03",
    title: "Забота",
    text: "Бесплатные консультации после покупки: поможем с пересадкой, поливом и освещением в любое время."
  },
  {
    number: "04",
    title: "Гарантия",
    text: "Если растение не прижилось за 30 дней — заменим его или вернём деньги."
  }
];

function About() {
  return (
    <section className="about" id="about">
      <div className="about__inner">
        <h2 className="about__title">Green Home — это не просто магазин</h2>

        <div className="about__list">
          {features.map((feature, index) => (
            <div key={index} className="about__item">
              <span className="about__number">{feature.number}</span>
              <div className="about__item-body">
                <h3 className="about__item-title">{feature.title}</h3>
                <p className="about__item-text">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about__media">
        <img className="about__image" src="/images/shop.jpg" alt="Интерьер магазина растений" />
      </div>
    </section>
  );
}

export default About;
