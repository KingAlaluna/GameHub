import {MainMenu} from '../layout/main-menu.js';
import {GameInfo} from './pages/game-info.js';
import {Main} from './pages/main.js';
import {e, s} from '../data/config.js';


export function Root() {
  return e(
    'div',
    {
      style: {
      },
      className: `h-auto flex-1`,
    },
    e(Content),
    e(MainMenu),
  );
}


function Content() {
  const g = s();
  
  const Pages = {
    Main,
    GameInfo,
    
  };
  
  return e(
    'div',
    {
      className: `overflow-auto`,
    },
    e(Pages[g.isPage]),
  );
}


