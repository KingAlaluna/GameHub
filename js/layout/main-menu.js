import {e, s} from '../data/config.js';
import {FilterPanel} from '../logic/pages/filter.js';


export function MainMenu() {
  const g = s();
  
  return e(
    'div',
    {
      style: {
        
      },
      className: `panel-page absolute top-[0%] 
        ${g.isPanelPage ? 'right-[0%]' : 'right-[clamp(-200px,-50%,-150px)]'} 
        w-[clamp(150px,50%,200px)] bg-[var(--color-2)] overflow-auto 
        backdrop-blur-sm`,
    },
    e(FilterPanel),
  );
}