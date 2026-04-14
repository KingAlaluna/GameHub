//Preact
import {
  h, 
  render,
  createContext,
  Fragment
} from 'https://esm.sh/preact@10.20.1';


import { 
  useState,
  useEffect,
  useContext,
} from 'https://esm.sh/preact@10.20.1/hooks';


export const GlobalContext = createContext();

export const Fr = Fragment;
export const e = h; 
export const c = useContext;
export const f = useEffect;
export const s = () => c(GlobalContext);
//export const rend = render;

//router Navigo
import * as NavigoLib from 'https://esm.sh/navigo';

export const root = window.location.pathname;
export const router = new NavigoLib.default(root, { hash: true });

