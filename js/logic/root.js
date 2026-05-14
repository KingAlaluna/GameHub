import {MainMenu} from '../layout/main-menu.js';
import {GameInfo} from './pages/game-info.js';
import {Main} from './pages/main.js';
import {e, s} from '../data/config.js';
import {MainBanner} from '../layout/main-banner.js';
import {CopyFooter} from '../layout/copy-footer.js';


export function Root() {
  return e(
    'div',
    {
      className: `root overflow-y-auto`,
    },
    e(MainBanner),
    e(Content),
    e(MainMenu),
    e(CopyFooter),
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
      className: `p-[4rem_0_0_0] h-max min-h-[90%]`,
    },
    e(Pages[g.isPage]),
  );
}


