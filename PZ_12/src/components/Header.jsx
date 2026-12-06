

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="logo header__logo" href="#">
          <svg className="logo__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20 4C10 4 4.5 9.5 4 17c0 0-.2 3 3 3 8.5 0 13.5-6 13-16z" />
            <path d="M4.5 20.5C8 14 12 10 17 7.5" stroke="#fff" strokeWidth="1.4" fill="none" />
          </svg>
          <span className="logo__text">Green&nbsp;Home</span>
        </a>

        <nav className="nav header__nav">
          <a className="nav__link" href="#catalog">Каталог</a>
          <a className="nav__link" href="#about">О магазине</a>
          <a className="nav__link" href="#reviews">Отзывы</a>
          <a className="nav__link" href="#contacts">Связаться с нами</a>
        </nav>

        <button className="button button--dark header__login">Войти</button>
      </div>
    </header>
  );
}

export default Header;
