// general template filter
class Filter1 {
  constructor(name, url) {
    this.name = name;
    this.url = url;
  }
}


// generals filter
export const filtersGenerals = [
  new Filter1('Топ', 'popularity'),
  new Filter1('Новинки', 'release-date'),
];


// platforms filter
export const filtersPlatforms = [
  new Filter1('Всі', 'all'),
  new Filter1('ПК (Windows)', 'pc'),
  new Filter1('Веб Браузер', 'browser'),
];


// genres filter
export const filterGenres = [
  new Filter1('MMORPG', 'mmorpg'),
  new Filter1('Шутер', 'shooter'),
  new Filter1('Стратегія', 'strategy'),
  new Filter1('MOBA', 'moba'),
  new Filter1('Гонки', 'racing'),
  new Filter1('Спорт', 'sports'),
  new Filter1('Соціальні', 'social'),
  new Filter1('Пісочниця', 'sandbox'),
  new Filter1('Виживання', 'survival'),
  new Filter1('PvP', 'pvp'),
  new Filter1('PvE', 'pve'),
  new Filter1('Файтинг', 'fighting'),
  new Filter1('Карткові', 'card'),
  new Filter1('Королівська битва', 'battle-royale'),
];


// themes filter
export const filtersTopics = [
  new Filter1('Фентезі', 'fantasy'),
  new Filter1('Наукова фантастика', 'sci-fi'),
  new Filter1('Мілітарі', 'military'),
  new Filter1('Хорор', 'horror'),
  new Filter1('Аніме', 'anime'),
  new Filter1('Супергерої', 'superhero'),
  new Filter1('Зомбі', 'zombie'),
  new Filter1('Космос', 'space'),
];


// graphics filter
export const filtersGraphics = [
  new Filter1('3D', '3d'),
  new Filter1('2D', '2d'),
  new Filter1('Сайнд-скролер', 'side-scroller'),
  new Filter1('Від першої особи', 'first-person'),
  new Filter1('Від третьої особи', 'third-person'),
  new Filter1('Вигляд зверху', 'top-down'),
  new Filter1('Піксель арт', 'pixed'),
];



//вибрані filter
export const arrayGenerals = [];
export const arrayPlatforms = [];
export const arrayGenres = [];
export const arrayTopics = [];
export const arrayGraphics = [];

