import{Ao as e,Bt as t,D as n,Dr as r,E as i,Ft as a,Gt as o,Ht as s,It as c,Kt as l,Lt as u,Mo as d,Mt as f,Nt as p,Pt as m,Rt as h,Si as g,Ut as _,Vt as v,Xn as y,b,ct as x,j as S,nr as C,qt as w,rr as T,wr as E,xi as D,zt as O}from"./index-DzZeFSPQ.js";import{t as k}from"./TopBar-_rYrfhEu.js";import{t as A}from"./useWakeLock-Bj5Leafe.js";var j=d(e(),1),M=D(),N={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},P=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],F=({cubeSize:e,scramble:t})=>{let n=j.useMemo(()=>w(e,t),[e,t]),r=3/e;return M.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":y.picture,children:n.flatMap((t,n)=>{let[i,a]=P[n];return t.map((t,o)=>M.jsx(`rect`,{x:i*1.0266666666666666+o%e*r,y:a*1.0266666666666666+Math.floor(o/e)*r,width:.9*r,height:.9*r,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:N[t]},`${n} ${o}`))})})},I=g.div`
  grid-area: cube;
  box-sizing: border-box;
  width: 100%;
  max-width: 44rem;
  min-height: 0;
  margin: 0 auto;
  padding: 0 1rem 0.75rem;
  overflow-y: auto;
  display: grid;
  gap: 0.5rem;
  grid-template:
    "scramble" auto
    "picture" auto
    "pad" minmax(8rem, 1fr)
    "results" auto
    "buttons" auto
    / minmax(0, 1fr);

  &[data-busy="true"] {
    visibility: hidden;
  }

  ${T} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${C} {
    max-width: 90rem;
    padding: 1.5rem 2rem;
    gap: 1.5rem 2.5rem;
    grid-template:
      "pad scramble" auto
      "pad picture" auto
      "pad results" auto
      "pad buttons" minmax(0, 1fr)
      / minmax(0, 1fr) min(27rem, 40vw);
  }

  ${b} {
    max-width: none;
    gap: 0.25rem 1rem;
    grid-template:
      "scramble scramble pad" minmax(0, 1fr)
      "results picture pad" auto
      "buttons buttons buttons" auto
      / minmax(0, 7fr) minmax(0, 5fr) minmax(0, 10fr);
  }
`,L=g.div`
  grid-area: scramble;
  text-align: center;

  ${b} {
    min-height: 0;
    overflow-y: auto;
  }
`,R=g.div`
  grid-area: picture;
  height: clamp(5.5rem, 17vh, 11rem);

  ${C} {
    height: clamp(8rem, 26vh, 16rem);
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${b} {
    align-self: center;
  }
`,z=g.div`
  grid-area: pad;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  [role="timer"] {
    font-size: clamp(3.5rem, 18vmin, 8rem);
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  ${C} {
    [role="timer"] {
      font-size: clamp(5rem, 13vw, 14rem);
    }
  }

  ${S} {
    [data-keyboard] {
      display: none;
    }
  }

  &[data-phase="holding"] [role="timer"] {
    color: var(--bad);
  }

  &[data-phase="ready"] [role="timer"] {
    color: var(--good);
  }

  &[data-phase="running"],
  &[data-phase="stopped"] {
    border-color: transparent;

    > * {
      visibility: visible;
    }
  }
`,B=g.table`
  grid-area: results;
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;

  th {
    font-weight: normal;
    opacity: 0.75;
  }

  th,
  td {
    padding: 0.1rem 0.25rem;
    text-align: right;
  }

  tbody th {
    text-align: left;
  }

  ${b} {
    font-size: 0.85rem;
  }
`,V=g.div`
  grid-area: buttons;
`,H=[5,12],U=({solves:e})=>{let n=j.useMemo(()=>[{title:y.time,last:e.length>0?O(e.at(-1)):h(null),best:h(v(e))},...H.map(n=>({title:y.averageOf(n),last:h(t(e,n)),best:h(s(e,n))}))],[e]);return M.jsxs(B,{children:[M.jsx(`thead`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:y.solves(e.length)}),M.jsx(`th`,{scope:`col`,children:y.last}),M.jsx(`th`,{scope:`col`,children:y.best})]})}),M.jsx(`tbody`,{children:n.map(({title:e,last:t,best:n})=>M.jsxs(`tr`,{children:[M.jsx(`th`,{scope:`row`,children:e}),M.jsx(`td`,{dir:`ltr`,children:t}),M.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},W=(e=()=>Date.now())=>{let t=new Set,n=`idle`,r=0,i,a=e=>{clearTimeout(i),n=e,t.forEach(e=>e())},o=(e,t)=>{clearTimeout(i),i=setTimeout(()=>a(e),t)},s=()=>Math.max(0,e()-r);return{getPhase:()=>n,getTime:s,subscribe:e=>(t.add(e),()=>t.delete(e)),press:()=>{n===`idle`&&(a(`holding`),o(`ready`,300))},release:()=>{n===`holding`&&a(`idle`),n===`stopped`&&o(`idle`,500),n===`ready`&&(r=e(),a(`running`))},cancel:()=>{(n===`holding`||n===`ready`)&&a(`idle`),n===`stopped`&&o(`idle`,500)},stop:()=>{if(n!==`running`)return null;let e=s();return a(`stopped`),e}}},G=({timer:e})=>{let[t,n]=j.useState(0);return j.useEffect(()=>{let t=setInterval(()=>n(e.getTime()),50);return()=>clearInterval(t)},[e]),o(t)},K=()=>{window.confirm(y.confirmDelete)&&p()},q=({onBack:e})=>{let[t]=j.useState(()=>W()),s=j.useSyncExternalStore(t.subscribe,t.getPhase),d=j.useSyncExternalStore(c,m),p=j.useSyncExternalStore(c,a),[h,g]=j.useState(null),[v,b]=j.useState(!1),S=s===`running`||s===`stopped`,C=p.at(-1);A(!0),j.useEffect(()=>{if(h)return;let e=!0,t=setTimeout(async()=>{let t=await l(d);e&&g(t)},50);return()=>{e=!1,clearTimeout(t)}},[h,d]),j.useEffect(()=>{let e=()=>{let e=t.stop();return e!==null&&(f(e,h),x(),b(!0),g(null),!0)},n={keydown:n=>{if(n.ctrlKey||n.altKey||n.metaKey)return;let r=n.code===`Space`;(r||t.getPhase()===`running`)&&n.preventDefault(),n.repeat||e()||r&&h&&t.press()},keyup:e=>{(e.code===`Space`||t.getPhase()===`stopped`)&&(e.preventDefault(),t.release())},pointerdown:e,pointerup:t.release,pointercancel:t.cancel,blur:e=>{e.target===e.currentTarget&&t.cancel()}},r=Object.entries(n);return r.forEach(e=>window.addEventListener(...e,!0)),()=>r.forEach(e=>window.removeEventListener(...e,!0))},[t,h]);let w=e=>{e.button===0&&h&&t.press()},T=()=>s===`idle`?v&&_(p)?y.newBest:y.hints.idle:y.hints[s],D=(e,t)=>M.jsx(E,{variant:C.penalty===e?`contained`:`text`,"aria-pressed":C.penalty===e,onClick:()=>u(e),children:t});return M.jsxs(n,{"data-busy":S,children:[M.jsx(k,{title:y.titleOf(d),onBack:e}),M.jsxs(I,{"data-busy":S,children:[M.jsxs(L,{children:[M.jsx(r,{variant:`body2`,color:`text.secondary`,children:y.howToHold}),M.jsx(r,{"aria-label":y.scramble,role:`group`,dir:h?`ltr`:void 0,sx:{fontSize:d>3?`1rem`:`1.35rem`,lineHeight:d>3?1.3:1.4,wordSpacing:`0.3em`},children:h??y.mixing})]}),M.jsx(R,{children:h&&M.jsx(F,{cubeSize:d,scramble:h})}),M.jsxs(z,{"data-phase":s,"data-testid":`timer-pad`,onPointerDown:w,onContextMenu:e=>e.preventDefault(),children:[M.jsx(`div`,{role:`timer`,"aria-label":y.time,dir:`ltr`,children:s===`running`?M.jsx(G,{timer:t}):v&&C?O(C):o(0,2)}),M.jsxs(r,{color:`text.secondary`,sx:{px:1},children:[T(),s===`idle`&&M.jsxs(`span`,{"data-keyboard":!0,children:[` `,y.hints.keyboard]})]})]}),M.jsx(U,{solves:p}),M.jsx(V,{children:M.jsxs(i,{"data-spread":`true`,children:[M.jsx(E,{disabled:!h,onClick:()=>g(null),children:y.newScramble}),C&&M.jsxs(`div`,{role:`group`,"aria-label":y.lastSolve,children:[D(`+2`,y.plusTwo),D(`DNF`,y.notSolved),M.jsx(E,{color:`error`,onClick:K,children:y.delete})]})]})})]})]})};export{q as default};