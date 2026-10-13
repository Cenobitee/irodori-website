import React from 'react';
import {createRoot} from 'react-dom/client';
import BlurText from './BlurText';
const heading=document.querySelector('.hero h1');
if(heading && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 createRoot(heading).render(<><BlurText text="SMALL BITES." delay={95} stepDuration={0.18}/><BlurText text="BIG FLAVOUR." className="red-title" delay={120} stepDuration={0.2}/></>);
}
