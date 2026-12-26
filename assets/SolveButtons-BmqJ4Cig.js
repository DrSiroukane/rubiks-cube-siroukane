import{$t as e,Ai as t,B as n,Er as r,Jr as i,Ki as a,Lr as o,Qt as s,Rr as c,Sr as l,Xt as u,br as d,en as f,is as p,k as m,ln as h,mr as g,nn as _,ns as v,qi as y,tn as b,xr as x}from"./index-Bbo7S46m.js";var S=p(v(),1),C=a(),w=y.div`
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

  ${x} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${d} {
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
`,T=y.div`
  grid-area: scramble;
  text-align: center;

  ${m} {
    min-height: 0;
    overflow-y: auto;
  }
`,E=y.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 0.5rem;
  padding: 0.25rem 0.25rem 0.25rem 0.75rem;
  border-inline-start: 4px solid var(--good);
  border-radius: 0.5rem;
  background: var(--soft);
  text-align: start;

  > div {
    flex: 1;
    padding: 0.5rem 0;
  }

  .MuiButton-root {
    margin-inline-start: -0.5rem;
  }
`,D=y.div`
  grid-area: picture;
  position: relative;
  height: clamp(5.5rem, 17vh, 11rem);

  /* In the corner that the picture leaves free. */
  > button {
    position: absolute;
    bottom: 0;
    inset-inline-end: 0;
  }

  ${d} {
    height: clamp(8rem, 26vh, 16rem);
  }

  > svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${m} {
    align-self: center;
  }
`,O=y.div`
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

  ${d} {
    [role="timer"] {
      font-size: clamp(5rem, 13vw, 14rem);
    }
  }

  ${n} {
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
`,k=y.table`
  grid-area: results;
  position: relative;
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;

  th {
    font-weight: normal;
    opacity: 0.75;
  }

  th:has(button) {
    opacity: 1;
  }

  th,
  td {
    padding: 0.1rem 0.25rem;
    text-align: right;
  }

  tbody th {
    text-align: left;
  }

  /* It opens all the times, and the whole table can be touched. */
  button {
    position: static;
    display: inline-flex;
    align-items: center;
    font: inherit;

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 0.5rem;
    }
    &:hover::after {
      background: var(--soft);
      opacity: 0.5;
    }
    &:focus-visible {
      outline: none;
    }
    &:focus-visible::after {
      outline: 3px solid var(--good);
    }
  }

  ${m} {
    font-size: 0.85rem;
  }
`,A=y.div`
  grid-area: buttons;
`,j={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},M=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],N=({cubeSize:e,scramble:t,marked:n})=>{let r=S.useMemo(()=>h(e,t),[e,t]),i=3/e;return C.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":g.picture,children:r.flatMap((t,r)=>{let[a,o]=M[r];return t.map((t,s)=>C.jsx(`rect`,{x:a*1.0266666666666666+s%e*i,y:o*1.0266666666666666+Math.floor(s/e)*i,width:.9*i,height:.9*i,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:j[t],opacity:!n||n.includes(`${r} ${s}`)?1:.25},`${r} ${s}`))})})},P=y.div`
  grid-area: cube;
  min-height: 0;
  overflow-y: auto;

  > div {
    box-sizing: border-box;
    max-width: 44rem;
    margin: 0 auto;
    padding: 0.5rem 1rem 6rem;
    display: grid;
    gap: 1.25rem;
    grid-template:
      "summary" auto
      "list" auto
      / minmax(0, 1fr);
  }

  ${l} {
    > div {
      padding: 1.25rem 1.5rem 6rem;
    }
  }

  ${d} {
    > div {
      max-width: 76rem;
      padding-inline: 2rem;
      column-gap: 3rem;
      align-items: start;
      grid-template:
        "summary list" auto
        / min(24rem, 36vw) minmax(0, 1fr);
    }
  }
`,F=y.div`
  grid-area: summary;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  /* In line with the words around it. */
  div > .MuiButton-root {
    margin-inline-start: -0.5rem;
  }

  ${d} {
    position: sticky;
    top: 1.25rem;
  }
`,I=y.div`
  grid-area: list;
  display: grid;
  gap: 1.25rem;

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
  }

  section > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0 1rem;
    margin-bottom: 0.5rem;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr));
    gap: 0.5rem;
  }
`,L=y.button`
  box-sizing: border-box;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.25rem;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  background: none;
  color: inherit;
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;

  &[data-best="true"] {
    border: 2px solid var(--good);
    font-weight: 500;
  }

  &:hover {
    background: var(--soft);
  }

  &:focus-visible {
    outline: 3px solid var(--good);
    outline-offset: 2px;
  }
`,R=y.div`
  padding: 1rem 1rem calc(1.5rem + env(safe-area-inset-bottom));
  display: grid;
  gap: 0.75rem;

  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  h2 {
    font-variant-numeric: tabular-nums;
  }

  form {
    display: grid;
    gap: 0.75rem;
  }

  [data-fields] {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  /* In line with the words above and below. */
  [role="group"] {
    margin-inline-start: -0.5rem;
  }

  [data-picture] {
    height: clamp(6rem, 22vh, 12rem);
  }

  svg:not(.MuiSvgIcon-root) {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${l} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,z=y.section`
  max-width: 32rem;

  svg {
    display: block;
    width: 100%;
    margin-top: 0.25rem;
    /* A finger can move along the solves, and still scroll the page. */
    touch-action: pan-y;
  }

  text {
    font-size: 11px;
    fill: var(--text);
    opacity: 0.75;
  }

  [data-dot] {
    fill: var(--text);
    opacity: 0.3;
  }

  polyline {
    fill: none;
    stroke: var(--chart-line);
    stroke-width: 2;
    stroke-linejoin: round;
  }

  [data-record] {
    fill: var(--chart-record);
    stroke: var(--screen);
    stroke-width: 2;
  }

  /* What the signs mean, or the solve that is touched. */
  p:last-child {
    margin: 0.25rem 0 0;
    min-height: 1.5rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 1rem;
    font-size: 0.875rem;
    font-variant-numeric: tabular-nums;
  }

  [data-key]::before {
    content: "";
    display: inline-block;
    vertical-align: middle;
    margin-inline-end: 0.4rem;
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: var(--text);
    opacity: 0.4;
  }
  [data-key="line"]::before {
    width: 1rem;
    height: 2px;
    border-radius: 0;
    background: var(--chart-line);
    opacity: 1;
  }
  [data-key="record"]::before {
    background: var(--chart-record);
    opacity: 1;
  }
`,B=({label:e,isOpen:t,onClose:n,children:i})=>{let a=r();return C.jsx(c,{anchor:a?`right`:`bottom`,open:t,onClose:n,slotProps:{paper:{role:`dialog`,"aria-label":e,sx:a?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:t&&C.jsx(R,{children:i})})},V=[5,12],H=({solves:n,hasOlder:r=!1,onOpen:i})=>{let a=S.useMemo(()=>[{title:g.time,last:n.length>0?e(n.at(-1)):s(null),best:s(b(n))},...V.map(e=>({title:g.averageOf(e),last:s(f(n,e)),best:s(_(n,e))}))],[n]);return C.jsxs(k,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:i&&(n.length>0||r)?C.jsxs(o,{component:`button`,type:`button`,onClick:i,children:[n.length>0?g.times.open(n.length):g.times.title,C.jsx(t,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):g.solves(n.length)}),C.jsx(`th`,{scope:`col`,children:g.last}),C.jsx(`th`,{scope:`col`,children:g.best})]})}),C.jsx(`tbody`,{children:a.map(({title:e,last:t,best:n})=>C.jsxs(`tr`,{children:[C.jsx(`th`,{scope:`row`,children:e}),C.jsx(`td`,{dir:`ltr`,children:t}),C.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},U=({solve:e,label:t,onDelete:n})=>{let r=(t,n)=>C.jsx(i,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>u(e,t),children:n});return C.jsxs(`div`,{role:`group`,"aria-label":t,children:[r(`+2`,g.plusTwo),r(`DNF`,g.notSolved),C.jsx(i,{color:`error`,onClick:n,children:g.delete})]})};export{I as a,P as c,E as d,O as f,w as h,z as i,N as l,T as m,H as n,F as o,D as p,B as r,L as s,U as t,A as u};