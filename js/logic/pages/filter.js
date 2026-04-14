import {e, s} from '../../data/config.js';
import {Text3, Text2} from '../../layout/texts.js';
import {Btn6} from '../../layout/btns.js';
import {
  arrayGraphics,
  arrayTopics,
  arrayGenres,
  arrayPlatforms,
  arrayGenerals,
  
  filtersGenerals,
  filtersPlatforms,
  filterGenres,
  filtersTopics,
  filtersGraphics,
} from '../../data/filter-game.js';


//фільтер
export function FilterPanel(props) {
  return e(
    'div',
    {
      style: {
      },
      className: `h-max`,
    },
    e(Text3, {text: 'Виберіть фільтри:'}),
    e(FilterPanel2, {text: 'Загальне:', btnFilters: filtersGenerals, array: arrayGenerals, }),
    e(FilterPanel2, {text: 'Платформа:', btnFilters: filtersPlatforms, array: arrayPlatforms, }),
    e(FilterPanel2, {text: 'Жанри:', btnFilters: filterGenres, array: arrayGenres, }),
    e(FilterPanel2, {text: 'Теми:', btnFilters: filtersTopics, array: arrayTopics, }),
    e(FilterPanel2, {text: 'Графіка:', btnFilters: filtersGraphics, array: arrayGraphics, }),
  );
}

function FilterPanel2(props) {
  const g = s();
  
  return e(
    'div',
    {
      style: {
      },
      className: `h-max`,
    },
    e(Text2, {text: props.text}),
    
    props?.btnFilters?.map?.((b, index) => 
      e(Btn6, {
        key: index,
        text: b.name,
        isAc: props.isAc || null,
        onClick: () => {
          const index = props?.array?.indexOf(b.url);
          if (index === -1) {
            props?.array?.push(b.url);
          } else {
            props?.array?.splice(index, 1);
          }
          
          /*g.setIsGameLists(
            g.isGameLists.filter(i => i.genre == b.name)
          );*/
          g.setIsGameUrl(buildGameUrl());
          //g.setIsGameUrl(`https://corsproxy.io/https://www.freetogame.com/api/games?category=${b.url}`);
        },
      }) || null,
    ),
  );
}


/*
//новий url для фільтрації ігр
function buildGameUrl() {
  const baseUrl = 'https://corsproxy.io/https://www.freetogame.com/api/games/';
  const params = new URLSearchParams();
  
  // Додаємо загальне
  if (arrayGenerals.length > 0) {
    params.append('genres', arrayGenerals.join(','));
  }
  // Додаємо платформи
  if (arrayPlatforms.length > 0) {
    params.append('producers', arrayPlatforms.join(','));
  }
  // Додаємо жанри
  if (arrayGenres.length > 0) {
    params.append('type', arrayGenres.join(','));
  }
  // Додаємо теми
  if (arrayTopics.length > 0) {
    params.append('start_date', arrayTopics.join(','));
  }
  // Додаємо графіки
  if (arrayGraphics.length > 0) {
    params.append('start_date', arrayGraphics.join(','));
  }

  return `${baseUrl}?${params.toString()}`;
}

*/


function buildGameUrl() {
  // Базовый адрес меняется в зависимости от количества фильтров
  let endpoint = 'games';
  const params = new URLSearchParams();

  // Собираем все жанры, темы и графику в один массив тегов
  // FreeToGame сваливает их все в одну кучу "?tag="
  const allTags = [...arrayGenres, ...arrayTopics, ...arrayGraphics];

  // 1. Платформа (берем первую из массива, API не умеет сразу две)
  if (arrayPlatforms.length > 0) {
    params.append('platform', arrayPlatforms[0]); 
  }

  // 2. Сортировка (Топ или Новинки) из твоего массива Generals
  if (arrayGenerals.includes('popularity')) {
    params.append('sort-by', 'popularity');
  } else if (arrayGenerals.includes('release-date')) {
    params.append('sort-by', 'release-date');
  }

  // 3. Логика Тегов (Жанры + Темы + Графика)
  if (allTags.length > 1) {
    // Если тегов много, используем эндпоинт /filter и точку как разделитель
    endpoint = 'filter';
    params.append('tag', allTags.join('.'));
  } else if (allTags.length === 1) {
    // Если тег один, используем обычный /games и параметр category
    params.append('category', allTags[0]);
  }

  const proxy = 'https://corsproxy.io/';
  const api = `https://www.freetogame.com/api/${endpoint}`;
  
  return `${proxy}${api}?${params.toString()}`;
}
