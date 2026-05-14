import {e, s} from '../data/config.js';
import {FilterPanel} from '../logic/pages/filter.js';


export function MainMenu() {
  const g = s();
  
  return e(
    'div',
    {
      style: {
        
      },
      className: `panel-page fixed top-[4rem] 
        ${g.isPanelPage ? 'right-[0]' : 'right-[-16rem]'} 
        w-[16rem] h-[calc(100%-4rem)] bg-[var(--color-2)] overflow-auto 
        backdrop-blur-[20px] p-[1rem]`,
    },
    e(FilterPanel),
  );
}