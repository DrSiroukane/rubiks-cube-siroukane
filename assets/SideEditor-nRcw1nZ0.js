const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hugeShortest-CoJUM94J.js","assets/index-CxlAQT12.js","assets/index-BZHbh_uw.css","assets/bigShortest-_gEd1y_M.js"])))=>i.map(i=>d[i]);
import{Dr as e,Hn as t,Lr as n,On as r,Pr as i,Rr as a,ar as o,da as s,gt as c,k as l,mt as u,or as d,ua as f}from"./index-CxlAQT12.js";var p=d(()=>new Worker(new URL(`/rubiks-cube-siroukane/assets/hugeWorker-D6gubtov.js`,``+import.meta.url),{type:`module`})),m=!1,h=()=>{!m&&o()&&(m=!0,p(null).catch(e=>{m=!1,console.warn(`Cannot get ready to solve a 5x5:`,e)}))},g=async e=>{if(o())try{return await p(e)}catch(e){console.warn(`Solving without a worker:`,e)}let{solveHugeShortest:t}=await i(async()=>{let{solveHugeShortest:e}=await import(`./hugeShortest-CoJUM94J.js`);return{solveHugeShortest:e}},__vite__mapDeps([0,1,2,3]));return t(e)},_=s.div`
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

  ${a} {
    max-width: 40rem;
    padding-block: 1.25rem 1.5rem;
  }

  /* The whole cube on one side, and what to do now on the other. */
  ${n} {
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

  ${l} {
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
`,v=s.div`
  grid-area: size;

  .MuiToggleButtonGroup-root {
    margin: 0;
  }
`,y=s.div`
  grid-area: camera;
  margin-inline-start: 0.75rem;

  button {
    min-height: 2.75rem;
  }
`,b=s.div`
  grid-area: net;
  height: clamp(4rem, 14vh, 9rem);

  @media (max-height: 700px) {
    height: 11vh;
  }

  ${n} {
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
`,x=s.div`
  grid-area: words;
  text-align: center;
  display: flow-root;

  /* So that nothing below it jumps from side to side. Not a min-height, as a row with
     that gets too low for a long text when the screen is full. */
  &::before {
    content: "";
    float: inline-start;
    height: 4.75rem;
  }
  @media (max-height: 700px) {
    &::before {
      height: 0;
    }
  }

  &[data-wrong="true"] {
    border-inline-start: 3px solid var(--bad);
    padding-inline-start: 0.75rem;
    text-align: start;
  }

  ${l} {
    &::before {
      height: 0;
    }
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
`,C=s.div`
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
`,w=s.div`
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
  ${n} {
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

  ${l} {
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
`,T=s.div`
  grid-area: colours;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.5rem;

  &[data-count="4"] {
    grid-template-columns: repeat(4, minmax(0, 1fr));

    svg {
      height: 1.75rem;
    }
    ${l} {
      svg {
        height: 1rem;
      }
    }
  }

  button {
    ${S}
    min-height: 3rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  ${l} {
    button {
      min-height: 2.25rem;
    }
  }
  button[data-over="true"] {
    outline: 3px solid var(--bad);
  }
`,E=s.div`
  grid-area: buttons;
  position: sticky;
  bottom: -0.75rem;
  z-index: 1;
  padding: 0.25rem 0 0.75rem;
  background: var(--screen);
`,D=f(),O=({stickers:n,cubeSize:r,side:i,spots:a,spot:o,wrongSpots:s=[],onChoose:l})=>D.jsx(w,{dir:`ltr`,role:`group`,"aria-label":e.sides[i],"data-size":r,style:{gridTemplateColumns:`repeat(${r}, auto)`},children:a.map((i,a)=>D.jsx(`button`,{type:`button`,"aria-label":e.sticker(a+1,e.colours[n[i]]??e.noColour),"aria-pressed":i===o,"data-empty":!n[i],"data-wrong":s.includes(i),disabled:t(i,r),style:c(n[i]),onClick:()=>l(i),children:D.jsx(u,{letter:n[i]})},i))}),k=({colours:t=r,getNumLeft:n,onPaint:i})=>D.jsx(T,{role:`group`,"aria-label":e.chooseColour,"data-count":t.length,children:t.map(t=>{let r=e.colours[t],a=n?.(t);return D.jsxs(`button`,{type:`button`,"aria-label":n?e.colourLeft(r,a):r,"data-over":a<0,style:c(t),onClick:()=>i(t),children:[D.jsx(u,{letter:t}),a]},t)})});export{b as a,C as c,g as d,x as i,v as l,O as n,E as o,y as r,_ as s,k as t,h as u};