import{$n as e,Bn as t,Dn as n,En as r,F as i,Fn as a,Fs as o,Gn as s,Gr as c,Hn as l,I as u,In as d,Ji as f,Jn as ee,Jo as p,Kn as m,Kr as h,Ln as g,Ls as _,Mn as v,Nn as y,Ns as b,On as x,Or as S,Pn as C,Qi as w,Qn as T,Rn as te,Rr as E,Sr as D,Tn as ne,V as O,Xn as k,Zn as A,_i as j,_n as M,bn as re,da as N,er as ie,fa as P,fi as F,gt as I,hi as L,jn as ae,k as R,kn as z,nr as oe,oi as se,pt as B,qn as ce,vn as le,wn as ue,xn as de,yn as et,zn as V}from"./index-C00vUCic.js";import{n as tt,r as nt}from"./LessonText-C9j2555l.js";import{t as rt}from"./TopBar-JqLt_dQ4.js";import{a as it,c as at,i as ot,l as st,n as ct,o as lt,r as ut,s as dt,t as en,u as tn}from"./SideEditor-D-EMo8Jf.js";import{n as H,t as nn}from"./triangles-1PCoucd9.js";var U=N(),rn=w([U.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),U.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),an=w(U.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),on=w(U.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),W=_(o(),1),sn=P.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${E} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${R} {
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
`,cn=P.div`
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
  ${E} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${R} {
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
`,ln={true:H(!0,.78),false:H(!1,.78)},un={true:H(!0,.8),false:H(!1,.8)},G=.35,dn={L:[0,0],F:[3+G,0],R:[2*(3+G),0],D:[3+G,nn+G]},er=`-0.2 -0.2 ${9+2*G+.4} ${2*nn+G+.4}`,tr=.5,nr=({stickers:t,side:n,wrongSpots:r,onSelect:i})=>U.jsx(sn,{dir:`ltr`,children:U.jsx(`svg`,{viewBox:er,role:`group`,"aria-label":S.allSides,children:m.map(a=>{let o=ln[e(a)];return U.jsxs(`g`,{role:`button`,"aria-label":S.sides[a],"data-current":a===n,transform:`translate(${dn[a].join()})`,onClick:()=>i(a),children:[A(a).map(e=>{let{points:n,middle:i}=o.stickers[k(e)];return U.jsxs(`g`,{children:[U.jsx(`polygon`,{points:n,"data-wrong":r.includes(e),fill:I(t[e]).background}),U.jsx(B,{letter:t[e],x:i[0],y:i[1],size:tr})]},e)}),U.jsx(`polygon`,{"data-frame":!0,points:o.whole})]},a)})})}),rr=({stickers:t,side:n,chosenSpot:r,wrongSpots:i,onChoose:a})=>{let o=un[e(n)];return U.jsx(cn,{dir:`ltr`,children:U.jsxs(`svg`,{viewBox:`-0.15 -0.15 3.3 ${nn+.3}`,role:`group`,"aria-label":S.sides[n],children:[U.jsx(`polygon`,{"data-body":!0,points:o.whole}),A(n).map((e,n)=>{let{points:s,middle:c}=o.stickers[k(e)],l=t[e];return U.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":S.sticker(n+1,S.colours[l]??S.noColour),"aria-pressed":e===r,"data-empty":!l,"data-wrong":i.includes(e),onClick:()=>a(e),onKeyDown:t=>{[` `,`Enter`].includes(t.key)&&(t.preventDefault(),a(e))},children:[U.jsx(`polygon`,{points:s,fill:I(l).background}),U.jsx(B,{letter:l,x:c[0],y:c[1],size:tr})]},e)})]})})},ir=({id:e,colour:t,count:n,needed:r})=>{let{problems:i}=S.pyramid;return e===`tooMany`?i.tooMany(S.colours[t],n,r):i[e]??S.problems[e]},ar=(e,t)=>A(t).every(t=>e[t]),or=({stickers:e,onChange:t,onClear:n,onSolve:r})=>{let[a,o]=W.useState(m[0]),[c,l]=W.useState(null),[u,d]=W.useState(null),[f,p]=W.useState(!1),[h,g]=W.useState(null),_=c??A(a).find(t=>!e[t])??null,v=u?.spots??[],y=f?u:null,b=!e.includes(null),x=m.indexOf(a),C=e=>{o(e),l(null),p(!1),g(null)};return U.jsxs(U.Fragment,{children:[U.jsx(nr,{stickers:e,side:a,wrongSpots:v,onSelect:C}),U.jsxs(ot,{"data-wrong":!!y,"aria-live":`polite`,children:[U.jsx(L,{variant:`subtitle1`,component:`h2`,children:y?S.problems.title:h?h.isMoved?S.moved.title:S.turned.title:S.pyramid.sideTitle(x+1,S.sides[a])}),U.jsx(nt,{children:U.jsx(tt,{children:(()=>{if(y)return ir(y);if(h){let e=h.sides.map(e=>S.sides[e]);return`${h.isMoved?S.moved.text:S.turned.mini(e.join(S.comma))} ${S.pyramid.solveNow}`}return S.pyramid.howToHold[a]})()})})]}),U.jsx(rr,{stickers:e,side:a,chosenSpot:_,wrongSpots:v,onChoose:l}),U.jsx(en,{colours:s,getNumLeft:t=>9-ce(e,t),onPaint:n=>{_!==null&&(t(e.map((e,t)=>t===_?n:e)),l(null),d(null),g(null))}}),U.jsx(lt,{children:U.jsxs(i,{"data-spread":`true`,children:[U.jsx(F,{onClick:()=>{window.confirm(S.pyramid.confirmClear)&&(n(),d(null),C(m[0]))},children:S.clear}),b?U.jsx(F,{variant:`contained`,onClick:()=>{let n=ee(e),i=n&&ie(e);i?(t(i.stickers),C(m[0]),d(null),g(i)):(d(n),n?(n.spots.length>0&&C(T(n.spots[0])),p(!0)):r())},children:S.solve}):U.jsx(F,{variant:ar(e,a)?`contained`:`outlined`,onClick:()=>{let t=[...m.slice(x+1),...m.slice(0,x)];C(t.find(t=>!ar(e,t))??t[0])},children:S.nextSide})]})})]})},sr=.76,cr=100*sr,lr=P.div`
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

  ${R} {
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
`,ur=P.div`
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

  ${R} {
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
`,dr=P.div`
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
    grid-template: ${12}% ${cr}% ${12}% / ${12}% ${cr}% ${12}%;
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
`,ei=P.div`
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
`,ti=P.div`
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
`,ni=({side:e,children:t})=>{let{top:n,...r}=e?g(e):{};return U.jsxs(ti,{dir:`ltr`,children:[t,e&&U.jsx(`b`,{"data-at":`top`,dir:`auto`,style:I(n),children:S.onTop[n]}),Object.entries(r).map(([e,t])=>U.jsx(`i`,{"data-at":e,style:I(t)},e))]})},ri=[0,1,2,3],ii=e=>{let t=e.length/z.length;return z.map((n,r)=>e.slice(r*t,(r+1)*t))},ai=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ai(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},oi=e=>ri.map(t=>ai(e,t)),si=(e,t)=>ii(e).flatMap((e,n)=>z[n]===t?ai(e):e),ci=z.reduce(e=>e.flatMap(e=>ri.map(t=>[...e,t])),[[]]),li=e=>e.every(e=>e===0)?0:new Set(e).size,ui=e=>e>3?10:4,di=(e,t)=>{if(!z.every(n=>V(t,n).every(t=>e[t])))return null;let n=ii(e).map(oi),r=e=>C(e.all,t)===null,i=ci.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:y(r,t),numHolds:li(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ui(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=z.filter(n=>V(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},K={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},ea={F:[108,196,32],B:[54,158,212]},q=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},ta=.04,na=.004,J=e=>{let t=e.map(q),n=ta*Math.max(...t,na),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},Y=e=>Math.log(e.map(q).reduce((e,t)=>e+t,0)/3+ta),ra=e=>Object.fromEntries(x.map(t=>[t,J(e[t])])),ia=ra(K),aa=[{...K,...ea},{...K,F:ea.F},{...K,B:ea.B}].map(ra),oa=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},sa=e=>e.reduce((e,t)=>e+t,0),X=e=>sa(e)/e.length,ca=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),la=(e,t)=>e.map((e,n)=>e-t[n]),ua=(e,t)=>e.map((e,n)=>e+t[n]),Z=(e,t)=>{let[n,r]=la(e,t);return n*n+r*r},da=(e,t)=>e.filter(e=>l(Number(e),t)),eo=.15,to=(e,n,r)=>{if(!t(r))return()=>0;let i=d(n,r),o=a(r,i);if(!e[o])return()=>0;let s=Y(e[n])-Y(e[o]);return e=>{let t=Y(K[e])-Y(K[i]);return eo*(s-t)**2}},no=(e,t,n=()=>0)=>{let r=r=>Z(e,t[r])+n(r);return x.reduce((e,t)=>r(t)<r(e)?t:e)},ro=(e,t)=>e.length===x.length*te(t),io=(e,t=ia)=>Object.fromEntries(x.map(n=>[n,ua(t[n],e)])),ao=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),oo=.6,so=3,co=(e,t,n)=>{let r=Object.keys(e);if(ro(r,n))return io(la(ca(Object.values(e),X),ca(Object.values(ia),X)));let i=da(r,n),a=a=>sa(r.map(r=>{let o=n=>Z(e[r],a[n])+t[r](n);return i.includes(r)?so*o(d(r,n)):Math.min(...x.map(o))})),o=(e,t)=>ao.map(t=>io(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(ia,0).concat(aa.flatMap(e=>o(e,oo))).reduce((e,t)=>t.cost<e.cost?t:e).known},lo=(e,t,n)=>{let r=Object.keys(e),i=da(r,n),a=(r,a)=>i.includes(r)&&d(r,n)!==a?1/0:Z(e[r],t[a]),o=Object.fromEntries(x.map(e=>[e,te(n)])),s={};for(let e of i)s[e]=d(e,n),o[s[e]]--;r.flatMap(e=>x.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of x)for(let t of x){if(e===t)continue;let n=[c(e,t),c(t,e)],r=x.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},uo=4,es=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,J(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,to(e,n,t)])),a=co(n,i,t),o=ro(r,t),s={};for(let e=0;e<(o?uo:1);e++)s=o?lo(n,a,t):Object.fromEntries(r.map(e=>[e,no(n[e],a,i[e])])),a=Object.fromEntries(x.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,ca(t.map(e=>n[e]),oa)]:[e,a[e]]}));for(let e of da(r,t))s[e]=d(e,t);return s},ts=`URL`,ns=(e,t)=>{let n=J(e),[r]=aa;if(no(n,r)===t)return!1;let i=no(n,ia);return i===t||ts.includes(i)&&ts.includes(t)?!1:![i,t].includes(`D`)},rs=20,is=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return X(n.map((e,t)=>Math.abs(e-r[t])))<rs},as=.15,os=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(J));return r.some(e=>oi(e).some(e=>X(e.map((e,t)=>Z(e,n[t])))<as))},ss=.4,cs=.25,ls=.5,us=.6,ds=[.05,.2],ec=[.85,1],tc=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>sa(e)-sa(t))},Q=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>X(r.map(t=>t[e])))},nc=200,rc=245,ic=e=>{let t=Q(e,ds),n=Q(e,ec),r=n.map((e,n)=>e>rc?1:q(e)-q(t[n]));return Math.max(...n)>nc&&Z(J(t),J(n))>.09&&Math.min(...r)>.1*Math.max(...r)},ac=(e,t,n,r)=>{let i=i=>tc(e,t,n,r,i);return ic(i(ls))?Q(i(us),ds):Q(i(ss),[cs,.75])},oc=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(V(t,n).map((n,i)=>[n,ac(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:sc,save:cc,subscribe:lc}=b(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),uc=()=>sc().hand,dc=()=>cc({hand:uc()===`left`?`right`:`left`}),el=lc,tl=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,nl=[`NotAllowedError`,`SecurityError`],rl=e=>{let[t,n]=W.useState(`waiting`),[r,i]=W.useState(!1);return W.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(nl.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},il=e=>32*Math.max(3,e),al=250,ol=[1,2],sl=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=sr*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},cl=(e,t,n,r)=>{if(t.length>0&&is(e,t.at(-1)))return`sameSide`;let i=a(n,r);return i===null?os(e,t)?`shownSide`:null:ns(e[i],r)?`otherSide`:null},ll=({order:e,cubeSize:n,onSee:r,onDone:i,onClose:a})=>{let o=W.useRef(null),s=W.useRef(null),{state:l,isBack:u}=rl(o),d=W.useSyncExternalStore(el,uc),[ee,p]=W.useState(null),m=ee??(u?2:1),[g,_]=W.useState([]),[v,y]=W.useState({}),[b,x]=W.useState(null),C=e[g.length],w=C?V(n,C):[];W.useEffect(()=>{if(l!==`on`||!C)return;let e=setInterval(()=>{let e=sl(o.current,s.current,m);if(!e)return;let t=oc(e,n,C);y(es(Object.assign({},...g,t),n)),cl(t,g,n,C)||x(null)},al);return()=>clearInterval(e)},[l,n,C,g,m]);let T=()=>{let t=sl(o.current,s.current,m);if(!t)return;let a=oc(t,n,C),c=cl(a,g,n,C);if(!b&&c){x(c);return}x(null);let l=[...g,a];r(es(Object.assign({},...l),n)),l.length===e.length?i():_(l)},te=()=>{x(null),_(g.slice(0,-1))},E=l===`on`,D=S.howToHold[t(n)?`normal`:`mini`][C];return U.jsxs(lr,{children:[U.jsxs(`header`,{children:[U.jsx(L,{variant:`h6`,component:`h2`,children:S.sideTitle(g.length+1,S.sides[C])}),U.jsxs(`div`,{children:[E&&U.jsx(c,{exclusive:!0,size:`small`,color:`primary`,value:m,"aria-label":S.camera.zoom,onChange:(e,t)=>t&&p(t),children:ol.map(e=>U.jsx(h,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),U.jsx(j,{"aria-label":S.camera.close,onClick:a,children:U.jsx(f,{})})]})]}),U.jsx(nt,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:U.jsx(tt,{children:E?b===`sameSide`?`${S.camera.sameSide} ${D}`:b===`shownSide`?S.camera.shownSide:b?S.camera.otherSide(S.holdColours[C]):D:S.camera[l]})}),U.jsxs(dr,{children:[U.jsx(`video`,{ref:o,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${m})`}}),U.jsx(`canvas`,{ref:s,width:il(n),height:il(n),hidden:!0}),E&&U.jsx(ni,{side:t(n)?C:null,children:U.jsx(ei,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${n}, 1fr)`},children:w.map(e=>U.jsx(`span`,{children:v[e]&&U.jsx(`i`,{style:I(v[e])})},e))})})]}),U.jsxs(ur,{"data-hand":d,dir:`ltr`,children:[U.jsx(F,{variant:`contained`,size:`large`,startIcon:U.jsx(rn,{}),disabled:!E,onClick:T,children:b?S.camera.takeAnyway:S.camera.take}),U.jsx(j,{"aria-label":S.camera.otherHand,title:S.camera.otherHand,onClick:dc,children:U.jsx(on,{})}),U.jsx(F,{disabled:g.length===0,onClick:te,children:S.camera.previous})]}),U.jsxs(L,{variant:`body2`,color:`text.secondary`,children:[t(n)&&S.camera.edges,!t(n)&&g.length>0&&S.camera.anyOrder,` `,g.length===0&&`${S.camera.fit} ${S.camera.private}`,U.jsx(`span`,{children:S.camera.shiny})]})]})},ul=({isOpen:e,...t})=>U.jsx(se,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:U.jsx(ll,{...t})}),dl=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],eu=(e,t,n)=>n===0?e:eu(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),tu=e=>dl.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:eu(V(e,t),e,r)}))),nu=z.indexOf(`F`),ru=[...`RUDLB`].map(e=>z.indexOf(e)),iu=3,au=(e,t,n)=>{let r=[],i=e[nu][0].map(()=>null),a=z.map(()=>i);a[nu]=e[nu][0];let o=(s,c,l,u)=>{if(s===ru.length){let e=a.flat();r.push({stickers:e,numWrong:y(e,t),numMoved:u,numHolds:li(l)});return}let d=ru[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,v(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,ru,[0],0),r},ou=(e,t)=>{let n=ii(e).map(oi),r=t>2?iu:0;for(let e=0;e<=r;e++){let[r]=au(n,t,e).filter(({numWrong:e})=>e<=ui(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},su=(e,n)=>{let r=di(e,n),i=z.every(t=>V(n,t).every(t=>e[t]));if(t(n)||!i)return r;let a=r?.stickers??e;if(!C(a,n))return r;let o=ou(e,n);return o&&(o.numWrong<y(a,n)||!C(o.stickers,n))?{stickers:o.stickers,sides:[],isMoved:!0}:r},cu=(e,t,n,r)=>{let i=tu(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=di(s,r);return c&&!C(c.stickers,r)?c.stickers:s},lu=P.div`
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

  ${R} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,uu=.87,du=.42,ed=[0,1],td={top:{start:[0,-2*du],row:[uu,du],column:[-.87,du]},before:{start:[-.87,-.42],row:[uu,du],column:ed},next:{start:[0,0],row:[uu,-.42],column:ed}},nd=`#16181c`,rd=.09,id=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),ad=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=id(td[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return U.jsxs(U.Fragment,{children:[U.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:nd,stroke:nd}),e.map((e,t)=>{let[i,o]=[rd,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=I(n[e]);return U.jsxs(`g`,{children:[U.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),U.jsx(B,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&U.jsxs(`g`,{"data-number":!0,children:[U.jsx(`circle`,{cx:o,cy:s,r:.17}),U.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},od=({stickers:e,cubeSize:n,numbers:r={},hasSwapped:i,onSelect:a})=>U.jsx(lu,{dir:`ltr`,children:tu(n).map(o=>{let[{face:s}]=o;return U.jsxs(`figure`,{children:[U.jsx(`figcaption`,{dir:`auto`,style:t(n)?I(s):null,children:t(n)?S.onTop[s]:S.sides[s]}),U.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:o.map(({face:t,place:o,spots:s})=>U.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":S.sides[t],"data-chosen":t in r,"data-moved":i&&t in r,onClick:()=>a(t),onKeyDown:({key:e})=>e===`Enter`&&a(t),children:U.jsx(ad,{spots:s,place:o,stickers:e,cubeSize:n,number:r[t]})},t))})]},s)})}),$=[...`FRBLUD`],sd={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},cd=(e,t,n)=>V(t,n).every(t=>e[t]),ld=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>U.jsx(it,{dir:`ltr`,children:U.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":S.allSides,children:$.map(a=>{let[o,s]=sd[a],c=3/t;return U.jsxs(`g`,{role:`button`,"aria-label":S.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[V(t,a).map((n,i)=>U.jsxs(W.Fragment,{children:[U.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:I(e[n]).background}),U.jsx(B,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),U.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),ud=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?S.problems.tooMany(S.colours[t],n,r):S.problems[e],dd=({stickers:e,cubeSize:n,onSolve:a})=>{let[o,s]=W.useState($[0]),[c,l]=W.useState(null),[u,f]=W.useState(null),[ee,p]=W.useState(!1),[m,h]=W.useState(!1),[g,_]=W.useState(!1),[v,y]=W.useState(!1),[b,x]=W.useState(!1),[w,T]=W.useState([]),[E,D]=W.useState(!1),[O,k]=W.useState(null),A=t(n),j=V(n,o),M=c??j.find(t=>!e[t])??null,re=u?.spots??[],N=ee?u:null,ie=$.every(t=>cd(e,n,t)),P=$.indexOf(o),I=e=>{s(e),l(null),p(!1),y(!1),x(!1),T([]),D(!1),k(null)},R=()=>{I($[0]),f(null),y(!0)},z=e=>{r(e.stickers),R(),T($.filter(t=>e.sides.includes(t))),D(!!e.isMoved)},oe=()=>{R(),k({numbers:{}})},se=t=>{let[i]=Object.keys(O.numbers);i?i===t?k({numbers:{}}):(r(cu(e,i,t,n)),k({numbers:{[t]:1,[i]:2},isDone:!0})):k({numbers:{[t]:1}})},B=O!==null&&!O.isDone,ce=O?.numbers??{},le=B?se:I;return U.jsxs(U.Fragment,{children:[tl()&&U.jsxs(ut,{children:[U.jsx(F,{variant:`outlined`,startIcon:U.jsx(rn,{}),onClick:()=>_(!0),children:S.camera.open}),U.jsx(ul,{isOpen:g,order:$,cubeSize:n,onSee:e=>{r(e),f(null)},onDone:()=>{_(!1);let e=su(de().stickers[n],n);e?z(e):(R(),x(!0))},onClose:()=>_(!1)})]}),U.jsx(ld,{stickers:e,cubeSize:n,sides:v?Object.keys(ce):[o],wrongSpots:re,onSelect:le}),U.jsxs(ot,{"data-wrong":!!N,"aria-live":`polite`,children:[U.jsx(L,{variant:`subtitle1`,component:`h2`,children:N?S.problems.title:O?S.swap.title:E?S.moved.title:w.length>0?S.turned.title:b?S.camera.doneTitle:v?S.compare.title:S.sideTitle(P+1,S.sides[o])}),U.jsx(nt,{children:U.jsx(tt,{children:(()=>{if(N)return ud(N);if(O?.isDone)return S.swap.done;if(O)return Object.keys(ce).length>0?S.swap.second:S.swap.first;if(E)return`${S.moved.text} ${S.compare.text}`;if(w.length>0){let e=A?S.holdColours:S.sides,t=w.map(t=>e[t]).join(S.comma);return`${S.turned[A?`normal`:`mini`](t)} ${S.compare.text}`}return b?`${S.compare.text} ${S.camera.done}`:v?S.compare.text:S.howToHold[A?`normal`:`mini`][o]})()})})]}),v?U.jsx(od,{stickers:e,cubeSize:n,numbers:ce,hasSwapped:O?.isDone,onSelect:le}):U.jsxs(U.Fragment,{children:[U.jsxs(at,{children:[U.jsx(ni,{side:A?o:null,children:U.jsx(ct,{stickers:e,cubeSize:n,side:o,spots:j,spot:M,wrongSpots:re,onChoose:l})}),U.jsxs(F,{disabled:!cd(e,n,o),onClick:()=>{r(si(e,o)),l(null),f(null)},children:[U.jsx(an,{}),S.turnSide]})]}),U.jsx(en,{getNumLeft:t=>te(n)-ae(e,t),onPaint:e=>{M!==null&&(ne(M,e),l(null),f(null))}})]}),U.jsx(lt,{children:U.jsxs(i,{"data-spread":`true`,children:[U.jsx(F,{onClick:()=>{window.confirm(S.confirmClear)&&(et(),f(null),I($[0]))},children:S.clear}),ie&&!v&&U.jsx(F,{onClick:R,children:S.compare.button}),ie&&v&&!A&&U.jsx(F,{onClick:B?R:oe,children:B?S.swap.cancel:S.swap.button}),ie?U.jsx(F,{variant:`contained`,disabled:m,onClick:async()=>{let t=C(e,n),r=t&&su(e,n);if(r&&!C(r.stickers,n))z(r);else if(f(t),t)t.spots.length>0&&I(d(t.spots[0],n)),p(!0);else{h(!0);try{await a()}catch(e){console.error(`Failed to solve this cube:`,e),f({id:`failed`,spots:[]}),p(!0)}h(!1)}},children:m?S.solving:S.solve}):U.jsx(F,{variant:cd(e,n,o)?`contained`:`outlined`,onClick:()=>{let t=[...$.slice(P+1),...$.slice(0,P)];I(t.find(t=>!cd(e,n,t))??t[0])},children:S.nextSide})]})})]})},ef=({onBack:e,onOpenSolution:t})=>{let{cubeSize:i,stickers:a}=W.useSyncExternalStore(n,de);W.useEffect(()=>{i===5?tn():i!==`pyraminx`&&oe()},[i]);let o=async()=>{ue(await re(a[i],i)),t(i)},s=i===p,{title:c}=D.screens[s?`own${p}`:`own`];return U.jsxs(u,{children:[U.jsx(rt,{title:c,onBack:e}),U.jsxs(dt,{children:[U.jsx(st,{children:U.jsx(O,{sizes:M,value:i,onChange:le})}),s?U.jsx(or,{stickers:a[i],onChange:r,onClear:et,onSolve:o}):U.jsx(dd,{stickers:a[i],cubeSize:i,onSolve:o},i)]})]})};export{ef as default};