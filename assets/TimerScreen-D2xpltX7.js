import{An as e,Cn as t,D as n,Di as r,Dn as i,Ei as a,En as o,M as s,Mn as c,O as l,On as u,Sn as d,Tn as f,_n as p,b as m,bn as h,fo as g,jn as _,la as v,lt as y,mo as b,no as x,oa as S,to as C,vn as w,wn as T,xn as E,yn as D,zi as O}from"./index-BM4cilw-.js";import{t as k}from"./TopBar-lsU9lgAd.js";import{t as A}from"./useWakeLock-D181uHPY.js";var j=b(g(),1),M=C(),N={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},P=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],F=({cubeSize:e,scramble:t})=>{let n=j.useMemo(()=>c(e,t),[e,t]),r=3/e;return M.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":O.picture,children:n.flatMap((t,n)=>{let[i,a]=P[n];return t.map((t,o)=>M.jsx(`rect`,{x:i*1.0266666666666666+o%e*r,y:a*1.0266666666666666+Math.floor(o/e)*r,width:.9*r,height:.9*r,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:N[t]},`${n} ${o}`))})})},I=x.div`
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

  ${r} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${a} {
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

  ${m} {
    max-width: none;
    gap: 0.25rem 1rem;
    grid-template:
      "scramble scramble pad" minmax(0, 1fr)
      "results picture pad" auto
      "buttons buttons buttons" auto
      / minmax(0, 7fr) minmax(0, 5fr) minmax(0, 10fr);
  }
`,L=x.div`
  grid-area: scramble;
  text-align: center;

  ${m} {
    min-height: 0;
    overflow-y: auto;
  }
`,R=x.div`
  grid-area: picture;
  height: clamp(5.5rem, 17vh, 11rem);

  ${a} {
    height: clamp(8rem, 26vh, 16rem);
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${m} {
    align-self: center;
  }
`,z=x.div`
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

  ${a} {
    [role="timer"] {
      font-size: clamp(5rem, 13vw, 14rem);
    }
  }

  ${s} {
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
`,B=x.table`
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

  ${m} {
    font-size: 0.85rem;
  }
`,V=x.div`
  grid-area: buttons;
`,H=[5,12],U=({solves:e})=>{let n=j.useMemo(()=>[{title:O.time,last:e.length>0?T(e.at(-1)):t(null),best:t(o(e))},...H.map(n=>({title:O.averageOf(n),last:t(f(e,n)),best:t(i(e,n))}))],[e]);return M.jsxs(B,{children:[M.jsx(`thead`,{children:M.jsxs(`tr`,{children:[M.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:O.solves(e.length)}),M.jsx(`th`,{scope:`col`,children:O.last}),M.jsx(`th`,{scope:`col`,children:O.best})]})}),M.jsx(`tbody`,{children:n.map(({title:e,last:t,best:n})=>M.jsxs(`tr`,{children:[M.jsx(`th`,{scope:`row`,children:e}),M.jsx(`td`,{dir:`ltr`,children:t}),M.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},W=(e=()=>Date.now())=>{let t=new Set,n=`idle`,r=0,i,a=e=>{clearTimeout(i),n=e,t.forEach(e=>e())},o=(e,t)=>{clearTimeout(i),i=setTimeout(()=>a(e),t)},s=()=>Math.max(0,e()-r);return{getPhase:()=>n,getTime:s,subscribe:e=>(t.add(e),()=>t.delete(e)),press:()=>{n===`idle`&&(a(`holding`),o(`ready`,300))},release:()=>{n===`holding`&&a(`idle`),n===`stopped`&&o(`idle`,500),n===`ready`&&(r=e(),a(`running`))},cancel:()=>{(n===`holding`||n===`ready`)&&a(`idle`),n===`stopped`&&o(`idle`,500)},stop:()=>{if(n!==`running`)return null;let e=s();return a(`stopped`),e}}},G=({timer:t})=>{let[n,r]=j.useState(0);return j.useEffect(()=>{let e=setInterval(()=>r(t.getTime()),50);return()=>clearInterval(e)},[t]),e(n)},K=()=>{window.confirm(O.confirmDelete)&&w()},q=({onBack:t})=>{let[r]=j.useState(()=>W()),i=j.useSyncExternalStore(r.subscribe,r.getPhase),a=j.useSyncExternalStore(E,D),o=j.useSyncExternalStore(E,h),[s,c]=j.useState(null),[f,m]=j.useState(!1),g=i===`running`||i===`stopped`,b=o.at(-1);A(!0),j.useEffect(()=>{if(s)return;let e=!0,t=setTimeout(async()=>{let t=await _(a);e&&c(t)},50);return()=>{e=!1,clearTimeout(t)}},[s,a]),j.useEffect(()=>{let e=()=>{let e=r.stop();return e!==null&&(p(e,s),y(),m(!0),c(null),!0)},t={keydown:t=>{if(t.ctrlKey||t.altKey||t.metaKey)return;let n=t.code===`Space`;(n||r.getPhase()===`running`)&&t.preventDefault(),t.repeat||e()||n&&s&&r.press()},keyup:e=>{(e.code===`Space`||r.getPhase()===`stopped`)&&(e.preventDefault(),r.release())},pointerdown:e,pointerup:r.release,pointercancel:r.cancel,blur:e=>{e.target===e.currentTarget&&r.cancel()}},n=Object.entries(t);return n.forEach(e=>window.addEventListener(...e,!0)),()=>n.forEach(e=>window.removeEventListener(...e,!0))},[r,s]);let x=e=>{e.button===0&&s&&r.press()},C=()=>i===`idle`?f&&u(o)?O.newBest:O.hints.idle:O.hints[i],w=(e,t)=>M.jsx(S,{variant:b.penalty===e?`contained`:`text`,"aria-pressed":b.penalty===e,onClick:()=>d(e),children:t});return M.jsxs(l,{"data-busy":g,children:[M.jsx(k,{title:O.titleOf(a),onBack:t}),M.jsxs(I,{"data-busy":g,children:[M.jsxs(L,{children:[M.jsx(v,{variant:`body2`,color:`text.secondary`,children:O.howToHold}),M.jsx(v,{"aria-label":O.scramble,role:`group`,dir:s?`ltr`:void 0,sx:{fontSize:a>3?`1rem`:`1.35rem`,lineHeight:a>3?1.3:1.4,wordSpacing:`0.3em`},children:s??O.mixing})]}),M.jsx(R,{children:s&&M.jsx(F,{cubeSize:a,scramble:s})}),M.jsxs(z,{"data-phase":i,"data-testid":`timer-pad`,onPointerDown:x,onContextMenu:e=>e.preventDefault(),children:[M.jsx(`div`,{role:`timer`,"aria-label":O.time,dir:`ltr`,children:i===`running`?M.jsx(G,{timer:r}):f&&b?T(b):e(0,2)}),M.jsxs(v,{color:`text.secondary`,sx:{px:1},children:[C(),i===`idle`&&M.jsxs(`span`,{"data-keyboard":!0,children:[` `,O.hints.keyboard]})]})]}),M.jsx(U,{solves:o}),M.jsx(V,{children:M.jsxs(n,{"data-spread":`true`,children:[M.jsx(S,{disabled:!s,onClick:()=>c(null),children:O.newScramble}),b&&M.jsxs(`div`,{role:`group`,"aria-label":O.lastSolve,children:[w(`+2`,O.plusTwo),w(`DNF`,O.notSolved),M.jsx(S,{color:`error`,onClick:K,children:O.delete})]})]})})]})]})};export{q as default};