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
    
    /*
    isActAnimeType,
    setIsActAnimeType,
    isActAnimeYear,
    setIsActAnimeYear,
    
    isActAnimeType2,
    setIsActAnimeType2,
    isActAnimeYear2,
    setIsActAnimeYear2,
    */
  };
  
  
  /*return e(
    HashRouter, null,
    e(
      GlobalContext.Provider, { value: allState },
      e(TopBanner),
      e(Routes, null,
        e(Route, {element: e(Root)},
          e(Route, {path: '/', element: e(Main)}),
          e(Route, {path: `/GameDetails`, element: e(GameDetails)}),
        ),
      ),
    ),
    //TopBanner
  );*/
  
  /*return e(
  Router, null, // Аналог HashRouter (базовая обертка)
  e(
    GlobalContext.Provider, { value: allState },
    e(TopBanner), // Баннер будет виден на всех страницах
    
    e(Switch, null, // Аналог Routes (выбирает только один путь)
      
      // В Wouter нет прямого аналога вложенного Route с "Layout" (как твой Root)
      // Поэтому мы просто оборачиваем нужные роуты в Root вручную
      
      e(Route, { path: '/' }, 
        e(Root, null, e(Main))
      ),
      
      e(Route, { path: '/GameDetails' }, 
        e(Root, null, e(GameDetails))
      ),

      // 404 страница (опционально, если ни один путь не подошел)
      e(Route, null, e('div', null, '404 - Страница не найдена'))
    )
  )*/
  
  
  //console.log(isPage)
  //console.log(Main);
  
  
  //router
  useEffect(() => {
    router.on({
      '/': () => {
        setIsPage('Main');
      },
      '/GameDetails/:id': (match) => {
        setIsGameData(match.data.id);
        setIsPage('GameDetails');
      },
      
    }).resolve();
  }, []);
  
  
  
  return e(
    GlobalContext.Provider, {value: allState},
    [
      e(TopBanner),
      e(Root),
    ],
  );


}

/*
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(e(MainLogic));
*/
// В Preact/Compat мы используем прямой метод render. 
// Он принимает два аргумента: (ЧТО рендерим, КУДА рендерим)
preact.render(e(MainLogic), document.getElementById('root'));



