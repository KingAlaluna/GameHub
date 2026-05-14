import {e} from '../../data/config.js';
import {PanelGamesList} from '../../layout/render-game-lists.js';


export function Main() {
  return e(
    'div',
    {
      className: `h-max min-h-[100%]`,
    },
    e(PanelGamesList, {text: 'Рекомендуємо:'}),
  );
}



