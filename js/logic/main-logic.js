import '../../sw-init.js';
import {router, e, GlobalContext} from '../data/config.js';
import {render} from 'https://esm.sh/preact@10.20.1';
import {useState, useEffect} from 'https://esm.sh/preact@10.20.1/hooks';
import {Root} from './root.js';
import {MainBanner} from '../layout/main-banner.js';


tailwind.config = {
  corePlugins: {
    preflight: false,
  }
};


function MainLogic() {
  //хуки
  const [isPage, setIsPage] = useState('Main');
  
  const [isDarkTheme, setIsDarkTheme] = useState(() => window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  const [isActBtn, setIsActBtn] = useState('fa-home');
  const [isPanelPage, setIsPanelPage] = useState(false);
  
  //ігри
  const [isGameDetails, setIsGameDetails] = useState();
  const [isGameData, setIsGameData] = useState([]);
  const [isGameLists, setIsGameLists] = useState([]);
  const [isGameUrl, setIsGameUrl] = useState('https://corsproxy.io/https://www.freetogame.com/api/games/');
  
  
  const [isGameFavourite, setIsGameFavourite] = useState(JSON.parse(localStorage.getItem('myGameFavs')) || []);
  const [isInputSearshAc, setIsInputSearshAc] = useState(false);
  
  
  const [isActAnimeType, setIsActAnimeType] = useState('');
  const [isActAnimeYear, setIsActAnimeYear] = useState('');
  const [isActAnimeType2, setIsActAnimeType2] = useState(false);
  const [isActAnimeYear2, setIsActAnimeYear2] = useState(false);
  
  
  
  //зміна теми
  useEffect(() => {
    document.documentElement.dataset.theme = isDarkTheme ? 'dark' : 'light';
  }, [isDarkTheme]);
  
  
  
  //глобальная видимость
  let allState = {
    isGameDetails,
    setIsGameDetails,
    isPage,
    setIsPage,
    isDarkTheme,
    setIsDarkTheme,
    isActBtn,
    setIsActBtn,
    isPanelPage,
    setIsPanelPage,
    
    
    isGameData,
    setIsGameData,
    isGameLists,
    setIsGameLists,
    isGameUrl,
    setIsGameUrl,
    
    
    isGameFavourite,
    setIsGameFavourite,
    isInputSearshAc,
    setIsInputSearshAc,
  };
  
  
  
  //router
  useEffect(() => {
    router.on({
      '/': () => {
        setIsPage('Main');
      },
      '/GameDetails/:id': (match) => {
        setIsGameData(match.data.id);
        setIsPage('GameInfo');
      },
      
    }).resolve();
  }, []);
  
  
  
  return e(
    GlobalContext.Provider, {value: allState},
    [
      e(MainBanner),
      e(Root),
    ],
  );


}


render(e(MainLogic), document.getElementById('root'));



