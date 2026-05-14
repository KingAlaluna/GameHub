import {e} from '../data/config.js';
import {ui} from '../style-templates/all.js';
import {Text6, Text5, Text4, Text8} from './texts.js';
import {Btn4} from './btns.js';
import {Url1} from './urls.js';


export function GameWrap(props) {
  return e(
    'div',
    {
      className: `[border:var(--border)] bg-[var(--game-wrap-bg)] rounded-[var(--radius)] h-max`,
    },
    e(GameImg, {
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

function GameImg(props) {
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
    e(Text6, {text: props.platform || '', left: 'auto', right: '8px', }),
    e(Text6, {text: props.genre || '', color: `var(--neon2)`, left: '8px', top: 'auto', bottom: '8px', }),
    
    e(Btn4, {onClick: props.onClickFav || null, aniFavourite: props.aniFavourite || false, }),
  );
}


function GameInfo(props) {
  return e(
    'div',
    {
      className: `flex-wrap h-auto min-h-[10vh] flex-row items-[flex-start]`,
    },
    e(Text5, {text: props.title || ''}),
    
    e(Text4, {text: props.publisher || ''}),
    e(Text4, {text: props.developer || ''}),
    e(Text8, {text: props.shortDes || ''}),
    e(Url1, {href: props.gameUrl || ''}),
    
    //e(Btn4, {onClick: props.onClickFav || null, aniFavourite: props.aniFavourite || false, }),
  );
}





