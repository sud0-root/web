// ProductList — список товаров (использует ProductCard 6 раз)

import ProductCard from "./ProductCard";

const products = [
  {
    name: "Монстера",
    description: "Резные листья и неприхотливый характер — идеальна для новичков.",
    image: "/images/monstera.jpg"
  },
  {
    name: "Фикус лирата",
    description: "Крупные скульптурные листья, которые становятся акцентом интерьера.",
    image: "/images/ficus.jpg"
  },
  {
    name: "Сансевиерия",
    description: "Переживёт почти всё: редкий полив, сухой воздух и темноту офиса.",
    image: "/images/sansevieria.jpg"
  },
  {
    name: "Эхинокактус",
    description: "Компактный любитель солнца для самого светлого подоконника.",
    image: "/images/cactus.jpg"
  },
  {
    name: "Спатифиллум",
    description: "Цветёт почти круглый год и отлично очищает воздух в комнате.",
    image: "/images/spathiphyllum.jpg"
  },
  {
    name: "Замиокулькас",
    description: "«Долларовое дерево» с глянцевыми листьями и запасом терпения.",
    image: "/images/ficus.jpg"
  }
];

function ProductList() {
  return (
    <section className="catalog" id="catalog">
      <div className="container">
        <div className="catalog__header">
          <h2 className="catalog__title">Каталог</h2>
          <a className="catalog__link" href="#">Смотреть все →</a>
        </div>

        <div className="catalog__grid">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductList;
