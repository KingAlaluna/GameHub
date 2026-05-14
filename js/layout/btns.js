import {e, s} from '../data/config.js';
import {ui} from '../style-templates/all.js';
import {useState} from 'https://esm.sh/preact@10.20.1/hooks';


export function Btn4(props) {
  return e(
    'button',
    {
      style: {
        color: props.aniFavourite ? 'var(--neon2)' : '#fff',
      },
      onClick: () => {
        props.onClick?.() || null;
      },
      className: `fa-solid fa-heart
        h-max w-max p-[0.5rem] rounded-[calc(var(--radius)/2)]
        absolute bottom-[8px] right-[8px]
        bg-[var(--bg-text)] text-[1.5rem]`,
    },
    
  );
}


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
        //color: props.color || 'var(--color-000)',
        //backgroundImage: props.bg ? (props.bg) : ('var(--gradient-5)'),
      },
      onClick: () => {
        props.onClick?.() || null;
      },
      className: `${ui.btn1} fa-solid ${props.className || null}`,
    },
    props.svg || null,
  );
}

