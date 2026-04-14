import {e} from '../data/config.js';
import {ui} from '../style-templates/all.js';
import {Text6, Text5, Text4, Text8} from './texts.js';
import {Btn4} from './btns.js';
import {Url1} from './urls.js';


export function GameContainer(props) {
  return e(
    'div',
    {
      style: {
        backgroundImage: 'linear-gradient(var(--color-fff), var(--color-fff)), var(--gradient-18)',
      },
      className: `${ui.border4} anime-1 m-[5vmin_auto] rounded-[2vmin] h-max w-[90%]`,
    },
    e(Game, {
      img: props.img || null,
      
      year: props.year || '',
      platform: props.platform || '',
      genre: props.genre || '',
      
      onClick: props.onClick || null,
    }),
    
    e(GameInfo, {
      title: props.title || '',
      
      publisher: props.publisher || '',
      developer: props.developer || '',
      shortDes: props.shortDes || '',
      gameUrl: props.gameUrl || '',
      
      
      onClickFav: props.onClickFav || null, 
      aniFavourite: props.aniFavourite || false, 
    }),
  );
}

function Game(props) {
  return e(
    'div',
    {
      style: {
        backgroundImage: `url(${props.img || null})`,
      },
      className: `w-[100%] h-auto aspect-[16/9]`,
      
      onClick: props.onClick || null,
    },
    e(Text6, {text: props.year || '',}),
    e(Text6, {text: props.platform || '', left: 'auto', right: '3vmin', }),
    e(Text6, {text: props.genre || '', color: `var(--neon2)`, left: '3vmin', top: 'auto', bottom: '3vmin', }),
    
    e(Btn4, {onClick: props.onClickFav || null, aniFavourite: props.aniFavourite || false, }),
  );
}


function GameInfo(props) {
  return e(
    'div',
    {
      style: {
        flexWrap: 'wrap',
      },
      className: `h-auto min-h-[10vh] flex-row items-[flex-start]`,
    },
    e(Text5, {text: props.title || ''}),
    
    e(Text4, {text: props.publisher || ''}),
    e(Text4, {text: props.developer || ''}),
    e(Text8, {text: props.shortDes || ''}),
    e(Url1, {href: props.gameUrl || ''}),
    
    //e(Btn4, {onClick: props.onClickFav || null, aniFavourite: props.aniFavourite || false, }),
  );
}





