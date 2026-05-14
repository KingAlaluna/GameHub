import {e} from '../data/config.js';
import {ui} from '../style-templates/all.js';
import {Text2} from './texts.js';


const wraps = `w-max max-w-[100%] h-max flex-row`;
const wrapMyProject = `m-[0_0_3rem_0] w-[100%] h-max`;
const ul = `grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))]`;
const logo = `w-[3rem] h-[3rem] rounded-[var(--radius)] bg-[var(--footer-copy-logo-bg)] m-[0_1rem_0_0]`;


const url = 'https://my-projects-and-about-me-api.kvses0417.workers.dev/projects';
const nameProject = 'GameHub';

let data = null;

try {
  const json = await fetch(url);
  const jsonData = await json.json();
  data = await jsonData;
} catch (e) {
  console.error('Помилка в footer-copy.js', e);
}

function ProjectsRender({data}) {
  return data?.map(el => {
    if (el.name == nameProject) {
      return;
    }
    
    const {
      name,
      status,
      type,
      urlProject,
      urlCode,
    } = el;
    
    return e(AUrlLi, {key: name, title: name, name: name, type: type, status: status, });
  });
}


function SectionProjectsRender() {
  return data?.map(el => {
    const {
      name,
      data,
    } = el;
    
    return e(
      'section',
      {
        className: 'wrap-my-project',
      },
      e('h2', {}, `${name}:`),
      e(
        'ol',
        {},
        e(ProjectsRender, {data: data, }),
      ),
    );
  });
}



export function CopyFooter() {
  return e(
    'footer',
    {
      className: `bg-[var(--footer-copy-bg)] [border-top:var(--border)] h-max w-[100%] m-top-[1rem] p-[2rem_1rem] footer-copy-wrap`,
    },
    e(LogoWrap),
    e('br'),
    e('strong', {}, 'Всі мої (завершені) проєкти розміщені на GitHub під ліцензією MIT.'),
    e('br'),
    e('h3', {}, 'PortfolioHub'),
    e('p', {}, `PortfolioHub — збірка всіх моїх проєктів з детальним описом технологій реалізації та відмінностей, посиланнями на проєкти та вихідний код. А також детальна інформація про мене як програміста, опис моїх навичок, мої контакти. Найбільш корисно для IT роботодавців та інших людей пов'язаних з IT.`),
    e(AUrl, {name: 'PortfolioHub',}),
    e('h3', {}, 'Коротка інформація та посилання на інші мої проєкти:'),
    e(ProjectsWrap),
    e('h2', {}, 'Мої контакти:'),
    e('h3', {}, 'Вам потрібно зробити сайт чи хочете запропонувати вакансію? Напишіть мені!'),
    e(AddressWrap),
    e(CopyWrap),
    
  );
}


function LogoWrap() {
  return e(
    'div',
    {
      className: `${wraps}`,
    },
    e(Logo, {src: 'img/my-logo/logo.svg', alt: 'Моє лого',}),
    e(Logo, {src: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png', alt: 'Лого GitHub',}),
    e(Logo, {mit: true, src: 'https://img.shields.io/badge/License-MIT-yellow.svg', alt: 'Знак ліцензії MIT',}),
    
  );
}


function Logo(props) {
  return e(
    'img',
    {
      src: props.src,
      alt: props.alt,
      className: `${logo} ${props.mit ? 'w-auto' : ''}`,
    },
    
  );
}


function AUrl(props) {
  const name = props.name.trim().replace(/\s+/g, '-');
  
  return [
    e(
      'a',
      {
        href: `https://kingalaluna.github.io/${name}/`,
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      `Перейти на ${props.name}`,
    ),
    e(
      'a',
      {
        href: `https://github.com/KingAlaluna/${name}.git`,
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      `Глянути вихідний код`,
    ),
  ];
}


function ProjectsWrap() {
  return e(
    'div',
    {
      className: 'all-my-projects-wrap',
    },
    e(SectionProjectsRender),
  );
}


function AUrlLi({title, name, type, status}) {
  return e(
    'li',
    {},
    e('h3', {}, title),
    e(
      'div',
      {
        className: 'labels-wrap',
      },
      type ? e(
        'span',
        {
          className: 'type',
        },
        type,
      ) : null,
      status != 'release' ? e(
        'span',
        {
          className: `status ${status}`,
        },
        status,
      ) : null,
    ),
    e(AUrl, {name: name}),
  );
}


function AddressWrap() {
  return e(
    'address',
    {
      className: `${wraps}`,
    },
    e(UrlImg, {href: 'https://t.me/Viktor_2352', src: 'img/not-my-logo/telegram.svg', alt: 'Telegram',}),
  );
}


function UrlImg(props) {
  return e(
    'a',
    {
      href: props.href,
      target: '_blank',
      rel: 'noopener noreferrer',
    },
    e(Logo, {src: props.src, alt: props.alt}),
  );
}


function CopyWrap() {
  return e(
    'div',
    {
      className: `${wraps} m-[3rem_0_0_0]`,
    },
    e(Logo, {src: 'img/my-logo/logo.svg', alt: 'Моє лого',}),
    e(
      'span',
      {
        className: `flex-[0_1_auto]`,
      },
      '\u00A9 GameHub 2026 | v0.1.0-alpha.3.',
    ),
  );
}
