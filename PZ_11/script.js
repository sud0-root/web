

const API_URL = "https://rickandmortyapi.com/api/character";
const charactersContainer = document.getElementById("characters");
const loading = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const searchInput = document.getElementById("search");
const reloadBtn = document.getElementById("reload");

let allCharacters = [];

// Загрузка персонажей
async function loadCharacters() {
  loading.style.display = "block";
  errorDiv.style.display = "none";
  charactersContainer.innerHTML = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    allCharacters = data.results;
    renderCharacters(allCharacters);
  } catch (err) {
    console.error("Ошибка загрузки:", err);
    errorDiv.textContent = `Не удалось загрузить данные: ${err.message}`;
    errorDiv.style.display = "block";
  } finally {
    loading.style.display = "none";
  }
}

// Отрисовка карточек
function renderCharacters(characters) {
  if (!characters || characters.length === 0) {
    charactersContainer.innerHTML = '<p class="error">Персонажи не найдены</p>';
    return;
  }

  charactersContainer.innerHTML = characters.map(char => createCard(char)).join("");
}

function createCard(char) {
  const statusClass = char.status.toLowerCase();
  const episodeCount = char.episode?.length || 0;
  const createdDate = char.created ? new Date(char.created).toLocaleDateString("ru-RU") : "—";

  return `
    <article class="character-card">
      <img src="${char.image}" alt="${escapeHtml(char.name)}" loading="lazy" />
      <div class="character-info">
        <h3>${escapeHtml(char.name)}</h3>
        <div class="character-meta">
          <div class="meta-row">
            <span class="meta-label">Статус:</span>
            <span class="meta-value status-${statusClass}">${escapeHtml(char.status)}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Вид:</span>
            <span class="meta-value">${escapeHtml(char.species)}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Пол:</span>
            <span class="meta-value">${escapeHtml(char.gender)}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Происхождение:</span>
            <span class="meta-value">${escapeHtml(char.origin.name)}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Локация:</span>
            <span class="meta-value">${escapeHtml(char.location.name)}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Эпизодов:</span>
            <span class="meta-value">${episodeCount}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Создан:</span>
            <span class="meta-value">${createdDate}</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Поиск (клиентский фильтр)
searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();
  const filtered = allCharacters.filter(c =>
    c.name.toLowerCase().includes(query)
  );
  renderCharacters(filtered);
});

// Кнопка обновления
reloadBtn.addEventListener("click", loadCharacters);

// Запуск
loadCharacters();
