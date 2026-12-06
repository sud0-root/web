

const reviews = [
  {
    text: "«Заказала монстеру — привезли в идеальном состоянии, с подробной инструкцией по уходу. Через месяц выросло два новых листа!»",
    author: "Анна",
    city: "Москва",
    avatar: "А"
  },
  {
    text: "«Лучший магазин растений! Консультант помог выбрать сансевиерию под мой график командировок. Живёт и радует.»",
    author: "Дмитрий",
    city: "Санкт‑Петербург",
    avatar: "Д"
  },
  {
    text: "«Уже третий заказ. Растения приезжают здоровые, упаковка надёжная, а кашпо ещё и красивые. Рекомендую всем друзьям.»",
    author: "Елена",
    city: "Казань",
    avatar: "Е"
  }
];

function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="container">
        <h2 className="reviews__title">Реальные отзывы наших клиентов</h2>

        <div className="reviews__grid">
          {reviews.map((review, index) => (
            <article key={index} className="review">
              <p className="review__text">{review.text}</p>
              <div className="review__author">
                <span className="review__avatar">{review.avatar}</span>
                <div>
                  <span className="review__name">{review.author}</span>
                  <span className="review__role">{review.city}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
