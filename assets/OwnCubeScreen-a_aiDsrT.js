import{$n as e,As as t,Bn as n,Dn as r,En as i,F as a,Fn as o,Fr as s,Gi as c,Gn as l,Hn as u,Hr as d,I as f,In as p,Jn as m,Kn as h,Ln as g,Mn as _,Ms as v,Nn as y,On as b,Os as x,Pn as S,Qn as ee,Rn as C,Tn as te,Tr as w,Ur as ne,V as T,Wn as E,Wo as D,Xn as O,Yi as k,Yn as A,Zn as re,_n as j,bn as ie,ca as M,fi as ae,gt as N,jn as oe,k as P,kn as F,la as I,li as L,mi as R,pt as z,qn as se,ri as ce,vn as le,wn as ue,xn as de,yn as et,yr as tt,zn as B}from"./index-i4L_7KHZ.js";import{n as nt,r as rt}from"./LessonText-DR_CMpzo.js";import{t as it}from"./TopBar-Bfsznp7M.js";import{a as at,c as ot,i as st,l as ct,n as lt,o as ut,r as dt,s as en,t as tn,u as nn}from"./SideEditor-DC1fh0Nk.js";var V=M(),rn=k([V.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),V.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),an=k(V.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),on=k(V.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),H=v(t(),1),sn=I.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${s} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${P} {
    height: 20vh;
  }

  svg {
    display: block;
    height: 100%;
    margin: 0 auto;
  }
  g {
    cursor: pointer;
  }
  polygon {
    stroke: var(--line);
    stroke-width: 0.04;
    stroke-linejoin: round;
  }
  polygon[data-frame] {
    fill: transparent;
    stroke: transparent;
    stroke-width: 0.16;
  }
  g[data-current="true"] polygon[data-frame] {
    stroke: var(--accent);
  }
  polygon[data-wrong="true"] {
    stroke: #ff3df2;
    stroke-width: 0.2;
  }
`,cn=I.div`
  grid-area: side;
  align-self: center;

  svg {
    display: block;
    width: min(100%, 36vh, 26rem);
    margin: 0 auto;
    touch-action: manipulation;
  }
  @media (max-height: 700px) {
    svg {
      width: min(100%, 32vh);
    }
  }
  ${s} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${P} {
    svg {
      width: min(100%, 46vh);
    }
  }

  polygon {
    stroke-linejoin: round;
  }
  polygon[data-body] {
    fill: #282828;
    stroke: #282828;
    stroke-width: 0.16;
  }
  g[role="button"] {
    cursor: pointer;
    outline: none;
  }
  g[role="button"] polygon {
    stroke: var(--line);
    stroke-width: 0.03;
  }
  g[data-empty="true"] polygon {
    stroke: #9aa0a8;
    stroke-width: 0.03;
    stroke-dasharray: 0.08 0.06;
  }
  g[data-wrong="true"] polygon {
    stroke: #ff3df2;
    stroke-width: 0.08;
    stroke-dasharray: none;
  }
  g[aria-pressed="true"] polygon,
  g[role="button"]:focus-visible polygon {
    stroke: #00e5ff;
    stroke-width: 0.07;
    stroke-dasharray: none;
  }
`,U=Math.sqrt(3)/2,W=3*U,ln=[0,1,2].flatMap(e=>Array.from({length:2*e+1},(t,n)=>{let r=(2-e+n)/2,[i,a]=n%2==0?[e,e+1]:[e+1,e];return[[r,a*U],[r+1,a*U],[r+.5,i*U]]})),un=e=>[0,1].map(t=>e.reduce((e,n)=>e+n[t],0)/3),dn=e=>e.map(e=>e.map(e=>e.toFixed(3)).join()).join(` `),er=([e,t])=>[e,W-t],tr=[[0,W],[3,W],[1.5,0]],G=(e,t)=>{let n=e?er:e=>e;return{whole:dn(tr.map(n)),stickers:ln.map(e=>{let r=e.map(n),i=un(r);return{middle:i,points:dn(r.map(e=>e.map((e,n)=>i[n]+(e-i[n])*t)))}})}},nr={true:G(!0,.78),false:G(!1,.78)},rr={true:G(!0,.8),false:G(!1,.8)},K=.35,ir={L:[0,0],F:[3+K,0],R:[2*(3+K),0],D:[3+K,W+K]},ar=`-0.2 -0.2 ${9+2*K+.4} ${2*W+K+.4}`,or=.5,sr=({stickers:e,side:t,wrongSpots:n,onSelect:r})=>V.jsx(sn,{dir:`ltr`,children:V.jsx(`svg`,{viewBox:ar,role:`group`,"aria-label":w.allSides,children:l.map(i=>{let a=nr[re(i)];return V.jsxs(`g`,{role:`button`,"aria-label":w.sides[i],"data-current":i===t,transform:`translate(${ir[i].join()})`,onClick:()=>r(i),children:[A(i).map(t=>{let{points:r,middle:i}=a.stickers[m(t)];return V.jsxs(`g`,{children:[V.jsx(`polygon`,{points:r,"data-wrong":n.includes(t),fill:N(e[t]).background}),V.jsx(z,{letter:e[t],x:i[0],y:i[1],size:or})]},t)}),V.jsx(`polygon`,{"data-frame":!0,points:a.whole})]},i)})})}),cr=({stickers:e,side:t,chosenSpot:n,wrongSpots:r,onChoose:i})=>{let a=rr[re(t)];return V.jsx(cn,{dir:`ltr`,children:V.jsxs(`svg`,{viewBox:`-0.15 -0.15 3.3 ${W+.3}`,role:`group`,"aria-label":w.sides[t],children:[V.jsx(`polygon`,{"data-body":!0,points:a.whole}),A(t).map((t,o)=>{let{points:s,middle:c}=a.stickers[m(t)],l=e[t];return V.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":w.sticker(o+1,w.colours[l]??w.noColour),"aria-pressed":t===n,"data-empty":!l,"data-wrong":r.includes(t),onClick:()=>i(t),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),i(t))},children:[V.jsx(`polygon`,{points:s,fill:N(l).background}),V.jsx(z,{letter:l,x:c[0],y:c[1],size:or})]},t)})]})})},lr=({id:e,colour:t,count:n,needed:r})=>{let{problems:i}=w.pyramid;return e===`tooMany`?i.tooMany(w.colours[t],n,r):i[e]??w.problems[e]},ur=(e,t)=>A(t).every(t=>e[t]),dr=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let[i,o]=H.useState(l[0]),[s,c]=H.useState(null),[u,d]=H.useState(null),[f,p]=H.useState(!1),[m,g]=H.useState(null),_=s??A(i).find(t=>!e[t])??null,v=u?.spots??[],y=f?u:null,b=!e.includes(null),x=l.indexOf(i),S=e=>{o(e),c(null),p(!1),g(null)};return V.jsxs(V.Fragment,{children:[V.jsx(sr,{stickers:e,side:i,wrongSpots:v,onSelect:S}),V.jsxs(st,{"data-wrong":!!y,"aria-live":`polite`,children:[V.jsx(ae,{variant:`subtitle1`,component:`h2`,children:y?w.problems.title:m?m.isMoved?w.moved.title:w.turned.title:w.pyramid.sideTitle(x+1,w.sides[i])}),V.jsx(rt,{children:V.jsx(nt,{children:(()=>{if(y)return lr(y);if(m){let e=m.sides.map(e=>w.sides[e]);return`${m.isMoved?w.moved.text:w.turned.mini(e.join(w.comma))} ${w.pyramid.solveNow}`}return w.pyramid.howToHold[i]})()})})]}),V.jsx(cr,{stickers:e,side:i,chosenSpot:_,wrongSpots:v,onChoose:c}),V.jsx(tn,{colours:E,getNumLeft:t=>9-h(e,t),onPaint:n=>{_!==null&&(t(e.map((e,t)=>t===_?n:e)),c(null),d(null),g(null))}}),V.jsx(ut,{children:V.jsxs(a,{"data-spread":`true`,children:[V.jsx(L,{onClick:()=>{window.confirm(w.pyramid.confirmClear)&&(n(),d(null),S(l[0]))},children:w.clear}),b?V.jsx(L,{variant:`contained`,onClick:()=>{let n=se(e),i=n&&ee(e);i?(t(i.stickers),S(l[0]),d(null),g(i)):(d(n),n?(n.spots.length>0&&S(O(n.spots[0])),p(!0)):r())},children:w.solve}):V.jsx(L,{variant:ur(e,i)?`contained`:`outlined`,onClick:()=>{let t=[...l.slice(x+1),...l.slice(0,x)];S(t.find(t=>!ur(e,t))??t[0])},children:w.nextSide})]})})]})},ei=.76,ti=100*ei,ni=I.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 30rem;
  flex: 1;
  margin: 0 auto;
  padding: calc(0.5rem + env(safe-area-inset-top)) 1rem
    calc(0.75rem + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  justify-content: safe space-between;
  gap: 0.75rem;

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  header > div {
    flex: none;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
  > p {
    margin: 0;
  }
  > p > span {
    display: block;
    margin-top: 0.375rem;
  }
  [data-doubtful="true"] {
    border-inline-start: 3px solid var(--bad);
    padding-inline-start: 0.75rem;
  }

  ${P} {
    max-width: 56rem;
    display: grid;
    gap: 0.25rem 1rem;
    grid-template-columns: minmax(0, 1fr) auto 7.5rem;
    grid-template-rows: auto auto 1fr;

    > div:first-of-type {
      grid-column: 2;
      grid-row: 1 / -1;
      width: min(82vh, 24rem);
    }
  }
`,ri=I.div`
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  gap: 0.25rem;
  /* It stays on the screen, even with large text on a small phone. */
  position: sticky;
  bottom: 0;
  z-index: 1;
  padding-block: 0.25rem;
  background: var(--screen);

  &[data-hand="left"] {
    flex-direction: row;
  }
  button {
    min-width: 2.75rem;
    min-height: 2.75rem;
    line-height: 1.2;
  }
  button:first-of-type {
    flex: 0 1 auto;
    min-width: 50%;
    min-height: 4.25rem;
    border-radius: 2.25rem;
    font-size: 1.05rem;
  }
  /* The same in every language, as the row always goes from left to right. */
  .MuiButton-startIcon {
    margin: 0;
    margin-inline-end: 0.5rem;
  }
  button:last-of-type {
    margin-inline-end: auto;
  }
  &[data-hand="left"] button:last-of-type {
    margin-inline: auto 0;
  }

  ${P} {
    grid-column: 3;
    grid-row: 1 / -1;
    position: static;

    &[data-hand] {
      flex-direction: column;
      justify-content: center;
      gap: 0.5rem;
    }
    button:first-of-type {
      width: 100%;
      min-height: 6rem;
      flex-direction: column;
      gap: 0.25rem;
    }
    /* The picture is in the middle anyway. */
    button:nth-of-type(2) {
      display: none;
    }
    button:last-of-type {
      margin: 0;
    }
  }
`,ii=I.div`
  position: relative;
  align-self: center;
  width: min(100%, 50vh);
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 1rem;
  background: #000000;

  @media (max-height: 700px) and (orientation: portrait) {
    width: min(100%, 44vh);
  }

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  /* The colours around the side are where the picture is dark. */
  > div {
    position: absolute;
    inset: 0;
    gap: 0;
    grid-template: ${12}% ${ti}% ${12}% / ${12}% ${ti}% ${12}%;
  }
  [data-at] {
    margin: 0.375rem;
  }
  [data-at="top"] {
    margin-inline: auto;
    align-self: center;
    padding-inline: 1rem;
    font-size: 1rem;
  }
`,ai=I.div`
  display: grid;
  box-shadow: 0 0 0 100vmax rgb(0 0 0 / 45%);

  span {
    display: grid;
    place-items: center;
    border: 1.5px solid #ffffff;
    outline: 1px solid rgb(0 0 0 / 50%);
  }
  i {
    width: 32%;
    aspect-ratio: 1;
    border-radius: 50%;
    border: 2px solid #ffffff;
    box-shadow: 0 0 0 1.5px #000000;
  }
`,oi=I.div`
  display: grid;
  gap: 0.25rem;
  grid-template: auto auto auto / 0.5rem auto 0.5rem;

  > :first-of-type {
    grid-area: 2 / 2;
  }
  > [data-at] {
    z-index: 1;
    border-radius: 0.375rem;
    box-shadow: 0 0 0 1px var(--line);
  }
  > [data-at="top"] {
    grid-area: 1 / 2;
    padding: 0.125rem 0.5rem;
    font-size: 0.8125rem;
    line-height: 1.3;
    text-align: center;
  }
  > [data-at="next"] {
    grid-area: 2 / 3;
  }
  > [data-at="bottom"] {
    grid-area: 3 / 2;
    min-height: 0.5rem;
  }
  > [data-at="before"] {
    grid-area: 2 / 1;
  }
`,si=({side:e,children:t})=>{let{top:n,...r}=e?g(e):{};return V.jsxs(oi,{dir:`ltr`,children:[t,e&&V.jsx(`b`,{"data-at":`top`,dir:`auto`,style:N(n),children:w.onTop[n]}),Object.entries(r).map(([e,t])=>V.jsx(`i`,{"data-at":e,style:N(t)},e))]})},ci=[0,1,2,3],li=e=>{let t=e.length/F.length;return F.map((n,r)=>e.slice(r*t,(r+1)*t))},ui=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ui(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},di=e=>ci.map(t=>ui(e,t)),ea=(e,t)=>li(e).flatMap((e,n)=>F[n]===t?ui(e):e),ta=F.reduce(e=>e.flatMap(e=>ci.map(t=>[...e,t])),[[]]),na=e=>e.every(e=>e===0)?0:new Set(e).size,ra=e=>e>3?10:4,ia=(e,t)=>{if(!F.every(n=>B(t,n).every(t=>e[t])))return null;let n=li(e).map(di),r=e=>S(e.all,t)===null,i=ta.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:y(r,t),numHolds:na(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ra(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=F.filter(n=>B(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},q={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},aa={F:[108,196,32],B:[54,158,212]},J=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},oa=.04,sa=.004,Y=e=>{let t=e.map(J),n=oa*Math.max(...t,sa),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ca=e=>Math.log(e.map(J).reduce((e,t)=>e+t,0)/3+oa),la=e=>Object.fromEntries(b.map(t=>[t,Y(e[t])])),ua=la(q),da=[{...q,...aa},{...q,F:aa.F},{...q,B:aa.B}].map(la),eo=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},X=e=>e.reduce((e,t)=>e+t,0),Z=e=>X(e)/e.length,to=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),no=(e,t)=>e.map((e,n)=>e-t[n]),ro=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=no(e,t);return n*n+r*r},io=(e,t)=>e.filter(e=>u(Number(e),t)),ao=.15,oo=(e,t,r)=>{if(!n(r))return()=>0;let i=p(t,r),a=o(r,i);if(!e[a])return()=>0;let s=ca(e[t])-ca(e[a]);return e=>{let t=ca(q[e])-ca(q[i]);return ao*(s-t)**2}},so=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return b.reduce((e,t)=>r(t)<r(e)?t:e)},co=(e,t)=>e.length===b.length*C(t),lo=(e,t=ua)=>Object.fromEntries(b.map(n=>[n,ro(t[n],e)])),uo=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),es=.6,ts=3,ns=(e,t,n)=>{let r=Object.keys(e);if(co(r,n))return lo(no(to(Object.values(e),Z),to(Object.values(ua),Z)));let i=io(r,n),a=a=>X(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?ts*o(p(r,n)):Math.min(...b.map(o))})),o=(e,t)=>uo.map(t=>lo(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(ua,0).concat(da.flatMap(e=>o(e,es))).reduce((e,t)=>t.cost<e.cost?t:e).known},rs=(e,t,n)=>{let r=Object.keys(e),i=io(r,n),a=(r,a)=>i.includes(r)&&p(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(b.map(e=>[e,C(n)])),s={};for(let e of i)s[e]=p(e,n),o[s[e]]--;r.flatMap(e=>b.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of b)for(let t of b){if(e===t)continue;let n=[c(e,t),c(t,e)],r=b.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},is=4,as=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,Y(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,oo(e,n,t)])),a=ns(n,i,t),o=co(r,t),s={};for(let e=0;e<(o?is:1);e++)s=o?rs(n,a,t):Object.fromEntries(r.map(e=>[e,so(n[e],a,i[e])])),a=Object.fromEntries(b.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,to(t.map(e=>n[e]),eo)]:[e,a[e]]}));for(let e of io(r,t))s[e]=p(e,t);return s},os=`URL`,ss=(e,t)=>{let n=Y(e),[r]=da;if(so(n,r)===t)return!1;let i=so(n,ua);return i===t||os.includes(i)&&os.includes(t)?!1:![i,t].includes(`D`)},cs=20,ls=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<cs},us=.15,ds=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(Y));return r.some(e=>di(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<us))},ec=.4,tc=.25,nc=.5,rc=.6,ic=[.05,.2],ac=[.85,1],oc=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>X(e)-X(t))},sc=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},cc=200,lc=245,uc=e=>{let t=sc(e,ic),n=sc(e,ac),r=n.map((e,n)=>e>lc?1:J(e)-J(t[n]));return Math.max(...n)>cc&&Q(Y(t),Y(n))>.09&&Math.min(...r)>.1*Math.max(...r)},dc=(e,t,n,r)=>{let i=i=>oc(e,t,n,r,i);return uc(i(nc))?sc(i(rc),ic):sc(i(ec),[tc,.75])},el=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(B(t,n).map((n,i)=>[n,dc(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:tl,save:nl,subscribe:rl}=x(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),il=()=>tl().hand,al=()=>nl({hand:il()===`left`?`right`:`left`}),ol=rl,sl=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,cl=[`NotAllowedError`,`SecurityError`],ll=e=>{let[t,n]=H.useState(`waiting`),[r,i]=H.useState(!1);return H.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(cl.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},ul=e=>32*Math.max(3,e),dl=250,eu=[1,2],tu=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ei*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},nu=(e,t,n,r)=>{if(t.length>0&&ls(e,t.at(-1)))return`sameSide`;let i=o(n,r);return i===null?ds(e,t)?`shownSide`:null:ss(e[i],r)?`otherSide`:null},ru=({order:e,cubeSize:t,onSee:r,onDone:i,onClose:a})=>{let o=H.useRef(null),s=H.useRef(null),{state:l,isBack:u}=ll(o),f=H.useSyncExternalStore(ol,il),[p,m]=H.useState(null),h=p??(u?2:1),[g,_]=H.useState([]),[v,y]=H.useState({}),[b,x]=H.useState(null),S=e[g.length],ee=S?B(t,S):[];H.useEffect(()=>{if(l!==`on`||!S)return;let e=setInterval(()=>{let e=tu(o.current,s.current,h);if(!e)return;let n=el(e,t,S);y(as(Object.assign({},...g,n),t)),nu(n,g,t,S)||x(null)},dl);return()=>clearInterval(e)},[l,t,S,g,h]);let C=()=>{let n=tu(o.current,s.current,h);if(!n)return;let a=el(n,t,S),c=nu(a,g,t,S);if(!b&&c){x(c);return}x(null);let l=[...g,a];r(as(Object.assign({},...l),t)),l.length===e.length?i():_(l)},te=()=>{x(null),_(g.slice(0,-1))},T=l===`on`,E=w.howToHold[n(t)?`normal`:`mini`][S];return V.jsxs(ni,{children:[V.jsxs(`header`,{children:[V.jsx(ae,{variant:`h6`,component:`h2`,children:w.sideTitle(g.length+1,w.sides[S])}),V.jsxs(`div`,{children:[T&&V.jsx(d,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":w.camera.zoom,onChange:(e,t)=>t&&m(t),children:eu.map(e=>V.jsx(ne,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),V.jsx(R,{"aria-label":w.camera.close,onClick:a,children:V.jsx(c,{})})]})]}),V.jsx(rt,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:V.jsx(nt,{children:T?b===`sameSide`?`${w.camera.sameSide} ${E}`:b===`shownSide`?w.camera.shownSide:b?w.camera.otherSide(w.holdColours[S]):E:w.camera[l]})}),V.jsxs(ii,{children:[V.jsx(`video`,{ref:o,muted:!0,playsInline:!0,hidden:!T,style:{transform:`scale(${h})`}}),V.jsx(`canvas`,{ref:s,width:ul(t),height:ul(t),hidden:!0}),T&&V.jsx(si,{side:n(t)?S:null,children:V.jsx(ai,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:ee.map(e=>V.jsx(`span`,{children:v[e]&&V.jsx(`i`,{style:N(v[e])})},e))})})]}),V.jsxs(ri,{"data-hand":f,dir:`ltr`,children:[V.jsx(L,{variant:`contained`,size:`large`,startIcon:V.jsx(rn,{}),disabled:!T,onClick:C,children:b?w.camera.takeAnyway:w.camera.take}),V.jsx(R,{"aria-label":w.camera.otherHand,title:w.camera.otherHand,onClick:al,children:V.jsx(on,{})}),V.jsx(L,{disabled:g.length===0,onClick:te,children:w.camera.previous})]}),V.jsxs(ae,{variant:`body2`,color:`text.secondary`,children:[n(t)&&w.camera.edges,!n(t)&&g.length>0&&w.camera.anyOrder,` `,g.length===0&&`${w.camera.fit} ${w.camera.private}`,V.jsx(`span`,{children:w.camera.shiny})]})]})},iu=({isOpen:e,...t})=>V.jsx(ce,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:V.jsx(ru,{...t})}),au=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ou=(e,t,n)=>n===0?e:ou(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),su=e=>au.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ou(B(e,t),e,r)}))),cu=F.indexOf(`F`),lu=[...`RUDLB`].map(e=>F.indexOf(e)),uu=3,du=(e,t,n)=>{let r=[],i=e[cu][0].map(()=>null),a=F.map(()=>i);a[cu]=e[cu][0];let o=(s,c,l,u)=>{if(s===lu.length){let e=a.flat();r.push({stickers:e,numWrong:y(e,t),numMoved:u,numHolds:na(l)});return}let d=lu[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,_(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,lu,[0],0),r},ed=(e,t)=>{let n=li(e).map(di),r=t>2?uu:0;for(let e=0;e<=r;e++){let[r]=du(n,t,e).filter(({numWrong:e})=>e<=ra(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},td=(e,t)=>{let r=ia(e,t),i=F.every(n=>B(t,n).every(t=>e[t]));if(n(t)||!i)return r;let a=r?.stickers??e;if(!S(a,t))return r;let o=ed(e,t);return o&&(o.numWrong<y(a,t)||!S(o.stickers,t))?{stickers:o.stickers,sides:[],isMoved:!0}:r},nd=(e,t,n,r)=>{let i=su(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=ia(s,r);return c&&!S(c.stickers,r)?c.stickers:s},rd=I.div`
  grid-area: side;
  display: flex;
  justify-content: center;
  gap: 0.75rem;

  figure {
    flex: 1;
    min-width: 0;
    max-width: 13rem;
    margin: 0;
    display: grid;
    justify-items: center;
    align-content: start;
    gap: 0.5rem;
  }
  figcaption {
    padding: 0.125rem 0.75rem;
    border-radius: 0.375rem;
    box-shadow: 0 0 0 1px var(--line);
    font-size: 0.875rem;
    font-weight: 700;
    text-align: center;
  }
  svg {
    display: block;
    width: 100%;
    max-height: 45vh;
  }
  polygon {
    stroke-width: 0.015;
    stroke-linejoin: round;
  }
  g[role="button"] {
    cursor: pointer;
  }
  /* Between its stickers. */
  g[data-chosen="true"] > polygon {
    fill: var(--accent);
    stroke: var(--accent);
  }
  /* An outline would be as thick as the whole picture, which is only 1.8 wide. Browsers
     also draw one of their own after a tap. */
  g[role="button"] {
    outline: none;
    -webkit-tap-highlight-color: transparent;
  }
  g[role="button"]:focus-visible > polygon {
    stroke: var(--accent);
    stroke-width: 0.05;
  }
  g[data-number] {
    pointer-events: none;
  }
  circle {
    fill: #16181c;
    stroke: #fff;
    stroke-width: 0.025;
  }
  text {
    fill: #fff;
    font-size: 0.24px;
    font-weight: 700;
    text-anchor: middle;
  }
  /* Two sides that have just changed places. */
  g[data-moved="true"] {
    transform-box: fill-box;
    transform-origin: center;
    animation: side-arrives 0.7s ease-out;
  }
  @keyframes side-arrives {
    from {
      transform: scale(0);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    g[data-moved="true"] {
      animation: none;
    }
  }

  ${P} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,id=.87,ad=.42,od=[0,1],sd={top:{start:[0,-2*ad],row:[id,ad],column:[-.87,ad]},before:{start:[-.87,-.42],row:[id,ad],column:od},next:{start:[0,0],row:[id,-.42],column:od}},cd=`#16181c`,ld=.09,ud=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),dd=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=ud(sd[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return V.jsxs(V.Fragment,{children:[V.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:cd,stroke:cd}),e.map((e,t)=>{let[i,o]=[ld,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=N(n[e]);return V.jsxs(`g`,{children:[V.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),V.jsx(z,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&V.jsxs(`g`,{"data-number":!0,children:[V.jsx(`circle`,{cx:o,cy:s,r:.17}),V.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},ef=({stickers:e,cubeSize:t,numbers:r={},hasSwapped:i,onSelect:a})=>V.jsx(rd,{dir:`ltr`,children:su(t).map(o=>{let[{face:s}]=o;return V.jsxs(`figure`,{children:[V.jsx(`figcaption`,{dir:`auto`,style:n(t)?N(s):null,children:n(t)?w.onTop[s]:w.sides[s]}),V.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:o.map(({face:n,place:o,spots:s})=>V.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":w.sides[n],"data-chosen":n in r,"data-moved":i&&n in r,onClick:()=>a(n),onKeyDown:({key:e})=>e===`Enter`&&a(n),children:V.jsx(dd,{spots:s,place:o,stickers:e,cubeSize:t,number:r[n]})},n))})]},s)})}),$=[...`FRBLUD`],tf={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},nf=(e,t,n)=>B(t,n).every(t=>e[t]),rf=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>V.jsx(at,{dir:`ltr`,children:V.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":w.allSides,children:$.map(a=>{let[o,s]=tf[a],c=3/t;return V.jsxs(`g`,{role:`button`,"aria-label":w.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[B(t,a).map((n,i)=>V.jsxs(H.Fragment,{children:[V.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:N(e[n]).background}),V.jsx(z,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),V.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),af=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?w.problems.tooMany(w.colours[t],n,r):w.problems[e],of=({stickers:e,cubeSize:t,onSolve:r})=>{let[o,s]=H.useState($[0]),[c,l]=H.useState(null),[u,d]=H.useState(null),[f,m]=H.useState(!1),[h,g]=H.useState(!1),[_,v]=H.useState(!1),[y,b]=H.useState(!1),[x,ee]=H.useState(!1),[ne,T]=H.useState([]),[E,D]=H.useState(!1),[O,k]=H.useState(null),A=n(t),re=B(t,o),j=c??re.find(t=>!e[t])??null,ie=u?.spots??[],M=f?u:null,N=$.every(n=>nf(e,t,n)),P=$.indexOf(o),F=e=>{s(e),l(null),m(!1),b(!1),ee(!1),T([]),D(!1),k(null)},I=()=>{F($[0]),d(null),b(!0)},R=e=>{i(e.stickers),I(),T($.filter(t=>e.sides.includes(t))),D(!!e.isMoved)},z=()=>{I(),k({numbers:{}})},se=n=>{let[r]=Object.keys(O.numbers);r?r===n?k({numbers:{}}):(i(nd(e,r,n,t)),k({numbers:{[n]:1,[r]:2},isDone:!0})):k({numbers:{[n]:1}})},ce=O!==null&&!O.isDone,le=O?.numbers??{},ue=ce?se:F;return V.jsxs(V.Fragment,{children:[sl()&&V.jsxs(dt,{children:[V.jsx(L,{variant:`outlined`,startIcon:V.jsx(rn,{}),onClick:()=>v(!0),children:w.camera.open}),V.jsx(iu,{isOpen:_,order:$,cubeSize:t,onSee:e=>{i(e),d(null)},onDone:()=>{v(!1);let e=td(de().stickers[t],t);e?R(e):(I(),ee(!0))},onClose:()=>v(!1)})]}),V.jsx(rf,{stickers:e,cubeSize:t,sides:y?Object.keys(le):[o],wrongSpots:ie,onSelect:ue}),V.jsxs(st,{"data-wrong":!!M,"aria-live":`polite`,children:[V.jsx(ae,{variant:`subtitle1`,component:`h2`,children:M?w.problems.title:O?w.swap.title:E?w.moved.title:ne.length>0?w.turned.title:x?w.camera.doneTitle:y?w.compare.title:w.sideTitle(P+1,w.sides[o])}),V.jsx(rt,{children:V.jsx(nt,{children:(()=>{if(M)return af(M);if(O?.isDone)return w.swap.done;if(O)return Object.keys(le).length>0?w.swap.second:w.swap.first;if(E)return`${w.moved.text} ${w.compare.text}`;if(ne.length>0){let e=A?w.holdColours:w.sides,t=ne.map(t=>e[t]).join(w.comma);return`${w.turned[A?`normal`:`mini`](t)} ${w.compare.text}`}return x?`${w.compare.text} ${w.camera.done}`:y?w.compare.text:w.howToHold[A?`normal`:`mini`][o]})()})})]}),y?V.jsx(ef,{stickers:e,cubeSize:t,numbers:le,hasSwapped:O?.isDone,onSelect:ue}):V.jsxs(V.Fragment,{children:[V.jsxs(ot,{children:[V.jsx(si,{side:A?o:null,children:V.jsx(lt,{stickers:e,cubeSize:t,side:o,spots:re,spot:j,wrongSpots:ie,onChoose:l})}),V.jsxs(L,{disabled:!nf(e,t,o),onClick:()=>{i(ea(e,o)),l(null),d(null)},children:[V.jsx(an,{}),w.turnSide]})]}),V.jsx(tn,{getNumLeft:n=>C(t)-oe(e,n),onPaint:e=>{j!==null&&(te(j,e),l(null),d(null))}})]}),V.jsx(ut,{children:V.jsxs(a,{"data-spread":`true`,children:[V.jsx(L,{onClick:()=>{window.confirm(w.confirmClear)&&(et(),d(null),F($[0]))},children:w.clear}),N&&!y&&V.jsx(L,{onClick:I,children:w.compare.button}),N&&y&&!A&&V.jsx(L,{onClick:ce?I:z,children:ce?w.swap.cancel:w.swap.button}),N?V.jsx(L,{variant:`contained`,disabled:h,onClick:async()=>{let n=S(e,t),i=n&&td(e,t);if(i&&!S(i.stickers,t))R(i);else if(d(n),n)n.spots.length>0&&F(p(n.spots[0],t)),m(!0);else{g(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),d({id:`failed`,spots:[]}),m(!0)}g(!1)}},children:h?w.solving:w.solve}):V.jsx(L,{variant:nf(e,t,o)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(P+1),...$.slice(0,P)];F(n.find(n=>!nf(e,t,n))??n[0])},children:w.nextSide})]})})]})},sf=({onBack:t,onOpenSolution:n})=>{let{cubeSize:a,stickers:o}=H.useSyncExternalStore(r,de);H.useEffect(()=>{a===5?nn():a!==`pyraminx`&&e()},[a]);let s=async()=>{ue(await ie(o[a],a)),n(a)},c=a===D,{title:l}=tt.screens[c?`own${D}`:`own`];return V.jsxs(f,{children:[V.jsx(it,{title:l,onBack:t}),V.jsxs(en,{children:[V.jsx(ct,{children:V.jsx(T,{sizes:j,value:a,onChange:le})}),c?V.jsx(dr,{stickers:o[a],onChange:i,onClear:et,onSolve:s}):V.jsx(of,{stickers:o[a],cubeSize:a,onSolve:s},a)]})]})};export{sf as default};