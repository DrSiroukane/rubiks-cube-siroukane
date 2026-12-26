import{Ar as e,Bt as t,Ht as n,Lo as r,Oi as i,Rt as a,Ut as o,Vt as s,Xt as c,b as l,br as u,er as d,fi as f,j as p,ki as m,or as h,sr as g,zo as _,zt as v}from"./index-S35S_k1h.js";var y=_(r(),1),b=i(),x={U:`#ffffff`,R:`#e00000`,F:`#009a00`,D:`#ffff00`,L:`#ff8c00`,B:`#0050ff`},S=[[3,0],[6,3],[3,3],[3,6],[0,3],[9,3]],C=({cubeSize:e,scramble:t})=>{let n=y.useMemo(()=>c(e,t),[e,t]),r=3/e;return b.jsx(`svg`,{viewBox:`-0.1 -0.1 12.4 9.3`,role:`img`,"aria-label":d.picture,children:n.flatMap((t,n)=>{let[i,a]=S[n];return t.map((t,o)=>b.jsx(`rect`,{x:i*1.0266666666666666+o%e*r,y:a*1.0266666666666666+Math.floor(o/e)*r,width:.9*r,height:.9*r,rx:.1,stroke:`var(--sticker-line)`,strokeWidth:.06,fill:x[t]},`${n} ${o}`))})})},w=m.div`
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

  ${g} {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }

  ${h} {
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

  ${l} {
    max-width: none;
    gap: 0.25rem 1rem;
    grid-template:
      "scramble scramble pad" minmax(0, 1fr)
      "results picture pad" auto
      "buttons buttons buttons" auto
      / minmax(0, 7fr) minmax(0, 5fr) minmax(0, 10fr);
  }
`,T=m.div`
  grid-area: scramble;
  text-align: center;

  ${l} {
    min-height: 0;
    overflow-y: auto;
  }
`,E=m.div`
  grid-area: picture;
  height: clamp(5.5rem, 17vh, 11rem);

  ${h} {
    height: clamp(8rem, 26vh, 16rem);
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${l} {
    align-self: center;
  }
`,D=m.div`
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

  ${h} {
    [role="timer"] {
      font-size: clamp(5rem, 13vw, 14rem);
    }
  }

  ${p} {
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
`,O=m.table`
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

  ${l} {
    font-size: 0.85rem;
  }
`,k=m.div`
  grid-area: buttons;
`,A=[5,12],j=({solves:e,onOpen:r})=>{let i=y.useMemo(()=>[{title:d.time,last:e.length>0?t(e.at(-1)):v(null),best:v(n(e))},...A.map(t=>({title:d.averageOf(t),last:v(s(e,t)),best:v(o(e,t))}))],[e]);return b.jsxs(O,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{scope:`col`,style:{textAlign:`start`},children:r&&e.length>0?b.jsxs(u,{component:`button`,type:`button`,onClick:r,children:[d.times.open(e.length),b.jsx(f,{fontSize:`small`,sx:{'[dir="rtl"] &':{transform:`scaleX(-1)`}}})]}):d.solves(e.length)}),b.jsx(`th`,{scope:`col`,children:d.last}),b.jsx(`th`,{scope:`col`,children:d.best})]})}),b.jsx(`tbody`,{children:i.map(({title:e,last:t,best:n})=>b.jsxs(`tr`,{children:[b.jsx(`th`,{scope:`row`,children:e}),b.jsx(`td`,{dir:`ltr`,children:t}),b.jsx(`td`,{dir:`ltr`,children:n})]},e))})]})},M=({solve:t,label:n,onDelete:r})=>{let i=(n,r)=>b.jsx(e,{variant:t.penalty===n?`contained`:`text`,"aria-pressed":t.penalty===n,onClick:()=>a(t,n),children:r});return b.jsxs(`div`,{role:`group`,"aria-label":n,children:[i(`+2`,d.plusTwo),i(`DNF`,d.notSolved),b.jsx(e,{color:`error`,onClick:r,children:d.delete})]})};export{E as a,C as c,D as i,j as n,T as o,k as r,w as s,M as t};