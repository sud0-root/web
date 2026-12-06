

function ItemStats({ stats }) {
  return (
    <div className="item-stats">
      <h2>Статистика каталога</h2>
      <ul>
        <li>Всего растений: {stats.total}</li>
        <li>Отображается: {stats.filtered}</li>
        <li>В избранном: {stats.favorites}</li>
        <li>Категорий: {stats.categories}</li>
        <li>В наличии: {stats.active}</li>
      </ul>
    </div>
  );
}

export default ItemStats;
