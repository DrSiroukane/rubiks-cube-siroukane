import{$o as e,B as t,Br as n,Fs as r,Kn as i,Ls as a,Mr as o,Qn as s,Rr as c,Sn as l,Wr as u,Xn as ee,Yi as d,Zn as f,an as p,da as m,fa as h,fi as g,in as _,k as v,mn as y,ni as b,on as x,rn as S,sn as C,ti as w,tn as T,tr as E,zr as D}from"./index-C00vUCic.js";import{r as O,t as k}from"./triangles-1PCoucd9.js";var A=a(r(),1),j=m(),M=h.div`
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

  ${D} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${c} {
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

  ${v} {
    max-width: none;
    gap: 0.25rem 1rem;
    grid-template:
      "scramble scramble pad" minmax(0, 1fr)
      "results picture pad" auto
      "buttons buttons buttons" auto
      / minmax(0, 7fr) minmax(0, 5fr) minmax(0, 10fr);
  }
`,N=`"Roboto Mono", Menlo, Consolas, monospace`,P=h.div`
  grid-area: scramble;
  text-align: center;

  ${v} {
    min-height: 0;
    overflow-y: auto;
  }
`,F=h.div`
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
`,I=h.div`
  grid-area: picture;
  position: relative;
  height: clamp(5.5rem, 17vh, 11rem);

  /* In the corner that the picture leaves free. */
  > button {
    position: absolute;
    bottom: 0;
    inset-inline-end: 0;
  }

  ${c} {
    height: clamp(8rem, 26vh, 16rem);
  }

  > svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${v} {
    align-self: center;
  }
`,L=h.div`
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

  ${c} {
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

  &[data-busy="true"] {
    border-color: transparent;

    > * {
      visibility: visible;
    }
  }
`,R=h.table`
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

  ${v} {
    font-size: 0.85rem;
  }
`,te=h.div`
  grid-area: buttons;

  /* The way out of the inspection. On the screen even where the page scrolls. */
  > [data-leave] {
    visibility: visible;
    position: fixed;
    inset-inline: 0;
    bottom: calc(1rem + env(safe-area-inset-bottom));
    margin: auto;
    width: fit-content;
  }
`,z={U:`#ffff00`,F:`#009a00`,L:`#e00000`,B:`#0050ff`},B=.15,V=1.5,H={F:[[0,0],[-V,k],[V,k]],R:[[B,0],[V+B,k],[3+B,0]],L:[[-.15,0],[-3-B,0],[-V-B,k]],D:[[0,2*k+B],[-V,k+B],[V,k+B]]},U=Object.fromEntries(Object.entries(H).map(([e,t])=>[e,O(t,.86)])),W=2*(3+B),G=`${-W/2} -0.05 ${W} ${2*k+B+.1}`,K=i.flatMap(f),q=({scramble:t,marked:n})=>{let r=A.useMemo(()=>E(e(t),l()),[t]);return j.jsx(`svg`,{viewBox:G,role:`img`,"aria-label":o.pyramid.picture,children:K.map(e=>j.jsx(`polygon`,{points:U[s(e)][ee(e)].points,fill:z[r[e]],stroke:`var(--sticker-line)`,strokeWidth:.05,strokeLinejoin:`round`,opacity:!n||n.includes(e)?1:.25},e))})},J={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},Y=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],X=({cubeSize:e,scramble:t,marked:n})=>{let r=A.useMemo(()=>y(e,t),[e,t]),i=3/e;return j.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":o.picture,children:r.flatMap((t,r)=>{let[a,o]=Y[r];return t.map((t,s)=>j.jsx(`rect`,{x:a*1.0266666666666666+s%e*i,y:o*1.0266666666666666+Math.floor(s/e)*i,width:.9*i,height:.9*i,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:J[t],opacity:!n||n.includes(`${r} ${s}`)?1:.25},`${r} ${s}`))})})},Z=({cubeSize:e,...t})=>e===`pyraminx`?j.jsx(q,{...t}):j.jsx(X,{cubeSize:e,...t}),Q=h.div`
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

  ${n} {
    > div {
      padding: 1.25rem 1.5rem 6rem;
    }
  }

  ${c} {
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
`,ne=h.div`
  grid-area: summary;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  /* In line with the words around it. */
  div > .MuiButton-root {
    margin-inline-start: -0.5rem;
  }

  ${c} {
    position: sticky;
    top: 1.25rem;
  }
`,re=h.div`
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
`,ie=h.button`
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
`,ae=h.div`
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

  ${n} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,oe=h.section`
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
`,$=({label:e,isOpen:t,onClose:n,children:r})=>{let i=u();return j.jsx(b,{anchor:i?`right`:`bottom`,open:t,onClose:n,slotProps:{paper:{role:`dialog`,"aria-label":e,sx:i?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:t&&j.jsx(ae,{children:r})})},se=[5,12],ce=({solves:e,hasOlder:t=!1,onOpen:n})=>{let r=A.useMemo(()=>[{title:o.time,last:e.length>0?_(e.at(-1)):S(null),best:S(x(e))},...se.map(t=>({title:o.averageOf(t),last:S(p(e,t)),best:S(C(e,t))}))],[e]);return j.jsxs(R,{children:[j.jsx(`thead`,{children:j.jsxs(`tr`,{children:[j.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:n&&(e.length>0||t)?j.jsxs(w,{component:`button`,type:`button`,onClick:n,children:[e.length>0?o.times.open(e.length):o.times.title,j.jsx(d,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):o.solves(e.length)}),j.jsx(`th`,{scope:`col`,children:o.last}),j.jsx(`th`,{scope:`col`,children:o.best})]})}),j.jsx(`tbody`,{children:r.map(({title:e,last:t,best:n})=>j.jsxs(`tr`,{children:[j.jsx(`th`,{scope:`row`,children:e}),j.jsx(`td`,{dir:`ltr`,children:t}),j.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},le=({solve:e,label:t,onDelete:n})=>{let r=(t,n)=>j.jsx(g,{variant:e.penalty===t?`contained`:`text`,"aria-pressed":e.penalty===t,onClick:()=>T(e,t),children:n});return j.jsxs(`div`,{role:`group`,"aria-label":t,children:[r(`+2`,o.plusTwo),r(`DNF`,o.notSolved),j.jsx(g,{color:`error`,onClick:n,children:o.delete})]})};export{re as a,Q as c,te as d,F as f,M as g,P as h,oe as i,Z as l,I as m,ce as n,ne as o,L as p,$ as r,ie as s,le as t,N as u};