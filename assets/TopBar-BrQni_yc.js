import{Qi as e,R as t,Ri as n,Zi as r,br as i,cr as a,ls as o,ri as s,ss as c,ti as l}from"./index-B74B0k48.js";var u=r(),d=n(u.jsx(`path`,{d:`M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z`}),`ArrowBack`),f=n(u.jsx(`path`,{d:`M7 14H5v5h5v-2H7zm-2-4h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z`}),`Fullscreen`),p=n(u.jsx(`path`,{d:`M5 16h3v3h2v-5H5zm3-8H5v2h5V5H8zm6 11h2v-3h3v-2h-5zm2-11V5h-2v5h5V8z`}),`FullscreenExit`),m=o(c(),1),h=e.button`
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
`,g=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}},_=()=>{let[e,t]=m.useState(!1);return m.useEffect(()=>{let e=()=>{t(!!document.fullscreenElement)};return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),u.jsx(h,{type:`button`,onClick:g,"aria-label":e?i.exitFullscreen:i.enterFullscreen,children:e?u.jsx(p,{}):u.jsx(f,{})})},v=({title:e,onBack:n,actions:r,children:i})=>u.jsxs(t,{children:[u.jsx(s,{color:`inherit`,size:`large`,"aria-label":a.backToMenu,onClick:n,children:u.jsx(d,{sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})}),u.jsxs(`div`,{children:[e&&u.jsx(l,{variant:`h6`,component:`h1`,noWrap:!0,children:e}),!e&&i]}),e&&i,r,u.jsx(_,{})]});export{g as n,v as t};