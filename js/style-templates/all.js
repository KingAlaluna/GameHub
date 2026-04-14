//
//general template / цукор
//
const bgImgGr1 = (gr) => `bg-[image:var(--gradient-${gr})]`;
const bgImgGr2 = (gr1, gr2) => `bg-[image:var(--gradient-${gr1}),var(--gradient-${gr2})]`;
const bgImgGr3 = (gr1, gr2, gr3, gr4) => `bg-[image:var(--gradient-${gr1}),var(--gradient-${gr2}),var(--gradient-${gr3}),var(--gradient-${gr4})]`;

const b1 = `border-transparent [background-clip:padding-box,padding-box,border-box] [background-origin:border-box]`;
const b2 = `border-transparent [background-clip:padding-box,border-box] [background-origin:border-box]`;


//
//style tempale data
//
export const ui = {
  //
  //button 
  //
  btn1: `w-auto h-[70%] aspect-[1/1] m-[2vmin] bg-[#f30]`,
  btn2: `w-[70%] h-[7vh] m-[2vmin] bg-[#f30]`,
  btn3: `w-[90%] h-[clamp(35px,5vh,50px)] m-[clamp(5px,2vmin,10px)_auto] bg-[#fff]`,
  
  
  //
  //grid
  //
  grid1: `grid grid-cols-[repeat(3,1fr)] grid-rows-[1fr] justify-item-center`,
  grid2: `grid grid-cols-[repeat(auto-fill,minmax(var(--games-cols),1fr))] justify-item-center`,
  grid3: `grid grid-cols-[repeat(4,1fr)] justify-item-center`,
  
  
  //
  //position
  //
  position1: `fixed bottom-[0] left-[0] z-[99]`,
  
  
  //
  //text
  //
  title1: `${bgImgGr1(6)} bg-clip-text text-[transparent]`,
  title2: `${bgImgGr3(11, 10, 6, 3)} [background-clip:text,border-box] text-[transparent]`,
  title3: `${bgImgGr1(19)} bg-clip-text text-[transparent]`,
  
  
  //
  //border
  //
  border1: `${b1} border-b-[2px]`,
  border2: `${b2} border-b-[2px]`,
  border3: `${b2} ${bgImgGr1(20)} border-t-[1px]`,
  border4: `${b2} border-[2px]`,
  border5: `${b2} border-l-[2px]`,
  
  border6: `${b2} ${bgImgGr1(20)} border-[2px]`,
  border7: `${b2} ${bgImgGr1(20)} border-l-[2px]`,
  border8: `${b2} ${bgImgGr1(20)} border-b-[2px]`,
  border9: `${b2} ${bgImgGr1(21)} border-l-[2px]`,
  
  
  //
  //line
  //
  line1: `bg-[var(--color-000)] w-[70%] h-[10%] 
    rounded-[1vmin] absolute top-[20%] left-[15%]`,
};


