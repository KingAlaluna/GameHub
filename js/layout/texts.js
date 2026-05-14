import {e} from '../data/config.js';
import {ui} from '../style-templates/all.js';


export function Text1(props) {
  return e(
    props.type || 'h2',
    {
      style: {
        margin: '3vmin',
      },
    },
    props.text,
  );
}

export function Text2(props) {
  return e(
    props.type || 'p',
    {
      style: {
        margin: '3vmin',
      },
    },
    props.text,
  );
}

export function Text3(props) {
  return e(
    props.type || 'h3',
    {
      style: {
        margin: '3vmin',
      },
    },
    props.text,
  );
}

export function Text4(props) {
  return e(
    props.type || 'div',
    {
      style: {
        wordBreak: 'break-word',
      },
      className: `${ui.border6} rounded-[2vmin] break-words 
        max-w-[95%] m-[2%_5%] p-[1vmin] h-max w-max`,
    },
    props.text,
  );
}

export function Text5(props) {
  return e(
    props.type || 'h3',
    {
      style: {
        wordBreak: 'break-all',
        fontFamily: 'Oswald, sans-serif',
      },
      className: `${ui.title3} block m-[2%_5%] w-[90%] h-max`,
    },
    props.text,
  );
}

export function Text6(props) {
  return e(
    props.type || 'div',
    {
      style: {
        display: props.text !=='' && props.text !=='#' && props.text !=='★' && props.text !=='+' && props.text !==undefined && props.text !=='undefined+' ? 'block' : 'none',
        top: props.top || '8px',
        left: props.left || '8px',
        right: props.right || 'auto',
        bottom: props.bottom || 'auto',
        color: props.color || `var(--neon)`,
      },
      //className: `fa-solid fa-solid-1 ${props.icon || ''} ${props.className || ''}`,
      className: `bg-[var(--bg-text)] 
        absolute rounded-[calc(var(--radius)/2)] p-[0.1rem] w-max h-max`,
    },
    props.icon ? ` ${props.text}` : props.text,
  );
}

export function Text7(props) {
  return e(
    props.type || 'div',
    {
      style: {
        wordBreak: 'break-word',
        background: props.bgColor || 'var(--color-fff)'
      },
      className: `m-[1vmin_5%] p-[1vmin] block 
        h-max w-[90%] rounded-[2vmin] break-words`,
    },
    props.text,
  );
}


export function Text8(props) {
  return e(
    props.type || 'div',
    {
      style: {
        wordBreak: 'break-word',
      },
      className: `${ui.border3} break-words text-[var(--color-333)] 
        max-w-[90%] m-[2%_5%] p-[2vmin] h-max rounded-[0.5rem]`,
    },
    props.text,
  );
}



