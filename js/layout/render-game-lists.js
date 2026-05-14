import {e, s, f, router} from '../data/config.js';
import {ui} from '../style-templates/all.js';
import {Text1} from './texts.js';
import {GameWrap} from './game.js';


//панелі з іграми
//ігри рекомендуємо
export function PanelGamesList(props) {
  return e(
    'div',
    {
      className: ` h-max`,
    },
    e(Text1, {text: props.text}),
    e(WrapGamesList, {url: props.url || null, animeFavourite: props.animeFavourite || null, }),
  );
}


//панель ігри рекомендую
function WrapGamesList(props) {
  const g = s();
  //const navigate = useNavigate();
  
  const arrGame = Array.isArray(g.isGameLists) ? g.isGameLists?.slice(0, 100) : null;
  
  f(() => {
    const timer = setTimeout(() => {
      fetch(g.isGameUrl)
        ?.then(response => response?.json())
        ?.then(data => {
          g.setIsGameLists(data || []); 
          console.log()
        })
        .catch(err => {
          console.error("Помилка API:", err);
          g.setIsGameLists([]);
        });
    }, props.timeout || 0);
    
    return () => clearTimeout(timer);
  }, [g.isGameUrl, g.isGameFavourite]);
  
  
  return e(
    'div',
    {
      className: `${ui.grid2} h-max items-start justify-items-center`,
    },
    
    
    arrGame && arrGame?.length > 0 ? arrGame.map((game) => {
      const alreadyFavorite = g.isGameFavourite.some(i => i.id === game.id);
      
      return e(GameWrap, { 
        key: game.id,
        img: game.thumbnail,
        title: game.title,
        
        year: game.release_date,
        platform: game.platform,
        genre: game.genre,
        
        
        publisher: game.publisher,
        developer: game.developer,
        shortDes: game.short_description,
        gameUrl: game.game_url,
        
        
        //aniFavourite: alreadyFavorite, 
        
        onClick: () => {
          //g.setIsGameData(game);
          //navigate(`/GameDetails`);
          router.navigate(`/GameDetails/${game.id}`);
        },
        
        /*onClickFav: () => {
          g.setIsAnimeFavourite(prev => {
            const alreadyFavorite = prev.some(i => i.mal_id === anime.mal_id);
            
            const newState = alreadyFavorite 
              ? prev.filter(it => it.mal_id !== anime.mal_id) 
              : [...prev, anime];
            
            localStorage.setItem('my_anime_favs', JSON.stringify(newState));
            return newState;
          });
        },*/
      });
    }) : null,
  );
}
