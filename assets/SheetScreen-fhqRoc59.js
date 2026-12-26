import{B as e,Bi as t,G as n,H as r,Ha as i,Ht as a,L as o,Lt as s,Ni as c,P as l,R as u,Ri as d,U as f,V as p,Vi as m,W as h,Xr as g,_r as ee,ei as _,fo as te,io as ne,ji as re,mo as ie,ni as v,no as y,oa as ae,q as b,ro as oe,rt as x,si as se,t as ce,ti as le,to as ue,xi as de,y as S,yr as C,z as et}from"./index-BM4cilw-.js";import{a as w,i as T,n as tt,o as nt,s as rt,t as it}from"./FlatFigure-BtfbD5ya.js";import{n as E,r as at}from"./LessonText-BOFfbrR9.js";import{t as ot}from"./TopBar-lsU9lgAd.js";var D=ue(),st=i(D.jsx(`path`,{d:`M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z`}),`Print`),O=ie(te(),1),ct=y.div`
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
`,lt=y.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 1rem;

  > div {
    max-width: 100%;
  }
`,ut=y(at)`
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
`,dt=y.header`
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
`,en=y.div`
  padding-bottom: 0.6rem;

  p {
    margin: 0 0 0.15rem;
  }
`,tn=y.div`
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
`,nn=y.figure`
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
`,rn=y.div`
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
    ${S}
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
`,an=y.section`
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
  ${S}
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
`,on=y.div`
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
`,sn=y.ul`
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
`,cn=y.div`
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
`,ln=y.span`
  margin-inline-start: 0.6rem;
  white-space: nowrap;
`,M=(e,t,n)=>e.includes(t)?0:e.includes(n)?2:1,un=(e,t)=>{let n=new Map(g(t).shown.map(_));return{size:3,stickers:Object.entries(v(e)).flatMap(([e,t])=>{let r=Object.values(t);if(!r.includes(`U`))return[];let i={column:M(r,`L`,`R`),row:M(r,`B`,`F`)};return Object.entries(t).map(([t,r])=>({name:e,face:r,...i,letter:n.get(e)?.includes(t)?t:null}))}).filter(({face:e,letter:t})=>e===`U`||t),arrows:[]}},N=e=>c[e].title.replace(/^\d+\.\s/,``),dn=[`topCorners`,`winterTop`],er=({sheetCase:e})=>{let{stageId:t,algorithm:n}=e,i=O.useMemo(()=>{let e=C(ee(n));return dn.includes(t)?un(e,t):f(t)?r(e,t):null},[t,n]);return i?D.jsx(it,{figure:i}):D.jsx(ce,{trainerCase:e})},tr=({group:{lessonId:e,cases:n}})=>D.jsxs(an,{"data-group":!0,children:[D.jsxs(`h2`,{children:[N(e),` `,D.jsx(l,{children:h(e)})]}),D.jsx(`ul`,{children:n.map(e=>{let{id:n,algorithm:r}=e;return D.jsxs(`li`,{children:[D.jsx(er,{sheetCase:e}),D.jsxs(`div`,{children:[D.jsxs(`p`,{children:[t.cases[n],` `,D.jsx(l,{children:et(n)})]}),D.jsx(E,{children:`\`${r}\``})]})]},n)})})]}),P={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]},nr={L:1.25,R:1.25,D:1.35},rr=Math.PI-.35,ir=3*Math.PI/4,ar=(e,t)=>e===`B`?rr:t===`F`?nr[e]:ir,or={right:[`F`,`U`,`R`],left:[`F`,`U`,`L`]},sr={U:`D`,D:`U`,F:`B`,B:`F`,R:`L`,L:`R`},cr=(e,t)=>[0,1,2].find(n=>P[e][n]===0&&P[t][n]===0),lr=(e,t,n)=>t.filter(t=>t!==sr[e]).reduce((e,t)=>n(t)<n(e)-.01?t:e),F=34*Math.PI/180,ur=28*Math.PI/180,I=1.5,L=([e,t,n],r)=>[e*Math.cos(r)-n*Math.sin(r),(e*Math.sin(r)+n*Math.cos(r))*Math.sin(ur)-t*Math.cos(ur)],R=(e,t,n,r)=>{let[i,a]=[0,1,2].filter(t=>P[e][t]===0);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,o])=>{let s=[...t];return s[i]+=e*n,s[a]+=o*n,L(s,r)})},dr=e=>[-1.15,1.15].map(t=>L([I-I/e,t,I],F)),ei=e=>L(P[e].map(e=>e*I),F),ti=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+P[n][t],0)),ni=(e,t,n)=>Object.entries(v(C(e))).filter(([e])=>n===3||e.length===3).flatMap(([e,r])=>{let i=ti(Object.values(r)),a=n===3?1:I/2;return Object.entries(r).map(([n,r])=>({key:e+n,face:r,letter:t(e,n)?n:null,centre:i.map(e=>e*a)}))}),z=`-`,ri=(e,t,n)=>{let{PLACES:r,turnColours:i}=se(n),a=i(r.map(({piece:e,face:n})=>t(le(e),n)?n:z).join(``),e),o=[...new Set(r.map(({position:e})=>e[0]))];o.sort((e,t)=>e-t);let s=2*I/n;return r.map(({index:e,face:t,position:n})=>({key:String(e),face:t,letter:a[e]===z?null:a[e],centre:n.map(e=>(o.indexOf(e)+.5)*s-I)}))},B=({face:e,centre:t})=>t.map((t,n)=>P[e][n]===0?t:P[e][n]*I),V=e=>{let t={};return e.forEach(e=>{(t[e.centre.join()]??=[]).push(e)}),Object.values(t)},ii=e=>{let t=Object.fromEntries(e.filter(e=>e.length===1&&e[0].letter).map(([{letter:e,face:t}])=>[e,t])),n=Object.entries(t).every(([e,t])=>e===t);return({letter:e,face:r})=>(t[e]??(n?e:r))===r},ai=(e,t)=>{let n=V(e),r=ii(n);return n.filter(e=>e.length>1).map(e=>e.filter(({letter:e})=>e)).filter(e=>!e.every(r)).filter(e=>e.filter(({face:e})=>t.includes(e)).length<2).flat()},oi=(e,t)=>e.length===t.length&&e.every(({face:e})=>t.includes(e)),si=(e,t,n)=>{let r=V(t),i=({key:e,face:t})=>{let i=r.find(t=>t.some(t=>t.key===e)).map(e=>e.face);return i.length!==2||!i.some(e=>n.includes(e))?[]:r.filter(e=>oi(e,i)).map(e=>e.find(e=>e.face===t)).filter(({letter:e})=>e)};return[...new Set(e.flatMap(e=>[e,...i(e)]))]},ci=({key:e,face:t,letter:n,centre:r},i,a,o)=>{let s=2*I/i,c=B({face:t,centre:r}),l=e=>I-c.reduce((t,n,r)=>t+n*P[e][r],0),u=lr(t,o,l),d=l(u),f=ar(t,u),p=(e,n)=>L(c.map((r,i)=>{let[a,o]=[P[t][i],P[u][i]];return r+o*d+n*(a*Math.sin(f)-o*Math.cos(f))+(i===cr(t,u)?e:0)}),a),m=(e,t,n)=>[p(-n,e),p(-n,t),p(n,t),p(n,e)],h=.43*s,g=Array.from({length:Math.round(d/s+.5)});return{key:e,face:t,points:m(0,d+s/2,s/2),stickers:g.map((e,t)=>{let r=(t+.5)*s;return{key:t,letter:t===g.length-1?n:null,points:m(r-h,r+h,h),centre:p(0,r)}})}},li=(e,t,{isLeft:n=!1,size:r=3,open:i=``}={})=>{let a=n?-F:F,o=or[n?`left`:`right`],s=new Map(t.map(_)),c=(r>3?ri:ni)(e,(e,t)=>!!s.get(e)?.includes(t),r);return{pages:si(ai(c,o).filter(({face:e})=>i.includes(e)&&!o.includes(e)),c,o).map(e=>ci(e,r,a,o)),sides:o.map(e=>({key:e,points:R(e,P[e].map(e=>e*I),I,a)})),stickers:c.filter(({face:e})=>o.includes(e)).map(({face:e,centre:t,...n})=>{let i=B({face:e,centre:t});return{...n,face:e,points:R(e,i,1.29/r,a),centre:L(i,a)}})}},H=`#16202c`,U=e=>e.map(e=>e.map(e=>e.toFixed(3))).join(` `),ui=({turn:e,size:t})=>{let n=dr(t),[r,i]=e===`back`?n.toReversed():n,a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.atan2(i[1]-r[1],i[0]-r[0])*180/Math.PI,s=e===`twice`?[a,a-.6]:[a],c=[`M0,0 H${a}`,...s.map(e=>`M${e-.45},-0.4 L${e},0 L${e-.45},0.4`)].join(` `);return D.jsxs(`g`,{transform:`translate(${r}) rotate(${o})`,fill:`none`,strokeLinecap:`round`,children:[D.jsx(`path`,{d:c,stroke:H,strokeWidth:.42}),D.jsx(`path`,{d:c,stroke:`#ffffff`,strokeWidth:.2})]})},di=[`U`,`F`,`R`],ea={L:[-2.72,-.5],D:[-.95,2.55],B:[2.35,-1.95]},W=({letter:e,x:t,y:n,isOutside:r})=>D.jsxs(D.Fragment,{children:[r&&D.jsx(`circle`,{cx:t,cy:n,r:.48,fill:`none`,stroke:H,strokeWidth:.07}),D.jsx(`text`,{x:t,y:n,dy:`0.36em`,textAnchor:`middle`,fontSize:r?.72:.85,fontWeight:700,fill:H,stroke:`#ffffff`,strokeWidth:r?0:.2,paintOrder:`stroke`,children:e})]}),ta=({page:e,size:t})=>D.jsxs(`g`,{"data-page":e.face,children:[D.jsx(`polygon`,{points:U(e.points),fill:T.line,stroke:T.line,strokeWidth:.1}),e.stickers.map(({key:e,letter:t,points:n})=>D.jsx(`polygon`,{points:U(n),fill:tt[t]??T.hidden,stroke:t?H:`none`,strokeWidth:.06},e)),e.stickers.map(({key:e,letter:n,centre:[r,i]})=>D.jsx(x,{letter:n,x:r,y:i,size:2.1/t},e))]}),na=[-2.36,-2.36,2.36,2.36],ra=e=>{let t=e.flatMap(e=>e.points),[n,r,i,a]=na.map((e,n)=>(n<2?Math.min:Math.max)(e,...t.map(e=>e[n%2]+(n<2?-.1:.1))));return[n,r,i-n,a-r]},G=({setup:e,shown:t,isLeft:n,size:r=3,label:i,open:a,turn:o,hasLetters:s})=>{let{sides:c,stickers:l,pages:u}=li(e,t,{isLeft:n,size:r,open:a}),d=ra(u);return D.jsxs(`svg`,{viewBox:s?`-3.25 -2.5 6.2 5.6`:d.map(e=>e.toFixed(2)).join(` `),"data-is-open":u.length>0||void 0,...i?{role:`img`,"aria-label":i}:{"aria-hidden":!0},strokeLinejoin:`round`,children:[u.map(e=>D.jsx(ta,{page:e,size:r},e.key)),c.map(({key:e,points:t})=>D.jsx(`polygon`,{points:U(t),fill:`#1b1f26`,stroke:`#1b1f26`,strokeWidth:.1},e)),l.map(({key:e,letter:t,points:n})=>D.jsx(`polygon`,{"data-sticker":t??`hidden`,points:U(n),fill:tt[t]??`#5b616b`},e)),!s&&l.map(({key:e,letter:t,centre:[n,i]})=>D.jsx(x,{letter:t,x:n,y:i,size:2.1/r},e)),s&&di.map(e=>{let[t,n]=ei(e);return D.jsx(W,{letter:e,x:t,y:n},e)}),s&&Object.entries(ea).map(([e,[t,n]])=>D.jsx(W,{letter:e,x:t,y:n,isOutside:!0},e)),o&&D.jsx(ui,{turn:o,size:r})]})},ia=({letterKind:e,plan:t})=>{let{mapText:n,mapTitle:r}=w(e);return D.jsxs(on,{children:[D.jsx(`ol`,{children:t.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:d.blind.plan[e]})},e))}),D.jsxs(`figure`,{children:[D.jsx(nt,{letterKind:e,title:r}),D.jsx(`figcaption`,{children:D.jsx(E,{children:n})})]})]})},K=({title:e,moves:t})=>D.jsxs(k,{children:[e,` `,D.jsx(E,{children:`\`${t}\``})]}),q=({children:e})=>D.jsx(`code`,{dir:`ltr`,children:e}),J=({before:e,parts:t})=>D.jsxs(q,{children:[e&&D.jsxs(`span`,{children:[b(e),`: `]}),D.jsxs(`span`,{children:[`[`,t.map(b).join(`, `),`]`]})]}),Y=({groups:e})=>D.jsx(q,{children:e.map((e,t)=>D.jsxs(O.Fragment,{children:[t>0&&` `,D.jsx(`span`,{children:e.includes(` `)?`(${b(e)})`:b(e)})]},t))}),aa=({lessonId:e,shown:t,open:n,setups:r})=>{let{notes:i}=c[e].steps.watch;return D.jsx(cn,{children:r.map((e,r)=>D.jsxs(`figure`,{children:[D.jsx(G,{setup:e,shown:t,open:n,size:3,label:d.cube}),D.jsx(`figcaption`,{children:D.jsx(E,{children:i[r]})})]},e))})},oa=({examples:e,pictures:t})=>{let{title:n,points:r,written:i}=d.blind.pairs;return D.jsxs(j,{"data-group":!0,children:[D.jsx(`h2`,{children:n}),D.jsx(`ul`,{"data-has-points":!0,children:r.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:e})},e))}),D.jsx(`h2`,{children:i}),D.jsx(`ul`,{"data-has-examples":!0,children:e.map(({letters:[e,t],groups:n,...r})=>D.jsxs(`li`,{children:[D.jsx(`span`,{dir:`ltr`,children:D.jsx(E,{children:`{${e}} {${t}}`})}),D.jsx(J,{...r}),D.jsx(Y,{groups:n})]},e+t))}),D.jsx(`p`,{children:D.jsx(E,{children:d.openSide})}),D.jsx(aa,{...t})]})},sa=({section:e,title:t})=>{let{start:n,repair:r,pairs:i}=e,{blind:a}=d;return D.jsxs(j,{"data-group":!0,children:[D.jsx(`h2`,{children:t}),D.jsxs(`p`,{children:[D.jsx(E,{children:a.pairs.start(n)}),` `,D.jsx(E,{children:a.pairs.table})]}),D.jsx(sn,{children:i.map(({letters:e,...t},n)=>D.jsxs(`li`,{dir:`ltr`,"data-is-first":e[0]!==i[n-1]?.letters[0],children:[D.jsx(`b`,{children:e}),` `,D.jsx(J,{...t})]},e))}),r&&D.jsx(K,{title:a.repair,moves:r})]})},ca=({section:e,title:t})=>{let{kind:n,start:r,spot:i,swap:a,repair:o,letters:s,own:c,trades:l}=e,{blind:u}=d;return D.jsxs(j,{"data-group":!0,children:[D.jsx(`h2`,{children:t}),D.jsxs(`header`,{children:[D.jsxs(`p`,{children:[D.jsx(E,{children:u.places(r,i)}),u.notes[n]&&D.jsxs(D.Fragment,{children:[` `,D.jsx(E,{children:u.notes[n]})]})]}),D.jsx(K,{title:u.swap,moves:a})]}),D.jsx(`ul`,{"data-columns":e.numColumns,children:s.map(({letter:e,moves:t})=>D.jsxs(`li`,{children:[D.jsx(E,{children:`{${e}}`}),t?D.jsx(q,{children:b(t)}):D.jsx(`span`,{children:u.onlySwap})]},e))}),c.length>0&&D.jsxs(D.Fragment,{children:[D.jsxs(`p`,{children:[D.jsx(E,{children:u.own}),` `,u.trade,l.map(([e,t])=>D.jsx(ln,{children:D.jsx(E,{children:`{${e}} ⇄ {${t}}`})},e))]}),D.jsx(`ul`,{"data-is-wide":!0,children:c.map(({letter:e,parts:t})=>D.jsxs(`li`,{children:[D.jsx(E,{children:`{${e}}`}),D.jsx(Y,{groups:t})]},e))})]}),o&&D.jsx(K,{title:u.repair,moves:o})]})},la=({shown:t,page:n,index:r})=>{let{letterKind:i,plan:a,pairsOf:o,examples:s,pictures:c}=t,{kinds:l}=w(i===`mini`?`both`:i),u=e(t),f=!o||u.length>0,p=o?sa:ca;return D.jsxs(D.Fragment,{children:[r===0&&D.jsxs(D.Fragment,{children:[D.jsx(ia,{letterKind:i,plan:a}),f&&D.jsxs(A,{children:[!o&&D.jsx(`li`,{children:D.jsx(E,{children:d.blind.table})}),u.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:`\`${e}\` ${d.otherLetters[e]}`})},e))]}),o&&D.jsx(oa,{examples:s,pictures:c})]}),n.sections.map(e=>D.jsx(p,{section:e,title:l[e.name]},e.name))]})},ua=ne`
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
`,X=({children:e})=>D.jsx(E,{children:`\`${e}\``}),da=({moves:e,name:t})=>D.jsxs(k,{children:[D.jsx(X,{children:e}),t&&D.jsx(`small`,{children:m.algorithms[t]})]}),eo=({stage:e,sheetCase:t,text:n})=>{let{setup:i,shown:a,moves:o,name:s,times:c,isLeft:l,open:u}=t,{size:f}=e,h=O.useMemo(()=>e.isFlat&&r(C(i),e.figureId),[e,i]);return D.jsxs(`figure`,{"data-flat":e.isFlat,children:[h?D.jsx(it,{figure:h,kept:p(h)}):D.jsx(G,{setup:i,shown:a,isLeft:l,open:u,size:f,label:d.cube}),D.jsxs(`figcaption`,{children:[n,s&&D.jsxs(D.Fragment,{children:[` `,D.jsx(`b`,{children:m.algorithms[s]})]}),c&&D.jsxs(D.Fragment,{children:[` `,D.jsxs(`b`,{dir:`ltr`,children:[`×`,c]})]}),o&&!s&&D.jsx(`div`,{children:D.jsx(X,{children:o})})]})]})},to=({goal:e,size:t})=>{let n=e.isBelow?d.goalBelow:d.goal;return D.jsxs(nn,{children:[D.jsx(G,{setup:e.setup,shown:e.shown,isLeft:e.isLeft,size:t,label:n}),D.jsx(`figcaption`,{children:n})]})},no=({stage:e,title:t})=>{let{cases:n,points:r}=d.stages[e.id],i=[e,...e.cases.filter(({name:e})=>e)].filter(({moves:e})=>e);return D.jsxs(`section`,{children:[D.jsx(to,{goal:e.goal,size:e.size}),D.jsxs(`div`,{children:[D.jsx(`h2`,{children:t}),i.map(({moves:e,name:t})=>D.jsx(da,{moves:e,name:t},e)),D.jsx(`ul`,{children:r.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:e})},e))})]}),D.jsx(rn,{"data-is-square":e.cases.length===4,children:e.cases.map(t=>D.jsx(eo,{stage:e,sheetCase:t,text:n[t.id]},t.id))})]})},Z=[`U`,`D`,`F`,`B`,`R`,`L`],ro=[`U`,`F`,`R`],io=[`R`,`UR`,`DR`,`FR`,`RB`,`UFR`,`URB`,`DFR`,`DRB`],ao=e=>e===2?[`UFR`,`UFL`,`UBR`,`UBL`,`DFR`,`DFL`,`DBR`]:ro,oo=({size:e})=>D.jsxs(tn,{children:[D.jsx(G,{setup:``,shown:ao(e),size:e,hasLetters:!0}),D.jsx(`ul`,{children:Z.map(e=>D.jsx(`li`,{children:D.jsx(E,{children:`\`${e}\` ${d.letters[e]}`})},e))}),Object.entries(d.moves).map(([t,n])=>D.jsxs(`figure`,{children:[D.jsx(G,{setup:``,shown:io,size:e,turn:t}),D.jsx(`figcaption`,{children:D.jsx(E,{children:n})})]},t))]}),so=({shown:e})=>{let{letters:t,moves:n,otherLetters:r}=d;return D.jsx(A,{children:[...Z.map(e=>`\`${e}\` ${t[e]}`),...Object.values(n),...o(e).map(e=>`\`${e}\` ${r[e]}`)].map(e=>D.jsx(`li`,{children:D.jsx(E,{children:e})},e))})},co=({texts:e})=>D.jsx(en,{children:e.map(e=>D.jsx(`p`,{children:D.jsx(E,{children:e})},e))}),lo=({stages:e})=>e.some(({cases:e})=>e.some(({open:e})=>e)),uo=({shown:e,page:t,index:n})=>D.jsxs(D.Fragment,{children:[n===0&&!e.isList&&!e.letters&&D.jsx(oo,{size:t.stages[0].size}),D.jsx(co,{texts:[...d.legends[t.id],...lo(t)?[d.openSide]:[]]}),n===0&&e.letters&&D.jsx(so,{shown:e}),t.stages.map(t=>D.jsx(no,{stage:t,title:e.isList?N(t.id):c[t.id].title},t.id))]}),es=({shown:e,page:t,index:n})=>D.jsxs(D.Fragment,{children:[e.pages.findIndex(({groups:e})=>e)===n&&D.jsxs(D.Fragment,{children:[D.jsx(co,{texts:d.lists[e.id]}),D.jsx(so,{shown:e})]}),t.groups.map(e=>D.jsx(tr,{group:e},e.lessonId))]}),ts=14,ns=({groups:e})=>e.flatMap(({cases:e})=>e).length<=ts,Q=({puzzle:e,level:t,letterKind:n})=>n?re.blindPuzzle(a(e)):m.levels[t],$=({level:e,name:t,letterKind:r,pairsOf:i})=>i?`${t} – ${w(r).kinds[i]}`:t??n(e),rs=({shown:e,page:t,index:n})=>{let{isList:r,isDense:i,letterKind:a,pages:o}=e,s=!!t.groups,c=s||t.sections?.some(({pairs:e})=>e),u=n===0?`h1`:`p`;return D.jsxs(ut,{"data-is-roomy":s&&ns(t),"data-is-dense":i||r&&!s,children:[D.jsxs(dt,{children:[D.jsx(u,{children:Q(e)}),D.jsx(l,{children:$(e)}),c&&D.jsx(`span`,{"data-on-paper":!0,children:d.tick}),t.stages&&D.jsx(`span`,{children:d.pages[t.id]}),D.jsxs(`span`,{dir:`ltr`,children:[n+1,` / `,o.length]})]}),s&&D.jsx(es,{shown:e,page:t,index:n}),t.stages&&D.jsx(uo,{shown:e,page:t,index:n}),a&&D.jsx(la,{shown:e,page:t,index:n})]})},is=({sheets:e,shown:t,onChoose:n})=>D.jsx(rt,{id:`sheet`,select:!0,size:`small`,label:d.choose,value:t.id,onChange:e=>n(e.target.value),slotProps:{select:{native:!0},htmlInput:{sx:{minHeight:`2rem`}}},children:e.map(e=>D.jsxs(`option`,{value:e.id,children:[Q(e),` (`,$(e),`)`]},e.id))}),as=e=>{O.useEffect(()=>{let t=document.title;return document.title=e,()=>{document.title=t}},[e])},os=({puzzle:e,onBack:t})=>{let n=u(e),[r,i]=O.useState(()=>{let{lastStep:e}=de(),t=s.find(({key:t})=>t===e)?.lesson;return(n.find(({level:e,levels:n=[e]})=>n.includes(t?.level))??n[0]).id}),a=n.find(({id:e})=>e===r);return as(a.letterKind?`${Q(a)} (${$(a)})`:Q(a)),D.jsxs(ct,{children:[D.jsx(oe,{styles:ua}),D.jsx(ot,{title:d.open,onBack:t}),D.jsxs(lt,{children:[n.length>1&&D.jsx(is,{sheets:n,shown:a,onChoose:i}),D.jsx(ae,{variant:`contained`,startIcon:D.jsx(st,{}),sx:{minHeight:48},onClick:()=>window.print(),children:d.print})]}),D.jsx(`main`,{"data-theme":`light`,children:a.pages.map((e,t)=>D.jsx(rs,{shown:a,page:e,index:t},`${r} ${e.id}`))})]})};export{os as default};