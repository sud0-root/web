

const contacts = [
  {
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" />
      </svg>
    ),
    title: "Телефон",
    text: "+7 (911) 805‑74‑18"
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
    title: "Email",
    text: "info@greenhome.ru"
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Часы работы",
    text: "Пн–Пт: 9:00 – 20:00",
    accent: true
  }
];

function Contacts() {
  return (
    <section className="contacts" id="contacts">
      <div className="container contacts__inner">
        <div className="contacts__info">
          <h2 className="contacts__title">Свяжитесь с нами</h2>

          <div className="contacts__list">
            {contacts.map((contact, index) => (
              <div key={index} className="contacts__item">
                <span className={`contacts__icon${contact.accent ? " contacts__icon--accent" : ""}`}>
                  {contact.icon}
                </span>
                <div className="contacts__item-body">
                  <h3 className="contacts__item-title">{contact.title}</h3>
                  <p className="contacts__item-text">{contact.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form className="form contacts__form" action="#" method="post">
          <h3 className="form__title">Оставьте заявку</h3>
          <p className="form__subtitle">Мы свяжемся с вами в течение 15 минут</p>

          <input className="form__input" type="text" name="name" placeholder="Ваше имя *" />
          <input className="form__input" type="tel" name="phone" placeholder="Телефон *" />
          <input className="form__input" type="email" name="email" placeholder="Email *" />
          <textarea className="form__textarea" name="message" placeholder="Ваше сообщение..." />

          <label className="form__agree">
            <input className="form__checkbox" type="checkbox" />
            Согласен с политикой конфиденциальности
          </label>

          <button className="button button--dark form__submit" type="submit">
            Отправить заявку
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contacts;
