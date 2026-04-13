const root = window.location.pathname;
const router = new Navigo(root, { hash: true });

//const [isDisplay, setIsDisplay] = useState('mainPage');

/*
router.on({
  '/': () => {
    //setIsDisplay('mainPage');
    //loadTab('main');
  },
  
  /*'/search/:name': (match) => {
    pageActive('mainPage');
    searchAnime(match.data.name);
  },
  
  '/animeView/:id': (match) => {
    pageActive('animeViewing');
    openTitle(match.data.id);
  },
  
  
  '/updates': () => {
    pageActive('mainPage');
    loadTab('updates');
  },
  
  //жанри 
  '/genres-random': () => {
    pageActive('mainPage');
    loadTab('genres-random');
  },
  
  '/genres-all': () => {
    pageActive('mainPage');
    loadTab('genres-all');
  },
  
  
  
  '/yesterday': () => {
    scheduleNow('yesterday');
  },
  
  '/today': () => {
    scheduleNow('today');
  },
  
  '/tomorrow': () => {
    scheduleNow('tomorrow');
  },
  
  '/scheduleWeek': () => {
    pageActive('mainPage');
    loadTab('scheduleWeek');
  },
  
  
  //filters
  '/filters/:type/:value': (match) => {
    const type = match.data.type;
    const value = match.data.value;
    const name = type != 'years' ? btnMapValue[type].get(isNaN(value) ? value : Number(value)) : null;
    
    pageActive('mainPage');
    anineFilter(type, value, name);
  },
  */
//}).resolve();
