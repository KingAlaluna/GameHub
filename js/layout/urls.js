import {e} from '../data/config.js';


export function Url1(props) {
  return e(
    'a',
    {
      style: {
        textDecoration: 'none',
      },
      className: `text-[var(--neon)] rounded-[2vmin] 
        m-[5%] p-[1vmin] 
        w-max h-max max-w-[95%]`,
      
      href: props.href || '#',
      target: '_blank',
      rel: 'noopener, noreferrer',
    },
    props.text || 'Грати',
  );
}

/*function Url2(props) {
  return e(
    'a',
    {
      style: {
        margin: '1vmin 5%',
        padding: '1vmin',
        wordBreak: 'break-all',
        display: 'block',
        height: 'max-content',
        width: '90%',
        borderRadius: '10px',
        background: props.bgColor || 'var(--color-fff)',
        
        textDecoration: 'none',
        color: '#f30',
        textOverflow: 'ellipsis',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      },
      href: props.href || '#',
      target: '_blank',
      rel: 'noopener, noreferrer',
    },
    props.text,
  );
}
*/



