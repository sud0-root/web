// Загружает игры с API и отрисовывает карточки

const container = document.getElementById('games-container');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');

// Определяем текущий жанр из URL или активной вкладки
const urlParams = new URLSearchParams(window.location.search);
let currentGenre = urlParams.get('genre') || 'all';

// Обновляем активную вкладку
document.querySelectorAll('.tab').forEach(tab => {
  if (tab.dataset.genre === currentGenre) {
    tab.classList.add('active');
  } else {
    tab.classList.remove('active');
  }
});

async function loadGames() {
  loading.style.display = 'block';
  errorDiv.style.display = 'none';
  container.innerHTML = '';

  try {
    const url = currentGenre === 'rpg' ? '/games/rpg' : '/games';
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const games = await response.json();
    renderGames(games);
  } catch (err) {
    console.error('Ошибка загрузки:', err);
    errorDiv.textContent = `Не удалось загрузить данные: ${err.message}`;
    errorDiv.style.display = 'block';
  } finally {
    loading.style.display = 'none';
  }
}

function renderGames(games) {
  if (!games || games.length === 0) {
    container.innerHTML = '<p class="error">Игры не найдены</p>';
    return;
  }

  container.innerHTML = games.map(game => `
    <article class="game-card">
      <h3>${escapeHtml(game.title)}</h3>
      <div class="game-meta">
        <span class="genre-badge genre-${escapeHtml(game.genre.toLowerCase())}">${escapeHtml(game.genre)}</span>
        <span class="year">${game.release_year}</span>
      </div>
    </article>
  `).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Загрузка при старте
loadGames();
