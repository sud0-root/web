

function ItemStats({ plants }) {
  const activeCount = plants.filter(p => p.isActive).length;
  const categories = new Set(plants.map(p => p.category));
  const categoryCount = categories.size;

  return (
    <div className="item-stats">
      <h2>Статистика каталога</h2>
      <ul>
        <li>Всего растений: {plants.length}</li>
        <li>В наличии: {activeCount}</li>
        <li>Категорий: {categoryCount}</li>
      </ul>
    </div>
  );
}

export default ItemStats;
