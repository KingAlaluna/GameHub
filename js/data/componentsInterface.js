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

function Button4(props) {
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

function Button6(props) {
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


function Button7(props) {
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




//шаблони тексту
function Text1(props) {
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

function Text2(props) {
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

function Text3(props) {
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

function Text4(props) {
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

function Text5(props) {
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

function Text6(props) {
  return e(
    props.type || 'div',
    {
      style: {
        display: props.text !=='' && props.text !=='#' && props.text !=='★' && props.text !=='+' && props.text !==undefined && props.text !=='undefined+' ? 'block' : 'none',
        top: props.top || '3vmin',
        left: props.left || '3vmin',
        right: props.right || 'auto',
        bottom: props.bottom || 'auto',
        color: props.color || `var(--neon)`,
      },
      //className: `fa-solid fa-solid-1 ${props.icon || ''} ${props.className || ''}`,
      className: `bg-[var(--border)] 
        absolute rounded-[1vmin] p-[1vmin] w-max h-max`,
    },
    props.icon ? ` ${props.text}` : props.text,
  );
}

function Text7(props) {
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


function Text8(props) {
  return e(
    props.type || 'div',
    {
      style: {
        wordBreak: 'break-word',
      },
      className: `${ui.border3} break-words text-[var(--color-333)] 
        max-w-[96%] m-[2%_5%] p-[2vmin] h-max`,
    },
    props.text,
  );
}



function Url1(props) {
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



//ігри рекомендації
function GameContainer(props) {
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
    
    e(Button4, {onClick: props.onClickFav || null, aniFavourite: props.aniFavourite || false, }),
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
    
    //e(Button4, {onClick: props.onClickFav || null, aniFavourite: props.aniFavourite || false, }),
  );
}





//авторсткі права
function AllLawProtected1() {
  return e(
    'div',
    {
      style: {
        backgroundImage: 'var(--gradient-3), var(--gradient-17)',
        backgroundClip: 'padding-box, padding-box, border-box',
      },
      className: `${ui.border3} justify-center h-[25vh] m-[2vmin_auto_auto_auto]`,
    },
    e(Text2, {text: '© 2026 GameHub. Всі права захищені.'}),
  );
}


//Markdown
function Markdown1(props) {
  return e(
    'div',
    {
      style: {
      },
      dangerouslySetInnerHTML: { __html: window.marked.parse(props.text) },
      className: `markdown w-[90%] h-max`,
    },
  );
}

//670 рядків кода