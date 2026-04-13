function Root() {
  return e(
    'div',
    {
      style: {
      },
      className: `h-auto flex-1`,
    },
    e(Content),
    e(PanelPage),
  );
}


function Content() {
  const g = s();
  //console.log(g.isDisplay)
  //console.log(g)
  const Pages = {
    Main,
    GameDetails,
    
  };
  
  return e(
    'div',
    {
      className: `overflow-auto`,
    },
    //e(Outlet),
    //e(g.isPage),
    e(Pages[g.isPage]),
  );
}


//панель з кнопками переключення всїх екранів / налаштувань
function PanelPage() {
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