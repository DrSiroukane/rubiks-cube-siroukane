import{$t as e,B as t,Gi as n,Ir as r,Ki as i,Lr as a,Qt as o,Tr as s,Xt as c,br as l,en as u,es as d,k as f,ki as p,ln as m,nn as h,ns as g,pr as _,qr as v,tn as y,xr as b,yr as x}from"./index-C2PBIfhx.js";var S=g(d(),1),C=n(),w=i.div`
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

  ${l} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${x} {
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

  ${f} {
    max-width: none;
    gap: 0.25rem 1rem;
    grid-template:
      "scramble scramble pad" minmax(0, 1fr)
      "results picture pad" auto
      "buttons buttons buttons" auto
      / minmax(0, 7fr) minmax(0, 5fr) minmax(0, 10fr);
  }
`,T=i.div`
  grid-area: scramble;
  text-align: center;

  ${f} {
    min-height: 0;
    overflow-y: auto;
  }
`,E=i.div`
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
`,D=i.div`
  grid-area: picture;
  height: clamp(5.5rem, 17vh, 11rem);

  ${x} {
    height: clamp(8rem, 26vh, 16rem);
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${f} {
    align-self: center;
  }
`,O=i.div`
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

  ${x} {
    [role="timer"] {
      font-size: clamp(5rem, 13vw, 14rem);
    }
  }

  ${t} {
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
`,k=i.table`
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

  ${f} {
    font-size: 0.85rem;
  }
`,A=i.div`
  grid-area: buttons;
`,j={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},M=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],N=({cubeSize:e,scramble:t})=>{let n=S.useMemo(()=>m(e,t),[e,t]),r=3/e;return C.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":_.picture,children:n.flatMap((t,n)=>{let[i,a]=M[n];return t.map((t,o)=>C.jsx(`rect`,{x:i*1.0266666666666666+o%e*r,y:a*1.0266666666666666+Math.floor(o/e)*r,width:.9*r,height:.9*r,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:j[t]},`${n} ${o}`))})})},P=i.div`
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

  ${b} {
    > div {
      padding: 1.25rem 1.5rem 6rem;
    }
  }

  ${x} {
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
`,F=i.div`
  grid-area: summary;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  /* In line with the words around it. */
  div > .MuiButton-root {
    margin-inline-start: -0.5rem;
  }

  ${x} {
    position: sticky;
    top: 1.25rem;
  }
`,I=i.div`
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
`,L=i.button`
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
`,R=i.div`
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

  ${b} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,z=({label:e,isOpen:t,onClose:n,children:r})=>{let i=s();return C.jsx(a,{anchor:i?`right`:`bottom`,open:t,onClose:n,slotProps:{paper:{role:`dialog`,"aria-label":e,sx:i?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:t&&C.jsx(R,{children:r})})},B=[5,12],V=({solves:t,hasOlder:n=!1,onOpen:i})=>{let a=S.useMemo(()=>[{title:_.time,last:t.length>0?e(t.at(-1)):o(null),best:o(y(t))},...B.map(e=>({title:_.averageOf(e),last:o(u(t,e)),best:o(h(t,e))}))],[t]);return C.jsxs(k,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:i&&(t.length>0||n)?C.jsxs(r,{component:`button`,type:`button`,onClick:i,children:[t.length>0?_.times.open(t.length):_.times.title,C.jsx(p,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):_.solves(t.length)}),C.jsx(`th`,{scope:`col`,children:_.last}),C.jsx(`th`,{scope:`col`,children:_.best})]})}),C.jsx(`tbody`,{children:a.map(({title:e,last:t,best:n})=>C.jsxs(`tr`,{children:[C.jsx(`th`,{scope:`row`,children:e}),C.jsx(`td`,{dir:`ltr`,children:t}),C.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},H=({solve:e,label:t,onDelete:n})=>{let r=(t,n)=>C.jsx(v,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>c(e,t),children:n});return C.jsxs(`div`,{role:`group`,"aria-label":t,children:[r(`+2`,_.plusTwo),r(`DNF`,_.notSolved),C.jsx(v,{color:`error`,onClick:n,children:_.delete})]})};export{F as a,N as c,O as d,D as f,I as i,A as l,w as m,V as n,L as o,T as p,z as r,P as s,H as t,E as u};