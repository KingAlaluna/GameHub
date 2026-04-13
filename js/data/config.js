/*const GlobalContext = React.createContext();

const { useState, useEffect, useContext } = React;

const {
    HashRouter,    // Главный компонент-обертка для всего приложения (следит за URL)
    Routes,           // Контейнер для маршрутов (ищет совпадение)
    Route,            // Один маршрут (путь и что показать)
    useNavigate,      // Хук для навигации (кнопки, переходы)
    useParams,     // Хук для параметров из URL (user/123)
    useLocation,    // Хук для информации о текущем URL
    Outlet,
} = ReactRouterDOM;


const e = React.createElement;
const c = useContext;
const f = useEffect;
const s = () => c(GlobalContext);
*/



/* Сначала должны идти скрипты Preact, Hooks и Compat из прошлого сообщения */
/*
// 1. Подменяем глобальный React на Preact-совместимый слой
window.React = preactCompat;
window.ReactDOM = preactCompat;

// 2. Создаем контекст через Preact
const GlobalContext = preact.createContext();

// 3. Достаем хуки из Preact Hooks (они там лежат отдельно)
const { useState, useEffect, useContext } = preactHooks;

// 4. Роутер подхватит React автоматически, если мы сделали window.React выше
const {
    HashRouter,
    Routes,
    Route,
    useNavigate,
    useParams,
    useLocation,
    Outlet,
} = ReactRouterDOM;

// 5. Твои любимые сокращения (Middle-стиль)
const e = preact.h; // В Preact createElement — это h
const c = useContext;
const f = useEffect;
const s = () => c(GlobalContext);

// Теперь весь твой остальной код будет работать БЕЗ изменений
*/


// 2. Создаем контекст через Preact
const GlobalContext = preact.createContext();

// 3. Достаем хуки из Preact Hooks (они там лежат отдельно)
const { useState, useEffect, useContext } = preactHooks;

/*
let 
    Router, 
    Route, 
    Switch, 
    Link, 
    useLocation, 
    useRoute
;


async function fname() {
    const wouterModule = await import('https://esm.sh/wouter?bundle');
    //<script src="https://esm.sh/wouter?bundle"></script>
    
    // Выкидываем всё в глобальную область
    window.wouter = wouterModule;
    console.log('wouter', wouter);
    //console.log('wouter Link', wouter.Link)
    ({ 
    Router, 
    Route, 
    Switch, 
    Link, 
    useLocation, 
    useRoute 
    } = wouter);
    
    preact.render(e(MainLogic), document.getElementById('root'));
}
fname();
*/


// 4. Роутер подхватит React автоматически, если мы сделали window.React выше
/*
const { 
    Router, 
    Route, 
    Switch, 
    Link, 
    useLocation, 
    useRoute 
} = wouter;
*/


const e = preact.h; // В Preact createElement — это h
const c = useContext;
const f = useEffect;
const s = () => c(GlobalContext);

/*
console.log(preact);
console.log(preactRouter);
*/
