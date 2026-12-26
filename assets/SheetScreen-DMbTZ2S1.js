import{$ as e,Ar as t,Bo as n,Ea as r,Fo as i,Fs as a,G as o,H as s,J as c,K as l,Mr as u,Nr as d,Ns as f,O as p,Os as m,Q as h,Tr as g,Vo as _,X as v,Y as ee,Z as te,Zi as ne,cr as re,da as y,di as ie,fa as ae,hs as b,is as oe,ja as se,nt as x,pa as ce,ps as le,pt as S,q as ue,u as de,ua as et,xr as tt,zo as C}from"./index-DYqeAI2j.js";import{t as nt}from"./TextField-CzWO0YRm.js";import{a as w,i as T,n as rt,o as it,t as at}from"./FlatFigure-BwxWjXgG.js";import{n as E,r as ot}from"./LessonText-CzA9ReRs.js";import{t as st}from"./TopBar-CMyDm_E1.js";var D=et(),ct=ne(D.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),O=a(f(),1),lt=y.div`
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
`,ut=y.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,dt=y(ot)`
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
`,en=y.header`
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
`,tn=y.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,nn=y.div`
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
`,rn=y.figure`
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
`,k=y.div`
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
`,an=y.div`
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
    ${p}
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
`,A=y.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,on=y.section`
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
  ${p}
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
`,sn=y.div`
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
`,j=y.section`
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
`,cn=y.ul`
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
`,ln=y.div`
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
`,un=y.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,M=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,dn=(e,t)=>{let n=new Map(i(t).shown.map(C));return{size:3,stickers:Object.entries(_(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:M(r,`L`,`R`),row:M(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},N=e=>g[e].title.replace(/^\d+\.\s/,``),er=[`topCorners`,`winterTop`],tr=({sheetCase:e})=>{let{stageId:t,algorithm:n}=e,r=O.useMemo(()=>{let e=b(le(n));return er.includes(t)?dn(e,t):te(t)?v(e,t):null},[t,n]);return r?D.jsx(at,{figure:r}):D.jsx(de,{trainerCase:e})},nr=({group:{lessonId:e,cases:t}})=>D.jsxs(on,{"data-group":!0,children:[D.jsxs(`h2`,{children:[N(e),` `,D.jsx(s,{children:h(e)})]}),D.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return D.jsxs(`li`,{children:[D.jsx(tr,{sheetCase:e}),D.jsxs(`div`,{children:[D.jsxs(`p`,{children:[u.cases[t],` `,D.jsx(s,{children:ue(t)})]}),D.jsx(E,{children:`\`${n}\``})]})]},t)})})]}),P={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},rr={L:1.25,R:1.25,D:1.35},ir=Math.PI-.35,ar=3*Math.PI/4,or=(e,t)=>e===`B`?ir:t===`F`?rr[e]:ar,sr={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},cr={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},lr=(e,t)=>[0,1,2].find(n=>P[e][n]===0&&P[t][n]===0),ur=(e,t,n)=>t.filter(t=>t!==cr[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),F=34*Math.PI/180,dr=28*Math.PI/180,I=1.5,L=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(dr)-t*Math.cos(dr)],R=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>P[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,L(s,r)})},ei=e=>[-1.15,1.15].map(t=>L([I-I/e,t,I],F)),ti=e=>L(P[e].map(e=>e*I),F),ni=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+P[n][t],0)),ri=(e,t,n)=>Object.entries(_(b(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=ni(Object.values(r)),a=n===3?1:I/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),z=`-`,ii=(e,t,r)=>{let{PLACES:i,turnColours:a}=oe(r),o=a(i.map(({piece:e,face:r})=>t(n(e),r)?r:z).join(``),e),s=[...new Set(i.map(({position:e})=>e[0]))];s.sort((e,t)=>e-t);let c=2*I/r;return i.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:o[e]===z?null:o[e],centre:n.map(e=>(s.indexOf(e)+.5)*c-I)}))},B=({face:e,centre:t})=>t.map((t,n)=>P[e][n]===0?t:P[e][n]*I),V=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},ai=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},oi=(e,t)=>{let n=V(e),r=ai(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},si=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),ci=(e,t,n)=>{let r=V(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>si(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},li=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*I/i,c=B({face:t,centre:r}),l=e=>I-c.reduce((t,n,r)=>t+n*P[e][r],0),u=ur(t,o,l),d=l(u),f=or(t,u),p=(e,n)=>L(c.map((r,i)=>{let[a,o]=[P[t][i],P[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===lr(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},ui=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-F:F,o=sr[n?`left`:`right`],s=new Map(t.map(C)),c=(r>3?ii:ri)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:ci(oi(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>li(e,r,a,o)),sides:o.map(e=>({key:e,points:R(e,P[e].map(e=>e*I),I,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=B({face:e,centre:t});return{...n,face:e,points:R(e,i,1.29/r,a),centre:L(i,a)}})}},H=`#16202c`,U=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),di=({turn:e,size:t})=>{let n=ei(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return D.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[D.jsx(`path`,{d:c,stroke:H,strokeWidth:.42}),D.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},ea=[`U`,`F`,`R`],ta={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},W=({letter:e,x:t,y:n,isOutside:r})=>D.jsxs(D.Fragment,{children:[r&&D.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:H,strokeWidth:.07}),D.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:H,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),na=({page:e,size:t})=>D.jsxs(`g`,{"data-page":e.face,children:[D.jsx(`polygon`,{points:U(e.points),fill:T.line,stroke:T.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>D.jsx(`polygon`,{points:U(n),fill:rt[t]??T.hidden,stroke:t?H:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>D.jsx(S,{letter:n,x:r,y:i,size:2.1/t},e))]}),ra=[-2.36,-2.36,2.36,2.36],ia=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=ra.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},G=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=ui(e,t,{isLeft:n,size:r,open:a}),d=ia(u);return D.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>D.jsx(na,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>D.jsx(`polygon`,{points:U(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>D.jsx(`polygon`,{"data-sticker":t??`hidden`,points:U(n),fill:rt[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>D.jsx(S,{letter:t,x:n,y:i,size:2.1/r},e)),s&&ea.map(e=>{let[t,n]=ti(e);return D.jsx(W,{letter:e,x:t,y:n},e)}),s&&Object.entries(ta).map(([e,[t,n]])=>D.jsx(W,{letter:e,x:t,y:n,isOutside:!0},e)),o&&D.jsx(di,{turn:o,size:r})]})},aa=({letterKind:e,plan:n})=>{let{mapText:r,mapTitle:i}=w(e);return D.jsxs(sn,{children:[D.jsx(`ol`,{children:n.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:t.blind.plan[e]})},e))}),D.jsxs(`figure`,{children:[D.jsx(it,{letterKind:e,title:i}),D.jsx(`figcaption`,{children:D.jsx(E,{children:r})})]})]})},K=({title:e,moves:t})=>D.jsxs(k,{children:[e,` `,D.jsx(E,{children:`\`${t}\``})]}),q=({children:e})=>D.jsx(`code`,{dir:`ltr`,children:e}),J=({before:e,parts:t})=>D.jsxs(q,{children:[e&&D.jsxs(`span`,{children:[x(e),`: `]}),D.jsxs(`span`,{children:[`[`,t.map(x).join(`, `),`]`]})]}),Y=({groups:e})=>D.jsx(q,{children:e.map((e,t)=>D.jsxs(O.Fragment,{children:[t>0&&` `,D.jsx(`span`,{children:e.includes(` `)?`(${x(e)})`:x(e)})]},t))}),oa=({lessonId:e,shown:n,open:r,setups:i})=>{let{notes:a}=g[e].steps.watch;return D.jsx(ln,{children:i.map((e,i)=>D.jsxs(`figure`,{children:[D.jsx(G,{setup:e,shown:n,open:r,size:3,label:t.cube}),D.jsx(`figcaption`,{children:D.jsx(E,{children:a[i]})})]},e))})},sa=({examples:e,pictures:n})=>{let{title:r,points:i,written:a}=t.blind.pairs;return D.jsxs(j,{"data-group":!0,children:[D.jsx(`h2`,{children:r}),D.jsx(`ul`,{"data-has-points":!0,children:i.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:e})},e))}),D.jsx(`h2`,{children:a}),D.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>D.jsxs(`li`,{children:[D.jsx(`span`,{dir:`ltr`,children:D.jsx(E,{children:`{${e}} {${t}}`})}),D.jsx(J,{...r}),D.jsx(Y,{groups:n})]},e+t))}),D.jsx(`p`,{children:D.jsx(E,{children:t.openSide})}),D.jsx(oa,{...n})]})},ca=({section:e,title:n})=>{let{start:r,repair:i,pairs:a}=e,{blind:o}=t;return D.jsxs(j,{"data-group":!0,children:[D.jsx(`h2`,{children:n}),D.jsxs(`p`,{children:[D.jsx(E,{children:o.pairs.start(r)}),` `,D.jsx(E,{children:o.pairs.table})]}),D.jsx(cn,{children:a.map(({letters:e,...t},n)=>D.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==a[n-1]?.letters[0],children:[D.jsx(`b`,{children:e}),` `,D.jsx(J,{...t})]},e))}),i&&D.jsx(K,{title:o.repair,moves:i})]})},la=({section:e,title:n})=>{let{kind:r,start:i,spot:a,swap:o,repair:s,letters:c,own:l,trades:u}=e,{blind:d}=t;return D.jsxs(j,{"data-group":!0,children:[D.jsx(`h2`,{children:n}),D.jsxs(`header`,{children:[D.jsxs(`p`,{children:[D.jsx(E,{children:d.places(i,a)}),d.notes[r]&&D.jsxs(D.Fragment,{children:[` `,D.jsx(E,{children:d.notes[r]})]})]}),D.jsx(K,{title:d.swap,moves:o})]}),D.jsx(`ul`,{"data-columns":e.numColumns,children:c.map(({letter:e,moves:t})=>D.jsxs(`li`,{children:[D.jsx(E,{children:`{${e}}`}),t?D.jsx(q,{children:x(t)}):D.jsx(`span`,{children:d.onlySwap})]},e))}),l.length>0&&D.jsxs(D.Fragment,{children:[D.jsxs(`p`,{children:[D.jsx(E,{children:d.own}),` `,d.trade,u.map(([e,t])=>D.jsx(un,{children:D.jsx(E,{children:`{${e}} ⇄ {${t}}`})},e))]}),D.jsx(`ul`,{"data-is-wide":!0,children:l.map(({letter:e,parts:t})=>D.jsxs(`li`,{children:[D.jsx(E,{children:`{${e}}`}),D.jsx(Y,{groups:t})]},e))})]}),s&&D.jsx(K,{title:d.repair,moves:s})]})},ua=({shown:e,page:n,index:r})=>{let{letterKind:i,plan:a,pairsOf:o,examples:s,pictures:l}=e,{kinds:u}=w(i===`mini`?`both`:i),d=c(e),f=!o||d.length>0,p=o?ca:la;return D.jsxs(D.Fragment,{children:[r===0&&D.jsxs(D.Fragment,{children:[D.jsx(aa,{letterKind:i,plan:a}),f&&D.jsxs(A,{children:[!o&&D.jsx(`li`,{children:D.jsx(E,{children:t.blind.table})}),d.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:`\`${e}\` ${t.otherLetters[e]}`})},e))]}),o&&D.jsx(sa,{examples:s,pictures:l})]}),n.sections.map(e=>D.jsx(p,{section:e,title:u[e.name]},e.name))]})},da=ce`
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
`,X=({children:e})=>D.jsx(E,{children:`\`${e}\``}),eo=({moves:e,name:t})=>D.jsxs(k,{children:[D.jsx(X,{children:e}),t&&D.jsx(`small`,{children:d.algorithms[t]})]}),to=({stage:e,sheetCase:n,text:r})=>{let{setup:i,shown:a,moves:o,name:s,times:c,isLeft:l,open:u}=n,{size:f}=e,p=O.useMemo(()=>e.isFlat&&v(b(i),e.figureId),[e,i]);return D.jsxs(`figure`,{"data-flat":e.isFlat,children:[p?D.jsx(at,{figure:p,kept:ee(p)}):D.jsx(G,{setup:i,shown:a,isLeft:l,open:u,size:f,label:t.cube}),D.jsxs(`figcaption`,{children:[r,s&&D.jsxs(D.Fragment,{children:[` `,D.jsx(`b`,{children:d.algorithms[s]})]}),c&&D.jsxs(D.Fragment,{children:[` `,D.jsxs(`b`,{dir:`ltr`,children:[`×`,c]})]}),o&&!s&&D.jsx(`div`,{children:D.jsx(X,{children:o})})]})]})},no=({goal:e,size:n})=>{let r=e.isBelow?t.goalBelow:t.goal;return D.jsxs(rn,{children:[D.jsx(G,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:n,label:r}),D.jsx(`figcaption`,{children:r})]})},ro=({stage:e,title:n})=>{let{cases:r,points:i}=t.stages[e.id],a=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return D.jsxs(`section`,{children:[D.jsx(no,{goal:e.goal,size:e.size}),D.jsxs(`div`,{children:[D.jsx(`h2`,{children:n}),a.map(({moves:e,name:t})=>D.jsx(eo,{moves:e,name:t},e)),D.jsx(`ul`,{children:i.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:e})},e))})]}),D.jsx(an,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>D.jsx(to,{stage:e,sheetCase:t,text:r[t.id]},t.id))})]})},Z=[`U`,`D`,`F`,`B`,`R`,`L`],io=[`U`,`F`,`R`],ao=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],oo=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:io,so=({size:e})=>D.jsxs(nn,{children:[D.jsx(G,{setup:``,shown:oo(e),size:e,hasLetters:!0}),D.jsx(`ul`,{children:Z.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:`\`${e}\` ${t.letters[e]}`})},e))}),Object.entries(t.moves).map(([t,n])=>D.jsxs(`figure`,{children:[D.jsx(G,{setup:``,shown:ao,size:e,turn:t}),D.jsx(`figcaption`,{children:D.jsx(E,{children:n})})]},t))]}),co=({shown:e})=>{let{letters:n,moves:r,otherLetters:i}=t;return D.jsx(A,{children:[...Z.map(e=>`\`${e}\` ${n[e]}`),...Object.values(r),...o(e).map(e=>`\`${e}\` ${i[e]}`)].map(e=>D.jsx(`li`,{children:D.jsx(E,{children:e})},e))})},lo=({texts:e})=>D.jsx(tn,{children:e.map(e=>D.jsx(`p`,{children:D.jsx(E,{children:e})},e))}),uo=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),es=({shown:e,page:n,index:r})=>D.jsxs(D.Fragment,{children:[r===0&&!e.isList&&!e.letters&&D.jsx(so,{size:n.stages[0].size}),D.jsx(lo,{texts:[...t.legends[n.id],...uo(n)?[t.openSide]:[]]}),r===0&&e.letters&&D.jsx(co,{shown:e}),n.stages.map(t=>D.jsx(ro,{stage:t,title:e.isList?N(t.id):g[t.id].title},t.id))]}),ts=({shown:e,page:n,index:r})=>D.jsxs(D.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===r&&D.jsxs(D.Fragment,{children:[D.jsx(lo,{texts:t.lists[e.id]}),D.jsx(co,{shown:e})]}),n.groups.map(e=>D.jsx(nr,{group:e},e.lessonId))]}),ns=14,rs=({groups:e})=>e.flatMap(({cases:e})=>e).length<=ns,Q=({puzzle:e,level:t,letterKind:n})=>n?tt.blindPuzzle(se(e)):d.levels[t],$=({level:t,name:n,letterKind:r,pairsOf:i})=>i?`${n} – ${w(r).kinds[i]}`:n??e(t),is=({shown:e,page:n,index:r})=>{let{isList:i,isDense:a,letterKind:o,pages:c}=e,l=!!n.groups,u=l||n.sections?.some(({pairs:e})=>e),d=r===0?`h1`:`p`;return D.jsxs(dt,{"data-is-roomy":l&&rs(n),"data-is-dense":a||i&&!l,children:[D.jsxs(en,{children:[D.jsx(d,{children:Q(e)}),D.jsx(s,{children:$(e)}),u&&D.jsx(`span`,{"data-on-paper":!0,children:t.tick}),n.stages&&D.jsx(`span`,{children:t.pages[n.id]}),D.jsxs(`span`,{dir:`ltr`,children:[r+1,` / `,c.length]})]}),l&&D.jsx(ts,{shown:e,page:n,index:r}),n.stages&&D.jsx(es,{shown:e,page:n,index:r}),o&&D.jsx(ua,{shown:e,page:n,index:r})]})},as=({sheets:e,shown:n,onChoose:r})=>D.jsx(nt,{id:`sheet`,select:!0,size:`small`,label:t.choose,value:n.id,onChange:e=>r(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>D.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),os=e=>{O.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},ss=({puzzle:e,onBack:n})=>{let i=l(e),[a,o]=O.useState(()=>{let e=m().isCoach?null:re().lastStep,t=r.find(({key:t})=>t===e)?.lesson;return(i.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??i[0]).id}),s=i.find(({id:e})=>e===a);return os(s.letterKind?`${Q(s)} (${$(s)})`:Q(s)),D.jsxs(lt,{children:[D.jsx(ae,{styles:da}),D.jsx(st,{title:t.open,onBack:n}),D.jsxs(ut,{children:[i.length>1&&D.jsx(as,{sheets:i,shown:s,onChoose:o}),D.jsx(ie,{variant:`contained`,startIcon:D.jsx(ct,{}),sx:{minHeight:48},onClick:()=>window.print(),children:t.print})]}),D.jsx(`main`,{"data-theme":`light`,children:s.pages.map((e,t)=>D.jsx(is,{shown:s,page:e,index:t},`${a} ${e.id}`))})]})};export{ss as default};