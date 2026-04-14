import {e, s} from '../data/config.js';
import {ui} from '../style-templates/all.js';
import {Btn7} from '../layout/btns.js';


export function MainBanner() {
  return e(
    'div',
    {
      style: {
        backgroundImage: 'var(--gradient-16), linear-gradient(var(--color-fff), var(--color-fff)), var(--gradient-17)',
        boxShadow: '0 0 2.5vh 2.5vh var(--color-1)',
      },
      className: `${ui.border1} panel-1 h-[clamp(60px,8%,80px)] z-[1] flex-row justify-between`,
    },
    e(LogoPanel),
    e(BtnPanel),
  );
}


//logo
function LogoPanel() {
  return e(
    'div',
    {
      style: {
      },
      className: 'w-max flex-row',
    },
    //e(LogoImg),
    e(LogoText),
  );
}


/*function LogoImg() {
  return e(
    'h1',
    {
      style: {
        backgroundImage: 'var(--gradient-6)',
        fontFamily: 'Montserrat, sans-serif',
      },
      className: `${ui.btn1} rounded-[2vmin] text-[#f00] font-[900] 
        flex justify-center items-center flex-col mr-[3px]`,
    },
    'G'
  );
}*/

function LogoText() {
  return e(
    'h1',
    {
      style: {
        fontFamily: 'Montserrat, sans-serif',
      },
      className: `${ui.title1} font-[900] m-[2vmin]`,
    },
    'GameHub',
  );
}



//button
function BtnPanel() {
  const g = s();
  return e(
    'div',
    {
      style: {
      },
      className: `w-max flex-row`,
    },
    e(Btn7, {className: 'fa-magnifying-glass', onClick: () => g.setIsInputSearshAc(!g.isInputSearshAc), bg: g.isInputSearshAc ? 'var(--gradient-9)' : 'var(--gradient-5)' }),
    e(ThemeBtn, {}),
    e(PageBtn),
  );
}


function ThemeBtn() {
  const g = s();
  return e(
    'button',
    {
      style: {
      },
      onClick: () => {
        g.setIsDarkTheme(!g.isDarkTheme);
      },
      className: `${ui.btn1} ${ui.title2} fa-solid ${(g.isDarkTheme == false ? ' fa-sun' : ' fa-moon')}`,
    },
    
  );
}


function PageBtn() {
  const g = s();
  return e(
    'button',
    {
      style: {
        backgroundImage: `var(--gradient-5)`,
      },
      onClick: (e) => {
        g.setIsPanelPage(!g.isPanelPage);
        e.currentTarget.classList.toggle('active');
      },
      className: `fa-solid ${ui.btn1} relative`,
      id: `page-btn`,
    },
    e(
      'div',
      {
        className: `page-btn-line-1 ${ui.line1}`,
      },
      
    ),
    e(
      'div',
      {
        className: `page-btn-line-2 ${ui.line1} top-[45%]`,
      },
      
    ),
    e(
      'div',
      {
        className: `page-btn-line-3 ${ui.line1} top-[70%]`,
      },
      
    ),
    
  );
}



