import {e, s, f} from '../../data/config.js';
import {Text1, Text7} from '../../layout/texts.js';
import {CopyFooter} from '../../layout/copy-footer.js';
import {ui} from '../../style-templates/all.js';


export function GameInfo() {
  const g = s();
  const i = g.isGameDetails;
  console.log('isGameDetails', g.isGameDetails);
  
  f(() => {
    fetch(`https://corsproxy.io/https://www.freetogame.com/api/game?id=${g.isGameData}`)
      .then(response => response.json())
      .then(data => {
        g.setIsGameDetails(data);
      });
  }, []);
  
  
  return e(
    'div',
    {
      style: {
      },
      className: `h-max min-h-[100%] bg-[image:var(--gradient-1)]`,
    },
    e(GDGrid, {
      os: i?.minimum_system_requirements.os,
      processor: i?.minimum_system_requirements.processor,
      memory: i?.minimum_system_requirements.memory,
      graphics: i?.minimum_system_requirements.graphics,
      storage: i?.minimum_system_requirements.storage,
    }),
    e(GDSynopsis, {des: i?.description}),
    e(Text1, {text: 'Скриншоти:'}),
    e(GDScreenshot, {screenshots: i?.screenshots}),
    e(CopyFooter),
  );
}


function GDGrid(props) {
  return e(
    'div',
    {
      style: {
      },
      className: `anime-viewing-grid-1 
        h-max bg-[image:var(--gradient-1)] 
        grid grid-cols-1 justify-items-center`,
    },
    e(GDimg),
    e(GDInfoGrid, {
      os: props.os,
      processor: props.processor,
      memory: props.memory,
      graphics: props.graphics,
      storage: props.storage,
    }),
  );
}


function GDimg(props) {
  const g = s();
  const alreadyFavorite = g.isGameFavourite.some(i => i.id === g.isGameData.id);
  
  return e(
    'div',
    {
      style: {
      },
      className: `h-max`,
    },
    e(Img, {img: g.isGameDetails?.thumbnail}),
    /*e(Button4, {width: '70%', aniFavourite: alreadyFavorite, 
      onClick: () => {
        g.setIsAnimeFavourite(prev => {
          const alreadyFavorite = prev.some(i => i.mal_id === g.isAnimeData.mal_id);
          
          const newState = alreadyFavorite 
            ? prev.filter(it => it.mal_id !== g.isAnimeData.mal_id) 
            : [...prev, g.isAnimeData];
            
          localStorage.setItem('my_anime_favs', JSON.stringify(newState));
          return newState;
        });
      },
    }),*/
  )
}

function Img(props) {
  return e(
    'div',
    {
      style: {
        backgroundImage: `url(${props.img || ''})`,
      },
      className: `w-[90%] h-auto aspect-[16/9] m-[5vw] rounded-[2vmin]`,
    }
  );
}



//детальна інформація
function GDInfoGrid(props) {
  const g = s();
  const gD = g.isGameDetails;
  
  return e(
    'div',
    {
      style: {
      },
      className: `${ui.grid2} ${ui.border9}
        h-max w-[90%] rounded-[2vmin] m-[5vmin] items-start`,
    },
    e(Text7, {text: `Назва: ${gD?.title || 'невідомо'}`,}),
    e(Text7, {text: `Дата релізу: ${gD?.release_date || 'невідомо'}`,}),
    e(Text7, {text: `Платформа: ${gD?.platform || 'невідомо'}`,}),
    e(Text7, {text: `Жанри: ${gD?.genre || 'невідомо'}`, }),
    
    e(Text7, {text: `Видавець: ${gD?.publisher || 'невідомо'}`, }),
    e(Text7, {text: `Розробник: ${gD?.developer || 'невідомо'}`, }),
    e(Text7, {text: `Короткий опис: ${gD?.short_description || 'невідомо'}`, }),
    e(Text7, {text: `Посилання на гру: ${gD?.game_url}`, }),
    
    
    e(Text7, {text: `Статус: ${props.status || 'невідомо'}`, }),
    
    e(Text1, {text: `Мінімальні системні вимоги: `}),
    
    e(Text7, {text: `ОС: ${props.os || 'невідомо'}`, }),
    e(Text7, {text: `Процесор: ${props.processor || 'невідомо'}`, }),
    e(Text7, {text: `ОЗУ: ${props.memory || 'невідомо'}`, }),
    e(Text7, {text: `Відеокарта: ${props.graphics || 'невідомо'}`, }),
    e(Text7, {text: `Місце на диску: ${props.storage || 'невідомо'}`, }),
  );
}


//опис
function GDSynopsis(props) {
  return e(
    'details',
    {
      style: {
      },
      className: `${ui.border9} rounded-[2vmin] w-[90%] m-[5vmin]`,
    },
    e(GDSynopsisPanel),
    e(GDSynopsisText, {des: props.des}),
  );
}

function GDSynopsisPanel() {
  return e(
    'summary',
    {
      style: {
      },
      className: `p-[5vmin]`,
    },
    'Опис'
  );
}

function GDSynopsisText(props) {
  const g = s();
  return e(
    'div',
    {
      style: {
      },
      className: `h-max p-[5vmin]`,
    },
    props.des || 'Нажаль, опис відсутній...',
  );
}



//скриншоти гри
function GDScreenshot(props) {
  return e(
    'div',
    {
      style: {
        overflow: 'auto',
      },
      className: `h-auto aspect-[16/7] 
        m-[5%] rounded-[2vmin] flex-row`,
    },
    props.screenshots?.map((img, key) => {
      return e(Screenshot, {key: img.id, url: img.image});
    }),
  );
}


function Screenshot(props) {
  return e(
    'div',
    {
      style: {
        backgroundImage: `url(${props.url || ''})`,
      },
      className: `w-auto aspect-[16/9] rounded-[2vmin] m-[0_5vw]`,
    }
  );
}
//280 рядків кода