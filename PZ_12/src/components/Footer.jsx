

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a className="logo" href="#">
            <svg className="logo__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20 4C10 4 4.5 9.5 4 17c0 0-.2 3 3 3 8.5 0 13.5-6 13-16z" />
              <path d="M4.5 20.5C8 14 12 10 17 7.5" stroke="#fff" strokeWidth="1.4" fill="none" />
            </svg>
            <span className="logo__text">Green&nbsp;Home</span>
          </a>
          <p className="footer__description">
            Растения для каждого дома. Найди идеальную пару для уюта, стиля и чистого воздуха.
          </p>
          <div className="footer__social">
            <a className="footer__social-link" href="#">IG</a>
            <a className="footer__social-link" href="#">TG</a>
            <a className="footer__social-link" href="#">VK</a>
          </div>
        </div>

        <nav className="footer__nav">
          <h4 className="footer__heading">Навигация</h4>
          <a className="footer__link" href="#catalog">Каталог</a>
          <a className="footer__link" href="#about">О магазине</a>
          <a className="footer__link" href="#reviews">Отзывы</a>
          <a className="footer__link" href="#contacts">Контакты</a>
        </nav>

        <div className="footer__contacts">
          <h4 className="footer__heading">Контакты</h4>
          <p className="footer__text">Email: info@greenhome.ru</p>
          <p className="footer__text">Телефон: +7 (911) 805‑74‑18</p>
          <button className="button button--outline-light footer__button">Написать нам</button>
        </div>
      </div>

      <div className="footer__copyright">© 2025 Green Home. Все права защищены.</div>
    </footer>
  );
}

export default Footer;