const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hugeShortest-BTcTEA5w.js","assets/index-D1n41L4j.js","assets/index-Cc1u8PTi.css","assets/bigShortest-CMAER3Wo.js"])))=>i.map(i=>d[i]);
import{$n as e,En as t,Kn as n,Si as r,Tn as i,an as a,at as o,b as s,nr as c,rr as l,rt as u,xi as d,yn as f}from"./index-D1n41L4j.js";var p=t(()=>new Worker(new URL(`/rubiks-cube-siroukane/assets/hugeWorker-9hlcVogA.js`,``+import.meta.url),{type:`module`})),m=!1,h=()=>{!m&&i()&&(m=!0,p(null).catch(e=>{m=!1,console.warn(`Cannot get ready to solve a 5x5:`,e)}))},g=async t=>{if(i())try{return await p(t)}catch(e){console.warn(`Solving without a worker:`,e)}let{solveHugeShortest:n}=await e(async()=>{let{solveHugeShortest:e}=await import(`./hugeShortest-BTcTEA5w.js`);return{solveHugeShortest:e}},__vite__mapDeps([0,1,2,3]));return n(t)},_=r.div`
  grid-area: cube;
  box-sizing: border-box;
  width: 100%;
  max-width: 30rem;
  min-height: 0;
  margin: 0 auto;
  padding: 0 1rem 0.75rem;
  overflow-y: auto;
  display: grid;
  gap: 0.75rem;
  align-content: safe space-between;
  grid-template:
    "size camera" auto
    "net net" auto
    "words words" auto
    "side side" auto
    "colours colours" auto
    "buttons buttons" auto
    / minmax(0, 1fr) auto;

  @media (max-height: 700px) {
    gap: 0.375rem;
  }

  ${l} {
    max-width: 40rem;
    padding-block: 1.25rem 1.5rem;
  }

  /* The whole cube on one side, and what to do now on the other. */
  ${c} {
    max-width: 72rem;
    padding: 1.5rem 2rem;
    gap: 1.25rem 4rem;
    align-content: safe center;
    grid-template:
      "size camera side" auto
      "net net side" auto
      "words words side" minmax(min-content, auto)
      "words words colours" auto
      "buttons buttons buttons" auto
      / minmax(0, 2fr) auto minmax(0, 3fr);
  }

  ${s} {
    max-width: 56rem;
    gap: 0.25rem 1.5rem;
    grid-template:
      "size camera side" auto
      "net net side" auto
      "words words side" minmax(min-content, 1fr)
      "words words colours" auto
      "buttons buttons buttons" auto
      / minmax(0, 1fr) auto minmax(0, 1fr);
  }
`,v=r.div`
  grid-area: size;

  .MuiToggleButtonGroup-root {
    margin: 0;
  }
`,y=r.div`
  grid-area: camera;
  margin-inline-start: 0.75rem;

  button {
    min-height: 2.75rem;
  }
`,b=r.div`
  grid-area: net;
  height: clamp(4rem, 14vh, 9rem);

  @media (max-height: 700px) {
    height: 11vh;
  }

  ${c} {
    height: clamp(8rem, 28vh, 17rem);
  }

  svg {
    display: block;
    height: 100%;
    margin: 0 auto;
  }
  g {
    cursor: pointer;
  }
  rect {
    stroke: var(--line);
    stroke-width: 0.05;
  }
  rect[data-frame] {
    fill: transparent;
    stroke: transparent;
    stroke-width: 0.25;
  }
  g[data-current="true"] rect[data-frame] {
    stroke: var(--accent);
  }
  rect[data-wrong="true"] {
    stroke: #ff3df2;
    stroke-width: 0.35;
  }
`,x=r.div`
  grid-area: words;
  text-align: center;
  /* So that nothing below it jumps from side to side. */
  min-height: 4.75rem;

  @media (max-height: 700px) {
    min-height: auto;
  }

  &[data-wrong="true"] {
    border-inline-start: 3px solid var(--bad);
    padding-inline-start: 0.75rem;
    text-align: start;
  }

  ${s} {
    min-height: 0;
  }
`,S=`
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }
`,C=r.div`
  grid-area: side;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.25rem;

  > button {
    grid-column: 3;
    justify-self: center;
    min-width: 0;
    flex-direction: column;
    font-size: 0.8125rem;
    line-height: 1.25;
  }
  > div {
    grid-area: 1 / 2;
  }
`,w=r.div`
  justify-self: center;
  display: grid;
  gap: 0.25rem;
  padding: 0.375rem;
  border-radius: 0.75rem;
  background: #282828;

  button {
    ${S}
    width: clamp(2.5rem, 8vh, 4.5rem);
    aspect-ratio: 1;
  }
  &[data-size="2"] button {
    width: clamp(3.75rem, 10vh, 6rem);
  }
  ${c} {
    button {
      width: clamp(3rem, 10.5vh, 6rem);
    }
  }
  &[data-size="4"] button {
    width: clamp(2.25rem, 6vh, 3.5rem);
  }
  &[data-size="5"] button {
    width: clamp(2rem, 5vh, 3rem);
  }
  button:disabled {
    cursor: default;
  }
  button[data-empty="true"] {
    border: 2px dashed #9aa0a8;
  }
  button[aria-pressed="true"] {
    outline: 3px solid #00e5ff;
    outline-offset: 1px;
  }
  button[data-wrong="true"] {
    box-shadow: 0 0 0 4px #ff3df2;
  }

  ${s} {
    align-self: center;

    button,
    &[data-size="2"] button {
      width: clamp(2rem, 10vh, 4rem);
    }
    &[data-size="4"] button {
      width: clamp(1.75rem, 8vh, 3rem);
    }
    &[data-size="5"] button {
      width: clamp(1.5rem, 7vh, 2.5rem);
    }
  }
`,T=r.div`
  grid-area: colours;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.5rem;

  button {
    ${S}
    min-height: 3rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  ${s} {
    button {
      min-height: 2.25rem;
    }
  }
  button[data-over="true"] {
    outline: 3px solid var(--bad);
  }
`,E=r.div`
  grid-area: buttons;
  position: sticky;
  bottom: -0.75rem;
  z-index: 1;
  padding: 0.25rem 0 0.75rem;
  background: var(--screen);
`,D=d(),O=({stickers:e,cubeSize:t,side:r,spots:i,spot:a,wrongSpots:s=[],onChoose:c})=>D.jsx(w,{dir:`ltr`,role:`group`,"aria-label":n.sides[r],"data-size":t,style:{gridTemplateColumns:`repeat(${t}, auto)`},children:i.map((r,i)=>D.jsx(`button`,{type:`button`,"aria-label":n.sticker(i+1,n.colours[e[r]]??n.noColour),"aria-pressed":r===a,"data-empty":!e[r],"data-wrong":s.includes(r),disabled:f(r,t),style:o(e[r]),onClick:()=>c(r),children:D.jsx(u,{letter:e[r]})},r))}),k=({getNumLeft:e,onPaint:t})=>D.jsx(T,{role:`group`,"aria-label":n.chooseColour,children:a.map(r=>{let i=n.colours[r],a=e?.(r);return D.jsxs(`button`,{type:`button`,"aria-label":e?n.colourLeft(i,a):i,"data-over":a<0,style:o(r),onClick:()=>t(r),children:[D.jsx(u,{letter:r}),a]},r)})});export{b as a,C as c,g as d,x as i,v as l,O as n,E as o,y as r,_ as s,k as t,h as u};