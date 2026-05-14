import {e, s} from '../data/config.js';
import {ui} from '../style-templates/all.js';
import {Btn7} from '../layout/btns.js';


export function MainBanner() {
  return e(
    'div',
    {
      className: `p-[0_1rem] fixed top-0 left-0 bg-[var(--main-banner-bg)] h-[4rem] z-[100] flex-row justify-between`,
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
      className: 'm-[0_1rem_0_0] gap-[0.5rem] flex-[0_1_auto] w-max flex-row',
    },
    e(LogoImg),
    e(LogoText),
  );
}


function LogoImg() {
  return e(
    'div',
    {
      style: {
        backgroundImage: 'url(img/my-logo/logo.svg), var(--gradient-6)',
      },
      className: `${ui.btn1} rounded-[var(--radius)] text-[#f00] font-[900] 
        flex justify-center items-center flex-col`,
    },
  );
}


function LogoText() {
  return e(
    'h1',
    {
      style: {
        fontFamily: 'Montserrat, sans-serif',
        flex: '0 1 auto',
        textOverflow: 'ellipsis',
        whileSpace: 'nowrap',
        overflow: 'hidden',
        minHeight: '0',
      },
      className: `${ui.title1} font-[900]`,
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
      className: `gap-[1rem] w-max flex-row`,
    },
    e(Btn7, {className: `fa-magnifying-glass ${g.isInputSearshAc ? 'active' : '' }`, onClick: () => {g.setIsInputSearshAc(!g.isInputSearshAc);}, }),
    e(ThemeBtn, {}),
    e(PageBtn),
  );
}


function ThemeBtn() {
  const g = s();
  return e(
    'button',
    {
      onClick: () => {
        g.setIsDarkTheme(!g.isDarkTheme);
      },
      className: `${ui.btn1} theme fa-solid ${(g.isDarkTheme == false ? ' fa-sun' : ' fa-moon')}`,
    },
    
  );
}


function PageBtn() {
  const g = s();
  return e(
    'button',
    {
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



