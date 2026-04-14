import {e, s} from '../data/config.js';
import {ui} from '../style-templates/all.js';
import {useState} from 'https://esm.sh/preact@10.20.1/hooks';



//шаблони кнопок
/*function Button1(props) {
  const g = s();
  return e(
    'button',
    {
      style: {
        ...button1,
        color: props.color || 'var(--color-000)',
        backgroundImage: props.bg ? (props.bg) : (g.isActBtn == props.className ? 'var(--gradient-9)' : 'var(--gradient-5)'),
      },
      onClick: () => {
        props.onClick?.() || null;
        //g.setIsActBtn(props.className);
        //g.setIsAnimeUrl('https://api.jikan.moe/v4/anime');
        if (!props.noNewFav) {
          arrayGenres.length = 0;
          arrayTypes.length = 0;
          arrayYears.length = 0;
          arrayStudios.length = 0;
        }
      },
      className: 'fa-solid ' + props.className + ' ' + (props.className2 ? props.className2 : '') || null,
    },
    props.svg || null,
  );
}
*
function Button2(props) {
  return e(
    'button',
    {
      style: {
        ...button2,
        background: props.bg || 'var(--gradient-7)',
      },
      onClick: props.onClick || null,
      className: 'button-3',
    },
    props.text,
  );
}*

function Button3(props) {
  return e(
    'button',
    {
      style: {
      },
      onClick: props.onClick || null,
      className: `${ui.btn3} button-2`,
    },
    props.text,
  );
}*/

export function Btn4(props) {
  return e(
    'button',
    {
      style: {
        //backgroundImage: props.aniFavourite ? 'var(--gradient-15), var(--gradient-13)' : 'var(--gradient-14), var(--gradient-12)',
        //backgroundImage: props.aniFavourite ? 'var(--gradient-13)' : 'var(--gradient-12)',
        color: props.aniFavourite ? 'var(--neon2)' : 'var(neon)',
        
        //fontSize: '3vh',
      },
      onClick: () => {
        props.onClick?.() || null;
      },
      className: `${ui.btn3} ${'ui.title1'} button-4 fa-solid fa-heart
        h-max w-max p-[1vmin] rounded-[1vmin]
        absolute bottom-[3vmin] right-[3vmin]
        bg-[var(--border)] `,
    },
    
  );
}

/*function Button5(props) {
  const g = s();
  return e(
    'button',
    {
      style: {
        ...button1,
        color: props.color || 'var(--color-000)',
        margin: '0',
        borderRadius: '50%',
        position: 'fixed',
        top: props.top || '50%',
        left: props.left || '2.5%',
        width: '15vmin',
        height: '15vmin',
        zIndex: '99',
        background: props.bg || 'var(--gradient-7)',
      },
      onClick: () => {
        props.onClick?.() || null;
        //g.setIsAnimeUrl('https://api.jikan.moe/v4/anime');
        g.setIsActBtn('fa-home');
        arrayGenres.length = 0;
        arrayTypes.length = 0;
        arrayYears.length = 0;
        arrayStudios.length = 0;
      },
      className: 'fa-solid ' + props.className || null,
    },
    props.svg || null,
  );
}
*/

export function Btn6(props) {
  const g = s();
  const [isActive, setIsActive] = useState(false);
  
  return e(
    'button',
    {
      style: {
        background: props.isAc ? (g[`is${props.isAc}`] == props.text && g[`is${props.isAc}2`] == true ? 'var(--gradient-8)' : 'var(--gradient-5)') : (isActive ? 'var(--gradient-8)' : 'var(--gradient-5)'),
      },
      onClick: () => {
        props.isAc ? (g[`setIs${props.isAc}`](props.text)) : (setIsActive(!isActive));
        props.isAc ? (g[`is${props.isAc}`] !== props.text && g[`is${props.isAc}2`] == true ? g[`setIs${props.isAc}2`](true) : g[`setIs${props.isAc}2`](!g[`is${props.isAc}2`])) : null;
        props.onClick?.() || null;
      },
      className: `${ui.btn3}`,
    },
    props.text,
  );
}


export function Btn7(props) {
  return e(
    'button',
    {
      style: {
        color: props.color || 'var(--color-000)',
        backgroundImage: props.bg ? (props.bg) : ('var(--gradient-5)'),
      },
      onClick: () => {
        props.onClick?.() || null;
      },
      className: `${ui.btn1} fa-solid ${props.className || null}`,
    },
    props.svg || null,
  );
}

/*
function Button8(props) {
  const g = s();
  return e(
    'button',
    {
      style: {
        ...button1,
        ...title2,
        backgroundImage: `${props.color ? props.color : 'var(--gradient-15)'}, ${props.bg ? (props.bg) : (g.isActBtn == props.className ? 'var(--gradient-9)' : 'var(--gradient-5)')}`,
      },
      onClick: () => {
        props.onClick?.() || null;
        g.setIsActBtn(props.className);
        //g.setIsAnimeUrl('https://api.jikan.moe/v4/anime');
        if (!props.noNewFav) {
          arrayGenres.length = 0;
          arrayTypes.length = 0;
          arrayYears.length = 0;
          arrayStudios.length = 0;
        }
      },
      className: 'fa-solid ' + props.className + ' ' + (props.className2 ? props.className2 : '') || null,
    },
    props.svg || null,
  );
}*/




