import {e} from '../../data/config.js';
import {CopyFooter} from '../../layout/copy-footer.js';
import {PanelRecomeng1} from '../../layout/render-game-lists.js';


export function Main() {
  return e(
    'div',
    {
      style: {
        backgroundImage: 'var(--gradient-1)',
      },
      className: `h-max min-h-[100%]`,
    },
    e(PanelRecomeng1, {text: 'Рекомендуємо:'}),
    e(CopyFooter),
  );
}



