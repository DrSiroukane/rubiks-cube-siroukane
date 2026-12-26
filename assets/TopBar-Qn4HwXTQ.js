import{$i as e,Qi as t,R as n,ii as r,lr as i,ni as a,xr as o,xs as s,ys as c,zi as l}from"./index-zRN9uOb9.js";var u=t(),d=l(u.jsx(`path`,{d:`M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z`}),`ArrowBack`),f=l(u.jsx(`path`,{d:`M7 14H5v5h5v-2H7zm-2-4h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z`}),`Fullscreen`),p=l(u.jsx(`path`,{d:`M5 16h3v3h2v-5H5zm3-8H5v2h5V5H8zm6 11h2v-3h3v-2h-5zm2-11V5h-2v5h5V8z`}),`FullscreenExit`),m=s(c(),1),h=e.button`
  color: var(--text);
  opacity: 0.5;
  cursor: pointer;
  display: flex;
  padding: 0.75rem;
  border: none;
  background: none;

  &:hover {
    opacity: 1;
    transform: scale(1.2);
  }
`,g=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}},_=()=>{let[e,t]=m.useState(!1);return m.useEffect(()=>{let e=()=>{t(!!document.fullscreenElement)};return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),u.jsx(h,{type:`button`,onClick:g,"aria-label":e?o.exitFullscreen:o.enterFullscreen,children:e?u.jsx(p,{}):u.jsx(f,{})})},v=({title:e,onBack:t,actions:o,children:s})=>u.jsxs(n,{children:[u.jsx(r,{color:`inherit`,size:`large`,"aria-label":i.backToMenu,onClick:t,children:u.jsx(d,{sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})}),u.jsxs(`div`,{children:[e&&u.jsx(a,{variant:`h6`,component:`h1`,noWrap:!0,children:e}),!e&&s]}),e&&s,o,u.jsx(_,{})]});export{g as n,v as t};