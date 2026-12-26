import{$ as e,$i as t,$o as n,$r as r,Co as i,Do as a,G as o,H as s,J as c,K as l,O as u,Oo as d,Q as f,Qi as p,Wo as m,X as h,Xn as g,Y as ee,Z as te,br as ne,ea as re,ko as _,lr as ie,ma as ae,ms as oe,nt as v,pr as y,pt as b,q as se,ta as ce,ts as x,u as le,vr as S,xr as C,xs as ue,ya as de,ys as et,zi as tt}from"./index-zRN9uOb9.js";import{t as nt}from"./TextField-D8ptEu0Q.js";import{a as w,i as T,n as rt,o as it,t as E}from"./FlatFigure-DRr1MspU.js";import{n as D,r as at}from"./LessonText-CXrqzCDI.js";import{t as ot}from"./TopBar-Qn4HwXTQ.js";var O=p(),st=tt(O.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),k=ue(et(),1),ct=t.div`
  position: fixed;
  inset: 0;
  overflow-y: auto;
  box-sizing: border-box;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    calc(1rem + env(safe-area-inset-bottom)) env(safe-area-inset-left);
  color: var(--text);
  background: var(--screen);

  > main {
    background: none;
  }

  @media print {
    position: static;
    overflow: visible;
    background: none;
    padding: 0;

    > header,
    > header + div {
      display: none;
    }
  }
`,lt=t.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,ut=t(at)`
  --text: #16202c;
  --line: #8b95a5;
  --soft: rgba(20, 40, 70, 0.1);
  --accent: #1257a8;
  --part-plain: rgba(20, 40, 70, 0.65);
  --part-right-hand: #8e24aa;
  --part-left-hand: #00796b;
  --part-hammer: #c2185b;
  --part-lift: #1565c0;

  box-sizing: border-box;
  max-width: 54rem;
  margin: 0 auto 1.5rem;
  padding: 1.25rem;
  color: var(--text);
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
  font-size: 1rem;
  line-height: 1.4;
  /* Browsers leave out the backgrounds on paper otherwise. */
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;

  h2 {
    margin: 0;
    font-size: 1.2em;
    line-height: 1.3;
  }

  ul {
    margin: 0.35rem 0 0;
    padding-inline-start: 1.2rem;
  }

  code {
    font-size: 1em;
    white-space: nowrap;
  }

  [data-on-paper] {
    display: none;
  }

  > section:not([data-group]) {
    display: grid;
    grid-template-columns: 4.5rem minmax(0, 1fr);
    gap: 0.75rem;
    align-items: start;
    padding: 0.75rem 0;
    border-top: 1px solid var(--line);
    break-inside: avoid;
  }

  @media (min-width: 48rem) {
    display: flex;
    flex-direction: column;
    aspect-ratio: 210 / 297;
    padding: 2.5rem 3rem;

    > section:not([data-group]) {
      flex: 1;
      grid-template-columns: 5rem minmax(0, 1.25fr) minmax(0, 1fr);
      gap: 1.25rem;
      align-items: center;
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    aspect-ratio: auto;
    /* Less than what is left of A4 and of letter paper, so that nothing ever goes on
    to a page of its own. */
    min-height: 245mm;
    max-width: none;
    margin: 0;
    /* Arabic letters go higher than their line, and must not end up on the page before. */
    padding: 2mm 0 0;
    box-shadow: none;
    font-size: 10pt;
    line-height: 1.3;

    & + & {
      break-before: page;
    }
    [data-on-paper] {
      display: revert;
    }

    > section:not([data-group]) {
      flex: 1;
      grid-template-columns: 18mm minmax(0, 1.4fr) minmax(0, 1fr);
      gap: 4mm;
      align-items: center;
      padding: 2mm 0;
    }
  }

  /* A4 is longer than letter paper. */
  @media print and (min-height: 290mm) {
    min-height: 268mm;
  }
`,dt=t.header`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0 1rem;
  padding-bottom: 0.6rem;

  > h1,
  > p {
    flex: 1 1 100%;
    margin: 0;
    font-size: 1.5em;
    font-weight: 700;
    line-height: 1.2;
  }

  > span:last-child {
    font-weight: 700;
  }
`,en=t.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,tn=t.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.5rem;
  align-items: center;
  padding-bottom: 0.6rem;

  svg {
    display: block;
    width: 100%;
    max-width: 6rem;
    margin: 0 auto;
  }
  > svg {
    grid-column: span 3;
    max-width: 8.5rem;
  }
  > ul {
    grid-column: span 3;
    display: grid;
    grid-template-columns: repeat(2, auto);
    gap: 0.35rem 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  figure {
    grid-column: span 2;
    align-self: start;
    margin: 0;
    text-align: center;
  }
  figcaption {
    font-size: 0.9em;
    line-height: 1.25;
    text-wrap: balance;
  }

  @media (min-width: 48rem) {
    grid-template-columns: 1.3fr 1.7fr repeat(3, 1.2fr);

    > svg,
    > ul,
    figure {
      grid-column: auto;
    }
  }

  @media print {
    grid-template-columns: 1.3fr 1.7fr repeat(3, 1.2fr);
    padding-bottom: 2mm;

    > svg,
    > ul,
    figure {
      grid-column: auto;
    }
    svg {
      max-width: 20mm;
    }
    > svg {
      max-width: 30mm;
    }
  }
`,nn=t.figure`
  margin: 0;
  font-weight: 700;
  text-align: center;

  svg {
    display: block;
    width: 100%;
  }
  figcaption {
    font-size: 0.8em;
    line-height: 1.2;
  }
`,rn=t.div`
  margin: 0.15rem 0;
  font-weight: 700;

  code {
    font-size: 1.1em;
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }
  small {
    display: inline-block;
    margin-inline-start: 0.5rem;
    font-size: 0.85em;
    font-weight: 400;
  }
`,an=t.div`
  display: grid;
  /* On a phone, below the rest. */
  grid-column: 1 / -1;
  grid-auto-flow: column;
  grid-auto-columns: minmax(min-content, 1fr);
  gap: 0.5rem;

  &[data-is-square="true"] {
    grid-auto-flow: row;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  figure {
    margin: 0;
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-width: 8rem;
    margin: 0 auto 0.25rem;
  }
  figcaption {
    font-size: 0.9em;
    line-height: 1.25;
    text-wrap: balance;
  }
  /* Side by side on a phone, the long moves need two lines. */
  figcaption code {
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }
  [data-flat="true"] {
    ${u}
  }
  [data-is-dense="true"] > section > & svg {
    max-width: 5.5rem;
  }
  /* With a hidden side next to it, the cube itself stays about as big. */
  svg[data-is-open] {
    max-width: 9.5rem;
  }
  [data-is-dense="true"] > section > & svg[data-is-open] {
    max-width: 6.75rem;
    max-height: 8rem;
  }

  @media (min-width: 48rem) {
    grid-column: auto;
  }
  @media print {
    grid-column: auto;
  }
`,A=t.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,on=t.section`
  padding: 0.6rem 0;
  border-top: 1px solid var(--line);
  break-inside: avoid;

  && > ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
    gap: 0.75rem 1rem;
    margin: 0;
    padding: 0.5rem 0 0;
    list-style: none;
  }
  li {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    break-inside: avoid;
  }
  li > svg {
    flex: none;
    width: 4.25rem;
    height: auto;
    --sticker-line: #444c58;
  }
  ${u}
  p {
    margin: 0;
    font-weight: 700;
    line-height: 1.2;
  }
  /* What is in brackets stays together. */
  code {
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    /* The space that is left goes to those with more rows. */
    flex: auto;
    padding: 1.5mm 0;

    && > ul {
      flex: 1;
      align-content: space-evenly;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.5mm 4mm;
      padding: 1mm 0 0;
    }
    li {
      gap: 2.5mm;
      line-height: 1.2;
    }
    li > svg {
      width: 16mm;
    }
    [data-is-roomy="true"] > & {
      font-size: 11pt;

      li > svg {
        width: 20mm;
      }
      code {
        padding-inline: 0.5mm;
        font-size: 0.92em;
      }
    }
    /* The box to tick. */
    li > div {
      flex: 1;
      position: relative;
      padding-inline-end: 4.5mm;
    }
    li > div::after {
      content: "";
      position: absolute;
      top: 0;
      inset-inline-end: 0;
      width: 3mm;
      height: 3mm;
      border: 0.3mm solid var(--line);
      border-radius: 0.6mm;
    }
  }
`,sn=t.div`
  padding-bottom: 0.6rem;

  ol {
    margin: 0;
    padding-inline-start: 1.4rem;
  }
  li {
    margin-bottom: 0.2rem;
  }
  figure {
    margin: 0.75rem 0 0;
    --sticker-line: #444c58;
  }
  svg {
    max-height: none;
    margin-bottom: 0.25rem;
  }
  figcaption {
    font-size: 0.9em;
    line-height: 1.25;
    text-align: center;
  }

  @media (min-width: 48rem) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 1.25rem;
    align-items: center;

    figure {
      margin: 0;
    }
  }
  @media print {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: 5mm;
    align-items: center;
    padding-bottom: 2mm;

    figure {
      margin: 0;
    }
  }
`,j=t.section`
  padding: 0.6rem 0;
  border-top: 1px solid var(--line);

  p {
    margin: 0.2rem 0;
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 1rem;
  }
  && > ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(9.5rem, 1fr));
    gap: 0.3rem 0.75rem;
    margin: 0;
    padding: 0.4rem 0;
    list-style: none;
  }
  && > ul[data-is-wide],
  && > ul[data-has-examples] {
    grid-template-columns: minmax(0, 1fr);
  }
  && > ul[data-has-points] {
    display: block;
    padding-inline-start: 1.2rem;
    list-style: disc;

    > li {
      display: list-item;
    }
  }
  [data-has-examples] > li {
    flex-wrap: wrap;
    gap: 0.3rem 1rem;
  }
  li {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    break-inside: avoid;
  }
  li code {
    white-space: normal;

    span {
      white-space: nowrap;
    }
  }

  @media print {
    display: flex;
    flex-direction: column;
    flex: auto;
    justify-content: center;
    padding: 1.5mm 0;

    && > ul {
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 1mm 2mm;
      padding: 1.5mm 0;
    }
    && > ul[data-columns="4"] {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    && > ul[data-columns="3"] {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    && > ul[data-is-wide] {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    && > ul[data-has-examples] {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`,cn=t.ul`
  &&& {
    display: block;
    columns: 14rem;
    column-gap: 1rem;
    margin: 0;
    padding: 0.4rem 0;
    list-style: none;
    font-size: 0.95rem;
  }
  &&& li {
    display: flex;
    align-items: baseline;
    gap: 0.4rem;
    padding: 0.2rem 0;
  }
  b {
    flex: none;
    width: 1.9rem;
  }
  code {
    padding: 0;
    background: none;
  }
  [data-is-first="true"]:not(:first-of-type) {
    border-top: 1px solid var(--line);
  }

  @media print {
    &&& {
      columns: 4;
      column-gap: 4mm;
      font-size: 7.5pt;
      line-height: 1.2;
    }
    &&& li {
      gap: 1mm;
      padding: 0.2mm 0;
    }
    b {
      width: 5mm;
    }
    /* The box to tick. */
    li::after {
      content: "";
      flex: none;
      width: 2.2mm;
      height: 2.2mm;
      margin-inline-start: auto;
      border: 0.25mm solid var(--line);
      border-radius: 0.4mm;
    }
  }
`,ln=t.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  padding-top: 0.5rem;

  figure {
    margin: 0;
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-width: 6.5rem;
    margin: 0 auto 0.25rem;
  }
  figcaption {
    font-size: 0.9em;
    line-height: 1.25;
    text-wrap: balance;
  }

  @media (min-width: 48rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  @media print {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,un=t.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,M=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,dn=(e,t)=>{let n=new Map(i(t).shown.map(a));return{size:3,stickers:Object.entries(_(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:M(r,`L`,`R`),row:M(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},N=e=>y[e].title.replace(/^\d+\.\s/,``),er=[`topCorners`,`winterTop`],tr=({sheetCase:e})=>{let{stageId:t,algorithm:r}=e,i=k.useMemo(()=>{let e=x(n(r));return er.includes(t)?dn(e,t):te(t)?h(e,t):null},[t,r]);return i?O.jsx(E,{figure:i}):O.jsx(le,{trainerCase:e})},nr=({group:{lessonId:e,cases:t}})=>O.jsxs(on,{"data-group":!0,children:[O.jsxs(`h2`,{children:[N(e),` `,O.jsx(s,{children:f(e)})]}),O.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return O.jsxs(`li`,{children:[O.jsx(tr,{sheetCase:e}),O.jsxs(`div`,{children:[O.jsxs(`p`,{children:[ne.cases[t],` `,O.jsx(s,{children:se(t)})]}),O.jsx(D,{children:`\`${n}\``})]})]},t)})})]}),P={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},rr={L:1.25,R:1.25,D:1.35},ir=Math.PI-.35,ar=3*Math.PI/4,or=(e,t)=>e===`B`?ir:t===`F`?rr[e]:ar,sr={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},cr={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},lr=(e,t)=>[0,1,2].find(n=>P[e][n]===0&&P[t][n]===0),ur=(e,t,n)=>t.filter(t=>t!==cr[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),F=34*Math.PI/180,dr=28*Math.PI/180,I=1.5,L=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(dr)-t*Math.cos(dr)],R=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>P[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,L(s,r)})},ei=e=>[-1.15,1.15].map(t=>L([I-I/e,t,I],F)),ti=e=>L(P[e].map(e=>e*I),F),ni=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+P[n][t],0)),ri=(e,t,n)=>Object.entries(_(x(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=ni(Object.values(r)),a=n===3?1:I/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),z=`-`,ii=(e,t,n)=>{let{PLACES:r,turnColours:i}=m(n),a=i(r.map(({piece:e,face:n})=>t(d(e),n)?n:z).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*I/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===z?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-I)}))},B=({face:e,centre:t})=>t.map((t,n)=>P[e][n]===0?t:P[e][n]*I),V=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},ai=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},oi=(e,t)=>{let n=V(e),r=ai(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},si=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),ci=(e,t,n)=>{let r=V(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>si(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},li=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*I/i,c=B({face:t,centre:r}),l=e=>I-c.reduce((t,n,r)=>t+n*P[e][r],0),u=ur(t,o,l),d=l(u),f=or(t,u),p=(e,n)=>L(c.map((r,i)=>{let[a,o]=[P[t][i],P[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===lr(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},ui=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let o=n?-F:F,s=sr[n?`left`:`right`],c=new Map(t.map(a)),l=(r>3?ii:ri)(e,(e,t)=>!!c.get(e)?.includes(t),r);return{pages:ci(oi(l,s).filter(({face:e})=>i.includes(e)&&!s.includes(e)),l,s).map(e=>li(e,r,o,s)),sides:s.map(e=>({key:e,points:R(e,P[e].map(e=>e*I),I,o)})),stickers:l.filter(({face:e})=>s.includes(e)).map(({face:e,centre:t,...n})=>{let i=B({face:e,centre:t});return{...n,face:e,points:R(e,i,1.29/r,o),centre:L(i,o)}})}},H=`#16202c`,U=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),di=({turn:e,size:t})=>{let n=ei(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return O.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[O.jsx(`path`,{d:c,stroke:H,strokeWidth:.42}),O.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},ea=[`U`,`F`,`R`],ta={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},W=({letter:e,x:t,y:n,isOutside:r})=>O.jsxs(O.Fragment,{children:[r&&O.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:H,strokeWidth:.07}),O.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:H,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),na=({page:e,size:t})=>O.jsxs(`g`,{"data-page":e.face,children:[O.jsx(`polygon`,{points:U(e.points),fill:T.line,stroke:T.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>O.jsx(`polygon`,{points:U(n),fill:rt[t]??T.hidden,stroke:t?H:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>O.jsx(b,{letter:n,x:r,y:i,size:2.1/t},e))]}),ra=[-2.36,-2.36,2.36,2.36],ia=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ra.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},G=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=ui(e,t,{isLeft:n,size:r,open:a}),d=ia(u);return O.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>O.jsx(na,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>O.jsx(`polygon`,{points:U(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>O.jsx(`polygon`,{"data-sticker":t??`hidden`,points:U(n),fill:rt[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>O.jsx(b,{letter:t,x:n,y:i,size:2.1/r},e)),s&&ea.map(e=>{let[t,n]=ti(e);return O.jsx(W,{letter:e,x:t,y:n},e)}),s&&Object.entries(ta).map(([e,[t,n]])=>O.jsx(W,{letter:e,x:t,y:n,isOutside:!0},e)),o&&O.jsx(di,{turn:o,size:r})]})},aa=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=w(e);return O.jsxs(sn,{children:[O.jsx(`ol`,{children:t.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:S.blind.plan[e]})},e))}),O.jsxs(`figure`,{children:[O.jsx(it,{letterKind:e,title:r}),O.jsx(`figcaption`,{children:O.jsx(D,{children:n})})]})]})},K=({title:e,moves:t})=>O.jsxs(rn,{children:[e,` `,O.jsx(D,{children:`\`${t}\``})]}),q=({children:e})=>O.jsx(`code`,{dir:`ltr`,children:e}),J=({before:e,parts:t})=>O.jsxs(q,{children:[e&&O.jsxs(`span`,{children:[v(e),`: `]}),O.jsxs(`span`,{children:[`[`,t.map(v).join(`, `),`]`]})]}),Y=({groups:e})=>O.jsx(q,{children:e.map((e,t)=>O.jsxs(k.Fragment,{children:[t>0&&` `,O.jsx(`span`,{children:e.includes(` `)?`(${v(e)})`:v(e)})]},t))}),oa=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=y[e].steps.watch;return O.jsx(ln,{children:r.map((e,r)=>O.jsxs(`figure`,{children:[O.jsx(G,{setup:e,shown:t,open:n,size:3,label:S.cube}),O.jsx(`figcaption`,{children:O.jsx(D,{children:i[r]})})]},e))})},sa=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=S.blind.pairs;return O.jsxs(j,{"data-group":!0,children:[O.jsx(`h2`,{children:n}),O.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:e})},e))}),O.jsx(`h2`,{children:i}),O.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>O.jsxs(`li`,{children:[O.jsx(`span`,{dir:`ltr`,children:O.jsx(D,{children:`{${e}} {${t}}`})}),O.jsx(J,{...r}),O.jsx(Y,{groups:n})]},e+t))}),O.jsx(`p`,{children:O.jsx(D,{children:S.openSide})}),O.jsx(oa,{...t})]})},ca=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=S;return O.jsxs(j,{"data-group":!0,children:[O.jsx(`h2`,{children:t}),O.jsxs(`p`,{children:[O.jsx(D,{children:a.pairs.start(n)}),` `,O.jsx(D,{children:a.pairs.table})]}),O.jsx(cn,{children:i.map(({letters:e,...t},n)=>O.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[O.jsx(`b`,{children:e}),` `,O.jsx(J,{...t})]},e))}),r&&O.jsx(K,{title:a.repair,moves:r})]})},la=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=S;return O.jsxs(j,{"data-group":!0,children:[O.jsx(`h2`,{children:t}),O.jsxs(`header`,{children:[O.jsxs(`p`,{children:[O.jsx(D,{children:u.places(r,i)}),u.notes[n]&&O.jsxs(O.Fragment,{children:[` `,O.jsx(D,{children:u.notes[n]})]})]}),O.jsx(K,{title:u.swap,moves:a})]}),O.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>O.jsxs(`li`,{children:[O.jsx(D,{children:`{${e}}`}),t?O.jsx(q,{children:v(t)}):O.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&O.jsxs(O.Fragment,{children:[O.jsxs(`p`,{children:[O.jsx(D,{children:u.own}),` `,u.trade,l.map(([e,t])=>O.jsx(un,{children:O.jsx(D,{children:`{${e}} ⇄ {${t}}`})},e))]}),O.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>O.jsxs(`li`,{children:[O.jsx(D,{children:`{${e}}`}),O.jsx(Y,{groups:t})]},e))})]}),o&&O.jsx(K,{title:u.repair,moves:o})]})},ua=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:l}=w(r===`mini`?`both`:r),u=c(e),d=!a||u.length>0,f=a?ca:la;return O.jsxs(O.Fragment,{children:[n===0&&O.jsxs(O.Fragment,{children:[O.jsx(aa,{letterKind:r,plan:i}),d&&O.jsxs(A,{children:[!a&&O.jsx(`li`,{children:O.jsx(D,{children:S.blind.table})}),u.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:`\`${e}\` ${S.otherLetters[e]}`})},e))]}),a&&O.jsx(sa,{examples:o,pictures:s})]}),t.sections.map(e=>O.jsx(f,{section:e,title:l[e.name]},e.name))]})},da=ce`
  @page {
    margin: 8mm 11mm;
  }

  @media print {
    :root[data-theme],
    :root[data-theme] body {
      /* The edges of the paper are dark otherwise. */
      color-scheme: light;
      background: #ffffff;
    }
  }
`,X=({children:e})=>O.jsx(D,{children:`\`${e}\``}),eo=({moves:e,name:t})=>O.jsxs(rn,{children:[O.jsx(X,{children:e}),t&&O.jsx(`small`,{children:C.algorithms[t]})]}),to=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l}=t,{size:u}=e,d=k.useMemo(()=>e.isFlat&&h(x(r),e.figureId),[e,r]);return O.jsxs(`figure`,{"data-flat":e.isFlat,children:[d?O.jsx(E,{figure:d,kept:ee(d)}):O.jsx(G,{setup:r,shown:i,isLeft:c,open:l,size:u,label:S.cube}),O.jsxs(`figcaption`,{children:[n,o&&O.jsxs(O.Fragment,{children:[` `,O.jsx(`b`,{children:C.algorithms[o]})]}),s&&O.jsxs(O.Fragment,{children:[` `,O.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&O.jsx(`div`,{children:O.jsx(X,{children:a})})]})]})},no=({goal:e,size:t})=>{let n=e.isBelow?S.goalBelow:S.goal;return O.jsxs(nn,{children:[O.jsx(G,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),O.jsx(`figcaption`,{children:n})]})},ro=({stage:e,title:t})=>{let{cases:n,points:r}=S.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return O.jsxs(`section`,{children:[O.jsx(no,{goal:e.goal,size:e.size}),O.jsxs(`div`,{children:[O.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>O.jsx(eo,{moves:e,name:t},e)),O.jsx(`ul`,{children:r.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:e})},e))})]}),O.jsx(an,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>O.jsx(to,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},Z=[`U`,`D`,`F`,`B`,`R`,`L`],io=[`U`,`F`,`R`],ao=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],oo=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:io,so=({size:e})=>O.jsxs(tn,{children:[O.jsx(G,{setup:``,shown:oo(e),size:e,hasLetters:!0}),O.jsx(`ul`,{children:Z.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:`\`${e}\` ${S.letters[e]}`})},e))}),Object.entries(S.moves).map(([t,n])=>O.jsxs(`figure`,{children:[O.jsx(G,{setup:``,shown:ao,size:e,turn:t}),O.jsx(`figcaption`,{children:O.jsx(D,{children:n})})]},t))]}),co=({shown:e})=>{let{letters:t,moves:n,otherLetters:r}=S;return O.jsx(A,{children:[...Z.map(e=>`\`${e}\` ${t[e]}`),...Object.values(n),...o(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>O.jsx(`li`,{children:O.jsx(D,{children:e})},e))})},lo=({texts:e})=>O.jsx(en,{children:e.map(e=>O.jsx(`p`,{children:O.jsx(D,{children:e})},e))}),uo=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),es=({shown:e,page:t,index:n})=>O.jsxs(O.Fragment,{children:[n===0&&!e.isList&&!e.letters&&O.jsx(so,{size:t.stages[0].size}),O.jsx(lo,{texts:[...S.legends[t.id],...uo(t)?[S.openSide]:[]]}),n===0&&e.letters&&O.jsx(co,{shown:e}),t.stages.map(t=>O.jsx(ro,{stage:t,title:e.isList?N(t.id):y[t.id].title},t.id))]}),ts=({shown:e,page:t,index:n})=>O.jsxs(O.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&O.jsxs(O.Fragment,{children:[O.jsx(lo,{texts:S.lists[e.id]}),O.jsx(co,{shown:e})]}),t.groups.map(e=>O.jsx(nr,{group:e},e.lessonId))]}),ns=14,rs=({groups:e})=>e.flatMap(({cases:e})=>e).length<=ns,Q=({puzzle:e,level:t,letterKind:n})=>n?ie.blindPuzzle(de(e)):C.levels[t],$=({level:t,name:n,letterKind:r,pairsOf:i})=>i?`${n} – ${w(r).kinds[i]}`:n??e(t),is=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,c=!!t.groups,l=c||t.sections?.some(({pairs:e})=>e),u=n===0?`h1`:`p`;return O.jsxs(ut,{"data-is-roomy":c&&rs(t),"data-is-dense":i||r&&!c,children:[O.jsxs(dt,{children:[O.jsx(u,{children:Q(e)}),O.jsx(s,{children:$(e)}),l&&O.jsx(`span`,{"data-on-paper":!0,children:S.tick}),t.stages&&O.jsx(`span`,{children:S.pages[t.id]}),O.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),c&&O.jsx(ts,{shown:e,page:t,index:n}),t.stages&&O.jsx(es,{shown:e,page:t,index:n}),a&&O.jsx(ua,{shown:e,page:t,index:n})]})},as=({sheets:e,shown:t,onChoose:n})=>O.jsx(nt,{id:`sheet`,select:!0,size:`small`,label:S.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>O.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),os=e=>{k.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},ss=({puzzle:e,onBack:t})=>{let n=l(e),[i,a]=k.useState(()=>{let e=oe().isCoach?null:g().lastStep,t=ae.find(({key:t})=>t===e)?.lesson;return(n.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??n[0]).id}),o=n.find(({id:e})=>e===i);return os(o.letterKind?`${Q(o)} (${$(o)})`:Q(o)),O.jsxs(ct,{children:[O.jsx(re,{styles:da}),O.jsx(ot,{title:S.open,onBack:t}),O.jsxs(lt,{children:[n.length>1&&O.jsx(as,{sheets:n,shown:o,onChoose:a}),O.jsx(r,{variant:`contained`,startIcon:O.jsx(st,{}),sx:{minHeight:48},onClick:()=>window.print(),children:S.print})]}),O.jsx(`main`,{"data-theme":`light`,children:o.pages.map((e,t)=>O.jsx(is,{shown:o,page:e,index:t},`${i} ${e.id}`))})]})};export{ss as default};