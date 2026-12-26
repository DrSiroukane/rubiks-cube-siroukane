import{$ as e,$n as t,$o as n,As as r,Bo as i,Da as a,Er as o,Fs as s,G as c,Go as l,H as u,Ho as d,Io as f,J as p,K as m,Kn as h,Ko as g,Ls as ee,Ma as te,Nr as ne,O as _,Pr as v,Q as re,Qi as ie,Qn as ae,Sr as oe,Uo as se,Vo as ce,Wn as le,X as ue,Xn as de,Y as et,Yn as tt,Z as nt,_s as y,da as rt,fa as b,fi as it,hs as at,jr as x,lr as ot,ma as st,nt as S,os as ct,pa as lt,pt as C,q as ut,qo as dt,tr as en,u as tn}from"./index-C00vUCic.js";import{t as nn}from"./TextField-DPOsrQcE.js";import{a as w,i as T,n as E,o as rn,t as an}from"./FlatFigure-CIxrRqdy.js";import{n as D,r as on}from"./LessonText-C9j2555l.js";import{t as sn}from"./TopBar-JqLt_dQ4.js";import{i as cn,r as ln}from"./triangles-1PCoucd9.js";var O=rt(),un=ie(O.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),k=ee(s(),1),dn=b.div`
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
`,er=b.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,tr=b(on)`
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
`,nr=b.header`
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
`,rr=b.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,ir=b.div`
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
`,ar=b.figure`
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
`,or=b.div`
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
`,sr=b.div`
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
    ${_}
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
`,cr=b.ul`
  && {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1rem 1rem;
    margin: 0;
    padding: 0 0 0.6rem;
    list-style: none;
    font-size: 0.9em;
  }
`,lr=b.section`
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
  ${_}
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
`,ur=b.div`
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
`,A=b.section`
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
`,dr=b.ul`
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
`,ei=b.div`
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
`,ti=b.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,j=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,ni=(e,t)=>{let n=new Map(f(t).shown.map(i));return{size:3,stickers:Object.entries(d(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:j(r,`L`,`R`),row:j(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},M=e=>o[e].title.replace(/^\d+\.\s/,``),ri=[`topCorners`,`winterTop`],ii=({sheetCase:e})=>{let{stageId:t,algorithm:n}=e,r=k.useMemo(()=>{let e=y(at(n));return ri.includes(t)?ni(e,t):nt(t)?ue(e,t):null},[t,n]);return r?O.jsx(an,{figure:r}):O.jsx(tn,{trainerCase:e})},ai=({group:{lessonId:e,cases:t}})=>O.jsxs(lr,{"data-group":!0,children:[O.jsxs(`h2`,{children:[M(e),` `,O.jsx(u,{children:re(e)})]}),O.jsx(`ul`,{children:t.map(e=>{let{id:t,algorithm:n}=e;return O.jsxs(`li`,{children:[O.jsx(ii,{sheetCase:e}),O.jsxs(`div`,{children:[O.jsxs(`p`,{children:[ne.cases[t],` `,O.jsx(u,{children:ut(t)})]}),O.jsx(D,{children:`\`${n}\``})]})]},t)})})]}),N={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},oi={L:1.25,R:1.25,D:1.35},si=Math.PI-.35,ci=3*Math.PI/4,li=(e,t)=>e===`B`?si:t===`F`?oi[e]:ci,ui={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},di={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},ea=(e,t)=>[0,1,2].find(n=>N[e][n]===0&&N[t][n]===0),ta=(e,t,n)=>t.filter(t=>t!==di[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),P=34*Math.PI/180,F=28*Math.PI/180,I=1.5,L=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(F)-t*Math.cos(F)],na=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>N[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,L(s,r)})},ra=e=>[-1.15,1.15].map(t=>L([I-I/e,t,I],P)),ia=e=>L(N[e].map(e=>e*I),P),aa=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+N[n][t],0)),oa=(e,t,n)=>Object.entries(d(y(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=aa(Object.values(r)),a=n===3?1:I/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),sa=`-`,ca=(e,t,n)=>{let{PLACES:r,turnColours:i}=ct(n),a=i(r.map(({piece:e,face:n})=>t(ce(e),n)?n:sa).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*I/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===sa?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-I)}))},la=({face:e,centre:t})=>t.map((t,n)=>N[e][n]===0?t:N[e][n]*I),ua=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},da=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},eo=(e,t)=>{let n=ua(e),r=da(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},to=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),no=(e,t,n)=>{let r=ua(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>to(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},ro=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*I/i,c=la({face:t,centre:r}),l=e=>I-c.reduce((t,n,r)=>t+n*N[e][r],0),u=ta(t,o,l),d=l(u),f=li(t,u),p=(e,n)=>L(c.map((r,i)=>{let[a,o]=[N[t][i],N[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===ea(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},io=(e,t,{isLeft:n=!1,size:r=3,open:a=``}={})=>{let o=n?-P:P,s=ui[n?`left`:`right`],c=new Map(t.map(i)),l=(r>3?ca:oa)(e,(e,t)=>!!c.get(e)?.includes(t),r);return{pages:no(eo(l,s).filter(({face:e})=>a.includes(e)&&!s.includes(e)),l,s).map(e=>ro(e,r,o,s)),sides:s.map(e=>({key:e,points:na(e,N[e].map(e=>e*I),I,o)})),stickers:l.filter(({face:e})=>s.includes(e)).map(({face:e,centre:t,...n})=>{let i=la({face:e,centre:t});return{...n,face:e,points:na(e,i,1.29/r,o),centre:L(i,o)}})}},R=`#16202c`,z=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),ao=({turn:e,size:t})=>{let n=ra(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return O.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[O.jsx(`path`,{d:c,stroke:R,strokeWidth:.42}),O.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},oo=[`U`,`F`,`R`],so={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},B=({letter:e,x:t,y:n,isOutside:r})=>O.jsxs(O.Fragment,{children:[r&&O.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:R,strokeWidth:.07}),O.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:R,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),co=({page:e,size:t})=>O.jsxs(`g`,{"data-page":e.face,children:[O.jsx(`polygon`,{points:z(e.points),fill:T.line,stroke:T.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>O.jsx(`polygon`,{points:z(n),fill:E[t]??T.hidden,stroke:t?R:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>O.jsx(C,{letter:n,x:r,y:i,size:2.1/t},e))]}),lo=[-2.36,-2.36,2.36,2.36],uo=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=lo.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},V=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=io(e,t,{isLeft:n,size:r,open:a}),d=uo(u);return O.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>O.jsx(co,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>O.jsx(`polygon`,{points:z(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>O.jsx(`polygon`,{"data-sticker":t??`hidden`,points:z(n),fill:E[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>O.jsx(C,{letter:t,x:n,y:i,size:2.1/r},e)),s&&oo.map(e=>{let[t,n]=ia(e);return O.jsx(B,{letter:e,x:t,y:n},e)}),s&&Object.entries(so).map(([e,[t,n]])=>O.jsx(B,{letter:e,x:t,y:n,isOutside:!0},e)),o&&O.jsx(ao,{turn:o,size:r})]})},es=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=w(e);return O.jsxs(ur,{children:[O.jsx(`ol`,{children:t.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:x.blind.plan[e]})},e))}),O.jsxs(`figure`,{children:[O.jsx(rn,{letterKind:e,title:r}),O.jsx(`figcaption`,{children:O.jsx(D,{children:n})})]})]})},H=({title:e,moves:t})=>O.jsxs(or,{children:[e,` `,O.jsx(D,{children:`\`${t}\``})]}),U=({children:e})=>O.jsx(`code`,{dir:`ltr`,children:e}),W=({before:e,parts:t})=>O.jsxs(U,{children:[e&&O.jsxs(`span`,{children:[S(e),`: `]}),O.jsxs(`span`,{children:[`[`,t.map(S).join(`, `),`]`]})]}),G=({groups:e})=>O.jsx(U,{children:e.map((e,t)=>O.jsxs(k.Fragment,{children:[t>0&&` `,O.jsx(`span`,{children:e.includes(` `)?`(${S(e)})`:S(e)})]},t))}),ts=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=o[e].steps.watch;return O.jsx(ei,{children:r.map((e,r)=>O.jsxs(`figure`,{children:[O.jsx(V,{setup:e,shown:t,open:n,size:3,label:x.cube}),O.jsx(`figcaption`,{children:O.jsx(D,{children:i[r]})})]},e))})},ns=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=x.blind.pairs;return O.jsxs(A,{"data-group":!0,children:[O.jsx(`h2`,{children:n}),O.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:e})},e))}),O.jsx(`h2`,{children:i}),O.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>O.jsxs(`li`,{children:[O.jsx(`span`,{dir:`ltr`,children:O.jsx(D,{children:`{${e}} {${t}}`})}),O.jsx(W,{...r}),O.jsx(G,{groups:n})]},e+t))}),O.jsx(`p`,{children:O.jsx(D,{children:x.openSide})}),O.jsx(ts,{...t})]})},rs=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=x;return O.jsxs(A,{"data-group":!0,children:[O.jsx(`h2`,{children:t}),O.jsxs(`p`,{children:[O.jsx(D,{children:a.pairs.start(n)}),` `,O.jsx(D,{children:a.pairs.table})]}),O.jsx(dr,{children:i.map(({letters:e,...t},n)=>O.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[O.jsx(`b`,{children:e}),` `,O.jsx(W,{...t})]},e))}),r&&O.jsx(H,{title:a.repair,moves:r})]})},is=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=x;return O.jsxs(A,{"data-group":!0,children:[O.jsx(`h2`,{children:t}),O.jsxs(`header`,{children:[O.jsxs(`p`,{children:[O.jsx(D,{children:u.places(r,i)}),u.notes[n]&&O.jsxs(O.Fragment,{children:[` `,O.jsx(D,{children:u.notes[n]})]})]}),O.jsx(H,{title:u.swap,moves:a})]}),O.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>O.jsxs(`li`,{children:[O.jsx(D,{children:`{${e}}`}),t?O.jsx(U,{children:S(t)}):O.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&O.jsxs(O.Fragment,{children:[O.jsxs(`p`,{children:[O.jsx(D,{children:u.own}),` `,u.trade,l.map(([e,t])=>O.jsx(ti,{children:O.jsx(D,{children:`{${e}} ⇄ {${t}}`})},e))]}),O.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>O.jsxs(`li`,{children:[O.jsx(D,{children:`{${e}}`}),O.jsx(G,{groups:t})]},e))})]}),o&&O.jsx(H,{title:u.repair,moves:o})]})},as=({shown:e,page:t,index:n})=>{let{letterKind:r,plan:i,pairsOf:a,examples:o,pictures:s}=e,{kinds:c}=w(r===`mini`?`both`:r),l=p(e),u=!a||l.length>0,d=a?rs:is;return O.jsxs(O.Fragment,{children:[n===0&&O.jsxs(O.Fragment,{children:[O.jsx(es,{letterKind:r,plan:i}),u&&O.jsxs(cr,{children:[!a&&O.jsx(`li`,{children:O.jsx(D,{children:x.blind.table})}),l.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:`\`${e}\` ${x.otherLetters[e]}`})},e))]}),a&&O.jsx(ns,{examples:o,pictures:s})]}),t.sections.map(e=>O.jsx(d,{section:e,title:c[e.name]},e.name))]})},K=3/Math.sqrt(3),os=3*Math.sqrt(2/3),q=-os/4,J={U:[0,os+q,0],L:[-1.5,q,K/2],R:[1.5,q,K/2],B:[0,q,-K]},ss={above:{turn:0,tilt:84},below:{turn:0,tilt:-38},front:{turn:36,tilt:28}},cs=.84,ls=e=>e*Math.PI/180,Y=e=>{let t=ls(ss[e].turn),n=ls(ss[e].tilt);return([e,r,i])=>{let a=e*Math.sin(t)+i*Math.cos(t);return[e*Math.cos(t)-i*Math.sin(t),a*Math.sin(n)-r*Math.cos(n)]}},us=e=>e[0].map((t,n)=>e.reduce((e,t)=>e+t[n],0)/e.length),ds=({key:e,points:[[n,r],[i,a],[o,s]]})=>{let c=(o-n)*(a-r)-(s-r)*(i-n);return(t(e)?-c:c)>.1},ec=e=>us(Object.entries(dt).filter(([t])=>!e.includes(t)).map(([,e])=>J[e])),tc=(e,t)=>{let n=d(e),r=e=>t(ec(e)),i=e=>Object.values(n[e]),a=e=>i(e).every(t=>e.includes(t));return{arrows:l.filter(e=>!a(e)).map(e=>({key:e,from:r(i(e)),to:r(e)})),ticks:l.filter(e=>Object.entries(n[e]).every(([e,t])=>e===t)).map(e=>({key:e,at:r(e)}))}},nc=e=>{let t=Y(e);return Object.entries(J).map(([e,n])=>({letter:e,at:t(n)}))},rc=(e,t)=>{let n=Y(e),{L:r,R:i,U:a}=J,o=t?.17:.52,s=e=>n(i.map((t,n)=>t+(e[n]-t)*o));return[s(r),s(a)]},ic=(e,t,{view:r=`above`,hasWays:i}={})=>{let a=Y(r),o=n(e),s=en(o),c=tt(o,t),l=h.map(e=>({key:e,points:[...le[e]].map(e=>a(J[e]))})).filter(ds),u=Object.fromEntries(l.map(({key:e,points:t})=>[e,ln(t,cs)]));return{sides:l,stickers:s.flatMap((e,t)=>{let n=u[ae(t)];return n?[{key:t,letter:c.includes(t)?e:null,...n[de(t)]}]:[]}),...i?tc(o,a):{arrows:[],ticks:[]}}},X=`#16202c`,ac=({from:e,to:t,gap:n=0,head:r=.24})=>{let i=Math.hypot(t[0]-e[0],t[1]-e[1])-2*n,a=Math.atan2(t[1]-e[1],t[0]-e[0])*180/Math.PI,o=[`M0,0 H${i}`,`M${i-r},${-.8*r} L${i},0 L${i-r},${.8*r}`].join(` `);return O.jsxs(`g`,{"data-arrow":!0,transform:`translate(${e}) rotate(${a}) translate(${n} 0)`,fill:`none`,strokeLinecap:`round`,children:[O.jsx(`path`,{d:o,stroke:X,strokeWidth:.2}),O.jsx(`path`,{d:o,stroke:`#ffffff`,strokeWidth:.09})]})},oc=({at:e})=>O.jsxs(`g`,{"data-tick":!0,transform:`translate(${e})`,children:[O.jsx(`circle`,{r:.21,fill:`#ffffff`,stroke:X,strokeWidth:.035}),O.jsx(`path`,{d:`M-0.1,0.01 L-0.025,0.09 L0.11,-0.08`,fill:`none`,stroke:X,strokeWidth:.06,strokeLinecap:`round`})]}),sc=.07,cc=.62,lc=(e,t)=>{let[n,r]=[0,1].map(n=>Math.min(...e.map(e=>e[n]))-t),[i,a]=[0,1].map(n=>Math.max(...e.map(e=>e[n]))+t);return[n,r,i-n,a-r].map(e=>e.toFixed(2)).join(` `)},uc=({letter:e,at:t})=>{let n=1+.36/Math.hypot(...t);return O.jsx(`text`,{x:t[0]*n,y:t[1]*n,dy:`0.36em`,textAnchor:`middle`,fontSize:.6,fontWeight:700,fill:X,children:e})},Z=({setup:e,shown:t,view:n=`above`,label:r,turn:i,hasWays:a,hasLetters:o})=>{let{sides:s,stickers:c,arrows:l,ticks:u}=ic(e,t,{view:n,hasWays:a}),d=i&&rc(n,i===`tip`),[f,p]=i===`back`?d.toReversed():d||[];return O.jsxs(`svg`,{viewBox:lc(s.flatMap(({points:e})=>e),o?cc:sc),...r?{role:`img`,"aria-label":r}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[s.map(({key:e,points:t})=>O.jsx(`polygon`,{points:cn(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),c.map(({key:e,letter:t,points:n})=>O.jsx(`polygon`,{"data-sticker":t??`hidden`,points:n,fill:E[t]??`#5b616b`},e)),c.map(({key:e,letter:t,middle:[n,r]})=>O.jsx(C,{letter:t,x:n,y:r,size:.55},e)),l.map(({key:e,...t})=>O.jsx(ac,{...t,gap:.26,head:.17},e)),u.map(({key:e,at:t})=>O.jsx(oc,{at:t},e)),i&&O.jsx(ac,{from:f,to:p}),o&&nc(n).map(({letter:e,at:t})=>O.jsx(uc,{letter:e,at:t},e))]})},dc=st`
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
`,el=({children:e})=>O.jsx(D,{children:`\`${e}\``}),tl=({moves:e,name:t})=>O.jsxs(or,{children:[O.jsx(el,{children:e}),t&&O.jsx(`small`,{children:v.algorithms[t]})]}),nl=({stage:e,sheetCase:t,text:n})=>{let{setup:r,shown:i,moves:a,name:o,times:s,isLeft:c,open:l,hasWays:u}=t,{size:d}=e,f=k.useMemo(()=>e.isFlat&&ue(y(r),e.figureId),[e,r]);return O.jsxs(`figure`,{"data-flat":e.isFlat,children:[f&&O.jsx(an,{figure:f,kept:et(f)}),d===`pyraminx`&&O.jsx(Z,{setup:r,shown:i,hasWays:u,label:x.pyramid.picture}),!f&&d!==`pyraminx`&&O.jsx(V,{setup:r,shown:i,isLeft:c,open:l,size:d,label:x.cube}),O.jsxs(`figcaption`,{children:[n,o&&O.jsxs(O.Fragment,{children:[` `,O.jsx(`b`,{children:v.algorithms[o]})]}),s&&O.jsxs(O.Fragment,{children:[` `,O.jsxs(`b`,{dir:`ltr`,children:[`×`,s]})]}),a&&!o&&O.jsx(`div`,{children:O.jsx(el,{children:a})})]})]})},rl=({goal:e,size:t})=>{let n=e.isBelow?x.goalBelow:x.goal;return O.jsxs(ar,{children:[t===`pyraminx`?O.jsx(Z,{setup:e.setup,shown:e.shown,view:e.isBelow?`below`:`above`,label:n}):O.jsx(V,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),O.jsx(`figcaption`,{children:n})]})},il=({stage:e,title:t})=>{let{cases:n,points:r}=x.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return O.jsxs(`section`,{children:[O.jsx(rl,{goal:e.goal,size:e.size}),O.jsxs(`div`,{children:[O.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>O.jsx(tl,{moves:e,name:t},e)),O.jsx(`ul`,{children:r.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:e})},e))})]}),O.jsx(sr,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>O.jsx(nl,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},al=[`U`,`D`,`F`,`B`,`R`,`L`],ol=[`U`,`F`,`R`],sl=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],cl=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:ol,ll=({size:e})=>O.jsxs(ir,{children:[O.jsx(V,{setup:``,shown:cl(e),size:e,hasLetters:!0}),O.jsx(`ul`,{children:al.map(e=>O.jsx(`li`,{children:O.jsx(D,{children:`\`${e}\` ${x.letters[e]}`})},e))}),Object.entries(x.moves).map(([t,n])=>O.jsxs(`figure`,{children:[O.jsx(V,{setup:``,shown:sl,size:e,turn:t}),O.jsx(`figcaption`,{children:O.jsx(D,{children:n})})]},t))]}),ul=[`tDRF`,`DRF`,`DF`,`DR`,`RF`],dl=[`tDRF`],eu=()=>O.jsxs(ir,{children:[O.jsx(Z,{setup:``,shown:se,view:`front`,hasLetters:!0}),O.jsx(`ul`,{children:Object.keys(g).map(e=>O.jsx(`li`,{children:O.jsx(D,{children:`\`${e}\` ${x.letters[e]}`})},e))}),Object.entries(x.pyramid.moves).map(([e,t])=>O.jsxs(`figure`,{children:[O.jsx(Z,{setup:``,shown:e===`tip`?dl:ul,view:`front`,turn:e}),O.jsx(`figcaption`,{children:O.jsx(D,{children:t})})]},e))]}),tu=({shown:e})=>{let{letters:t,moves:n,otherLetters:r}=x;return O.jsx(cr,{children:[...al.map(e=>`\`${e}\` ${t[e]}`),...Object.values(n),...c(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>O.jsx(`li`,{children:O.jsx(D,{children:e})},e))})},nu=({texts:e})=>O.jsx(rr,{children:e.map(e=>O.jsx(`p`,{children:O.jsx(D,{children:e})},e))}),ru=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),iu=({shown:e,page:t,index:n})=>O.jsxs(O.Fragment,{children:[n===0&&!e.isList&&!e.letters&&(e.puzzle===`pyraminx`?O.jsx(eu,{}):O.jsx(ll,{size:t.stages[0].size})),O.jsx(nu,{texts:[...x.legends[t.id],...ru(t)?[x.openSide]:[]]}),n===0&&e.letters&&O.jsx(tu,{shown:e}),t.stages.map(t=>O.jsx(il,{stage:t,title:e.isList?M(t.id):o[t.id].title},t.id))]}),au=({shown:e,page:t,index:n})=>O.jsxs(O.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&O.jsxs(O.Fragment,{children:[O.jsx(nu,{texts:x.lists[e.id]}),O.jsx(tu,{shown:e})]}),t.groups.map(e=>O.jsx(ai,{group:e},e.lessonId))]}),ou=14,su=({groups:e})=>e.flatMap(({cases:e})=>e).length<=ou,Q=({puzzle:e,level:t,letterKind:n})=>n?oe.blindPuzzle(te(e)):v.levels[t],$=({level:t,name:n,letterKind:r,pairsOf:i})=>i?`${n} – ${w(r).kinds[i]}`:n??e(t),cu=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),l=n===0?`h1`:`p`;return O.jsxs(tr,{"data-is-roomy":s&&su(t),"data-is-dense":i||r&&!s,children:[O.jsxs(nr,{children:[O.jsx(l,{children:Q(e)}),O.jsx(u,{children:$(e)}),c&&O.jsx(`span`,{"data-on-paper":!0,children:x.tick}),t.stages&&O.jsx(`span`,{children:x.pages[t.id]}),O.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&O.jsx(au,{shown:e,page:t,index:n}),t.stages&&O.jsx(iu,{shown:e,page:t,index:n}),a&&O.jsx(as,{shown:e,page:t,index:n})]})},lu=({sheets:e,shown:t,onChoose:n})=>O.jsx(nn,{id:`sheet`,select:!0,size:`small`,label:x.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>O.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),uu=e=>{k.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},du=({puzzle:e,onBack:t})=>{let n=m(e),[i,o]=k.useState(()=>{let e=r().isCoach?null:ot().lastStep,t=a.find(({key:t})=>t===e)?.lesson;return(n.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??n[0]).id}),s=n.find(({id:e})=>e===i);return uu(s.letterKind?`${Q(s)} (${$(s)})`:Q(s)),O.jsxs(dn,{children:[O.jsx(lt,{styles:dc}),O.jsx(sn,{title:x.open,onBack:t}),O.jsxs(er,{children:[n.length>1&&O.jsx(lu,{sheets:n,shown:s,onChoose:o}),O.jsx(it,{variant:`contained`,startIcon:O.jsx(un,{}),sx:{minHeight:48},onClick:()=>window.print(),children:x.print})]}),O.jsx(`main`,{"data-theme":`light`,children:s.pages.map((e,t)=>O.jsx(cu,{shown:s,page:e,index:t},`${i} ${e.id}`))})]})};export{du as default};