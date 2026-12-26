import{$n as e,Bn as t,Dn as n,Dr as r,En as i,F as a,Fn as o,Fs as s,Gn as c,Gr as l,Hn as u,I as d,In as f,Kn as p,Ko as m,Ln as h,Lr as g,Mn as _,Nn as v,Ns as y,On as b,Pn as x,Qn as S,Rn as C,Tn as w,V as T,Wn as E,Wr as D,Xn as O,Yn as k,Zi as A,Zn as j,_n as M,ai as N,bn as ee,da as P,di as F,gi as I,gt as L,jn as te,js as R,k as z,kn as B,mi as V,pt as H,qi as ne,qn as re,tr as ie,ua as ae,vn as oe,wn as se,xn as ce,xr as le,yn as ue,zn as U}from"./index-DYqeAI2j.js";import{n as de,r as et}from"./LessonText-CzA9ReRs.js";import{t as tt}from"./TopBar-CMyDm_E1.js";import{a as nt,c as rt,i as it,l as at,n as ot,o as st,r as ct,s as lt,t as ut,u as dt}from"./SideEditor-CXMnVnG9.js";import{n as W,t as en}from"./triangles-DtumLjZU.js";var G=ae(),tn=A([G.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),G.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),nn=A(G.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),rn=A(G.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),K=s(y(),1),an=P.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${g} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${z} {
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
`,on=P.div`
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
  ${g} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${z} {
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
`,sn={true:W(!0,.78),false:W(!1,.78)},cn={true:W(!0,.8),false:W(!1,.8)},q=.35,ln={L:[0,0],F:[3+q,0],R:[2*(3+q),0],D:[3+q,en+q]},un=`-0.2 -0.2 ${9+2*q+.4} ${2*en+q+.4}`,dn=.5,er=({stickers:e,side:t,wrongSpots:n,onSelect:i})=>G.jsx(an,{dir:`ltr`,children:G.jsx(`svg`,{viewBox:un,role:`group`,"aria-label":r.allSides,children:c.map(a=>{let o=sn[S(a)];return G.jsxs(`g`,{role:`button`,"aria-label":r.sides[a],"data-current":a===t,transform:`translate(${ln[a].join()})`,onClick:()=>i(a),children:[O(a).map(t=>{let{points:r,middle:i}=o.stickers[k(t)];return G.jsxs(`g`,{children:[G.jsx(`polygon`,{points:r,"data-wrong":n.includes(t),fill:L(e[t]).background}),G.jsx(H,{letter:e[t],x:i[0],y:i[1],size:dn})]},t)}),G.jsx(`polygon`,{"data-frame":!0,points:o.whole})]},a)})})}),tr=({stickers:e,side:t,chosenSpot:n,wrongSpots:i,onChoose:a})=>{let o=cn[S(t)];return G.jsx(on,{dir:`ltr`,children:G.jsxs(`svg`,{viewBox:`-0.15 -0.15 3.3 ${en+.3}`,role:`group`,"aria-label":r.sides[t],children:[G.jsx(`polygon`,{"data-body":!0,points:o.whole}),O(t).map((t,s)=>{let{points:c,middle:l}=o.stickers[k(t)],u=e[t];return G.jsxs(`g`,{role:`button`,tabIndex:0,"aria-label":r.sticker(s+1,r.colours[u]??r.noColour),"aria-pressed":t===n,"data-empty":!u,"data-wrong":i.includes(t),onClick:()=>a(t),onKeyDown:e=>{[` `,`Enter`].includes(e.key)&&(e.preventDefault(),a(t))},children:[G.jsx(`polygon`,{points:c,fill:L(u).background}),G.jsx(H,{letter:u,x:l[0],y:l[1],size:dn})]},t)})]})})},nr=({id:e,colour:t,count:n,needed:i})=>{let{problems:a}=r.pyramid;return e===`tooMany`?a.tooMany(r.colours[t],n,i):a[e]??r.problems[e]},rr=(e,t)=>O(t).every(t=>e[t]),ir=({stickers:t,onChange:n,onClear:i,onSolve:o})=>{let[s,l]=K.useState(c[0]),[u,d]=K.useState(null),[f,m]=K.useState(null),[h,g]=K.useState(!1),[_,v]=K.useState(null),y=u??O(s).find(e=>!t[e])??null,b=f?.spots??[],x=h?f:null,S=!t.includes(null),C=c.indexOf(s),w=e=>{l(e),d(null),g(!1),v(null)};return G.jsxs(G.Fragment,{children:[G.jsx(er,{stickers:t,side:s,wrongSpots:b,onSelect:w}),G.jsxs(it,{"data-wrong":!!x,"aria-live":`polite`,children:[G.jsx(V,{variant:`subtitle1`,component:`h2`,children:x?r.problems.title:_?_.isMoved?r.moved.title:r.turned.title:r.pyramid.sideTitle(C+1,r.sides[s])}),G.jsx(et,{children:G.jsx(de,{children:(()=>{if(x)return nr(x);if(_){let e=_.sides.map(e=>r.sides[e]);return`${_.isMoved?r.moved.text:r.turned.mini(e.join(r.comma))} ${r.pyramid.solveNow}`}return r.pyramid.howToHold[s]})()})})]}),G.jsx(tr,{stickers:t,side:s,chosenSpot:y,wrongSpots:b,onChoose:d}),G.jsx(ut,{colours:E,getNumLeft:e=>9-p(t,e),onPaint:e=>{y!==null&&(n(t.map((t,n)=>n===y?e:t)),d(null),m(null),v(null))}}),G.jsx(st,{children:G.jsxs(a,{"data-spread":`true`,children:[G.jsx(F,{onClick:()=>{window.confirm(r.pyramid.confirmClear)&&(i(),m(null),w(c[0]))},children:r.clear}),S?G.jsx(F,{variant:`contained`,onClick:()=>{let r=re(t),i=r&&e(t);i?(n(i.stickers),w(c[0]),m(null),v(i)):(m(r),r?(r.spots.length>0&&w(j(r.spots[0])),g(!0)):o())},children:r.solve}):G.jsx(F,{variant:rr(t,s)?`contained`:`outlined`,onClick:()=>{let e=[...c.slice(C+1),...c.slice(0,C)];w(e.find(e=>!rr(t,e))??e[0])},children:r.nextSide})]})})]})},ar=.76,or=100*ar,sr=P.div`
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

  ${z} {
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
`,cr=P.div`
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

  ${z} {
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
`,lr=P.div`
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
    grid-template: ${12}% ${or}% ${12}% / ${12}% ${or}% ${12}%;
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
`,ur=P.div`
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
`,dr=P.div`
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
`,ei=({side:e,children:t})=>{let{top:n,...i}=e?h(e):{};return G.jsxs(dr,{dir:`ltr`,children:[t,e&&G.jsx(`b`,{"data-at":`top`,dir:`auto`,style:L(n),children:r.onTop[n]}),Object.entries(i).map(([e,t])=>G.jsx(`i`,{"data-at":e,style:L(t)},e))]})},ti=[0,1,2,3],ni=e=>{let t=e.length/B.length;return B.map((n,r)=>e.slice(r*t,(r+1)*t))},ri=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return ri(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},ii=e=>ti.map(t=>ri(e,t)),ai=(e,t)=>ni(e).flatMap((e,n)=>B[n]===t?ri(e):e),oi=B.reduce(e=>e.flatMap(e=>ti.map(t=>[...e,t])),[[]]),si=e=>e.every(e=>e===0)?0:new Set(e).size,ci=e=>e>3?10:4,li=(e,t)=>{if(!B.every(n=>U(t,n).every(t=>e[t])))return null;let n=ni(e).map(ii),r=e=>x(e.all,t)===null,i=oi.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:v(r,t),numHolds:si(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ci(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=B.filter(n=>U(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},J={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},ui={F:[108,196,32],B:[54,158,212]},Y=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},di=.04,ea=.004,X=e=>{let t=e.map(Y),n=di*Math.max(...t,ea),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},ta=e=>Math.log(e.map(Y).reduce((e,t)=>e+t,0)/3+di),na=e=>Object.fromEntries(b.map(t=>[t,X(e[t])])),ra=na(J),ia=[{...J,...ui},{...J,F:ui.F},{...J,B:ui.B}].map(na),aa=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},oa=e=>e.reduce((e,t)=>e+t,0),Z=e=>oa(e)/e.length,sa=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),ca=(e,t)=>e.map((e,n)=>e-t[n]),la=(e,t)=>e.map((e,n)=>e+t[n]),Q=(e,t)=>{let[n,r]=ca(e,t);return n*n+r*r},ua=(e,t)=>e.filter(e=>u(Number(e),t)),da=.15,eo=(e,n,r)=>{if(!t(r))return()=>0;let i=f(n,r),a=o(r,i);if(!e[a])return()=>0;let s=ta(e[n])-ta(e[a]);return e=>{let t=ta(J[e])-ta(J[i]);return da*(s-t)**2}},to=(e,t,n=()=>0)=>{let r=r=>Q(e,t[r])+n(r);return b.reduce((e,t)=>r(t)<r(e)?t:e)},no=(e,t)=>e.length===b.length*C(t),ro=(e,t=ra)=>Object.fromEntries(b.map(n=>[n,la(t[n],e)])),io=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ao=.6,oo=3,so=(e,t,n)=>{let r=Object.keys(e);if(no(r,n))return ro(ca(sa(Object.values(e),Z),sa(Object.values(ra),Z)));let i=ua(r,n),a=a=>oa(r.map(r=>{let o=n=>Q(e[r],a[n])+t[r](n);return i.includes(r)?oo*o(f(r,n)):Math.min(...b.map(o))})),o=(e,t)=>io.map(t=>ro(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(ra,0).concat(ia.flatMap(e=>o(e,ao))).reduce((e,t)=>t.cost<e.cost?t:e).known},co=(e,t,n)=>{let r=Object.keys(e),i=ua(r,n),a=(r,a)=>i.includes(r)&&f(r,n)!==a?1/0:Q(e[r],t[a]),o=Object.fromEntries(b.map(e=>[e,C(n)])),s={};for(let e of i)s[e]=f(e,n),o[s[e]]--;r.flatMap(e=>b.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of b)for(let t of b){if(e===t)continue;let n=[c(e,t),c(t,e)],r=b.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},lo=4,uo=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,X(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,eo(e,n,t)])),a=so(n,i,t),o=no(r,t),s={};for(let e=0;e<(o?lo:1);e++)s=o?co(n,a,t):Object.fromEntries(r.map(e=>[e,to(n[e],a,i[e])])),a=Object.fromEntries(b.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,sa(t.map(e=>n[e]),aa)]:[e,a[e]]}));for(let e of ua(r,t))s[e]=f(e,t);return s},es=`URL`,ts=(e,t)=>{let n=X(e),[r]=ia;if(to(n,r)===t)return!1;let i=to(n,ra);return i===t||es.includes(i)&&es.includes(t)?!1:![i,t].includes(`D`)},ns=20,rs=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Z(n.map((e,t)=>Math.abs(e-r[t])))<ns},is=.15,as=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(X));return r.some(e=>ii(e).some(e=>Z(e.map((e,t)=>Q(e,n[t])))<is))},os=.4,ss=.25,cs=.5,ls=.6,us=[.05,.2],ds=[.85,1],ec=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>oa(e)-oa(t))},tc=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Z(r.map(t=>t[e])))},nc=200,rc=245,ic=e=>{let t=tc(e,us),n=tc(e,ds),r=n.map((e,n)=>e>rc?1:Y(e)-Y(t[n]));return Math.max(...n)>nc&&Q(X(t),X(n))>.09&&Math.min(...r)>.1*Math.max(...r)},ac=(e,t,n,r)=>{let i=i=>ec(e,t,n,r,i);return ic(i(cs))?tc(i(ls),us):tc(i(os),[ss,.75])},oc=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(U(t,n).map((n,i)=>[n,ac(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:sc,save:cc,subscribe:lc}=R(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),uc=()=>sc().hand,dc=()=>cc({hand:uc()===`left`?`right`:`left`}),el=lc,tl=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,nl=[`NotAllowedError`,`SecurityError`],rl=e=>{let[t,n]=K.useState(`waiting`),[r,i]=K.useState(!1);return K.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(nl.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},il=e=>32*Math.max(3,e),al=250,ol=[1,2],sl=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ar*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},cl=(e,t,n,r)=>{if(t.length>0&&rs(e,t.at(-1)))return`sameSide`;let i=o(n,r);return i===null?as(e,t)?`shownSide`:null:ts(e[i],r)?`otherSide`:null},ll=({order:e,cubeSize:n,onSee:i,onDone:a,onClose:o})=>{let s=K.useRef(null),c=K.useRef(null),{state:u,isBack:d}=rl(s),f=K.useSyncExternalStore(el,uc),[p,m]=K.useState(null),h=p??(d?2:1),[g,_]=K.useState([]),[v,y]=K.useState({}),[b,x]=K.useState(null),S=e[g.length],C=S?U(n,S):[];K.useEffect(()=>{if(u!==`on`||!S)return;let e=setInterval(()=>{let e=sl(s.current,c.current,h);if(!e)return;let t=oc(e,n,S);y(uo(Object.assign({},...g,t),n)),cl(t,g,n,S)||x(null)},al);return()=>clearInterval(e)},[u,n,S,g,h]);let w=()=>{let t=sl(s.current,c.current,h);if(!t)return;let r=oc(t,n,S),o=cl(r,g,n,S);if(!b&&o){x(o);return}x(null);let l=[...g,r];i(uo(Object.assign({},...l),n)),l.length===e.length?a():_(l)},T=()=>{x(null),_(g.slice(0,-1))},E=u===`on`,O=r.howToHold[t(n)?`normal`:`mini`][S];return G.jsxs(sr,{children:[G.jsxs(`header`,{children:[G.jsx(V,{variant:`h6`,component:`h2`,children:r.sideTitle(g.length+1,r.sides[S])}),G.jsxs(`div`,{children:[E&&G.jsx(D,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":r.camera.zoom,onChange:(e,t)=>t&&m(t),children:ol.map(e=>G.jsx(l,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),G.jsx(I,{"aria-label":r.camera.close,onClick:o,children:G.jsx(ne,{})})]})]}),G.jsx(et,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:G.jsx(de,{children:E?b===`sameSide`?`${r.camera.sameSide} ${O}`:b===`shownSide`?r.camera.shownSide:b?r.camera.otherSide(r.holdColours[S]):O:r.camera[u]})}),G.jsxs(lr,{children:[G.jsx(`video`,{ref:s,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${h})`}}),G.jsx(`canvas`,{ref:c,width:il(n),height:il(n),hidden:!0}),E&&G.jsx(ei,{side:t(n)?S:null,children:G.jsx(ur,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${n}, 1fr)`},children:C.map(e=>G.jsx(`span`,{children:v[e]&&G.jsx(`i`,{style:L(v[e])})},e))})})]}),G.jsxs(cr,{"data-hand":f,dir:`ltr`,children:[G.jsx(F,{variant:`contained`,size:`large`,startIcon:G.jsx(tn,{}),disabled:!E,onClick:w,children:b?r.camera.takeAnyway:r.camera.take}),G.jsx(I,{"aria-label":r.camera.otherHand,title:r.camera.otherHand,onClick:dc,children:G.jsx(rn,{})}),G.jsx(F,{disabled:g.length===0,onClick:T,children:r.camera.previous})]}),G.jsxs(V,{variant:`body2`,color:`text.secondary`,children:[t(n)&&r.camera.edges,!t(n)&&g.length>0&&r.camera.anyOrder,` `,g.length===0&&`${r.camera.fit} ${r.camera.private}`,G.jsx(`span`,{children:r.camera.shiny})]})]})},ul=({isOpen:e,...t})=>G.jsx(N,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:G.jsx(ll,{...t})}),dl=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],eu=(e,t,n)=>n===0?e:eu(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),tu=e=>dl.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:eu(U(e,t),e,r)}))),nu=B.indexOf(`F`),ru=[...`RUDLB`].map(e=>B.indexOf(e)),iu=3,au=(e,t,n)=>{let r=[],i=e[nu][0].map(()=>null),a=B.map(()=>i);a[nu]=e[nu][0];let o=(s,c,l,u)=>{if(s===ru.length){let e=a.flat();r.push({stickers:e,numWrong:v(e,t),numMoved:u,numHolds:si(l)});return}let d=ru[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,_(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,ru,[0],0),r},ou=(e,t)=>{let n=ni(e).map(ii),r=t>2?iu:0;for(let e=0;e<=r;e++){let[r]=au(n,t,e).filter(({numWrong:e})=>e<=ci(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},su=(e,n)=>{let r=li(e,n),i=B.every(t=>U(n,t).every(t=>e[t]));if(t(n)||!i)return r;let a=r?.stickers??e;if(!x(a,n))return r;let o=ou(e,n);return o&&(o.numWrong<v(a,n)||!x(o.stickers,n))?{stickers:o.stickers,sides:[],isMoved:!0}:r},cu=(e,t,n,r)=>{let i=tu(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=li(s,r);return c&&!x(c.stickers,r)?c.stickers:s},lu=P.div`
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

  ${z} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,uu=.87,du=.42,ed=[0,1],td={top:{start:[0,-2*du],row:[uu,du],column:[-.87,du]},before:{start:[-.87,-.42],row:[uu,du],column:ed},next:{start:[0,0],row:[uu,-.42],column:ed}},nd=`#16181c`,rd=.09,id=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),ad=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=id(td[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return G.jsxs(G.Fragment,{children:[G.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:nd,stroke:nd}),e.map((e,t)=>{let[i,o]=[rd,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=L(n[e]);return G.jsxs(`g`,{children:[G.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),G.jsx(H,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&G.jsxs(`g`,{"data-number":!0,children:[G.jsx(`circle`,{cx:o,cy:s,r:.17}),G.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},od=({stickers:e,cubeSize:n,numbers:i={},hasSwapped:a,onSelect:o})=>G.jsx(lu,{dir:`ltr`,children:tu(n).map(s=>{let[{face:c}]=s;return G.jsxs(`figure`,{children:[G.jsx(`figcaption`,{dir:`auto`,style:t(n)?L(c):null,children:t(n)?r.onTop[c]:r.sides[c]}),G.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:s.map(({face:t,place:s,spots:c})=>G.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":r.sides[t],"data-chosen":t in i,"data-moved":a&&t in i,onClick:()=>o(t),onKeyDown:({key:e})=>e===`Enter`&&o(t),children:G.jsx(ad,{spots:c,place:s,stickers:e,cubeSize:n,number:i[t]})},t))})]},c)})}),$=[...`FRBLUD`],sd={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},cd=(e,t,n)=>U(t,n).every(t=>e[t]),ld=({stickers:e,cubeSize:t,sides:n,wrongSpots:i,onSelect:a})=>G.jsx(nt,{dir:`ltr`,children:G.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":r.allSides,children:$.map(o=>{let[s,c]=sd[o],l=3/t;return G.jsxs(`g`,{role:`button`,"aria-label":r.sides[o],"data-current":n.includes(o),onClick:()=>a(o),children:[U(t,o).map((n,r)=>G.jsxs(K.Fragment,{children:[G.jsx(`rect`,{x:s+.15+r%t*l*.9,y:c+.15+Math.floor(r/t)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":i.includes(n),fill:L(e[n]).background}),G.jsx(H,{letter:e[n],x:s+.15+(r%t*.9+.4)*l,y:c+.15+(Math.floor(r/t)*.9+.4)*l,size:.8*l})]},n)),G.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),ud=({id:e,colour:t,count:n,needed:i})=>e===`tooMany`?r.problems.tooMany(r.colours[t],n,i):r.problems[e],dd=({stickers:e,cubeSize:n,onSolve:o})=>{let[s,c]=K.useState($[0]),[l,u]=K.useState(null),[d,p]=K.useState(null),[m,h]=K.useState(!1),[g,_]=K.useState(!1),[v,y]=K.useState(!1),[b,S]=K.useState(!1),[T,E]=K.useState(!1),[D,O]=K.useState([]),[k,A]=K.useState(!1),[j,M]=K.useState(null),N=t(n),ee=U(n,s),P=l??ee.find(t=>!e[t])??null,I=d?.spots??[],L=m?d:null,R=$.every(t=>cd(e,n,t)),z=$.indexOf(s),B=e=>{c(e),u(null),h(!1),S(!1),E(!1),O([]),A(!1),M(null)},H=()=>{B($[0]),p(null),S(!0)},ne=e=>{i(e.stickers),H(),O($.filter(t=>e.sides.includes(t))),A(!!e.isMoved)},re=()=>{H(),M({numbers:{}})},ie=t=>{let[r]=Object.keys(j.numbers);r?r===t?M({numbers:{}}):(i(cu(e,r,t,n)),M({numbers:{[t]:1,[r]:2},isDone:!0})):M({numbers:{[t]:1}})},ae=j!==null&&!j.isDone,oe=j?.numbers??{},se=ae?ie:B;return G.jsxs(G.Fragment,{children:[tl()&&G.jsxs(ct,{children:[G.jsx(F,{variant:`outlined`,startIcon:G.jsx(tn,{}),onClick:()=>y(!0),children:r.camera.open}),G.jsx(ul,{isOpen:v,order:$,cubeSize:n,onSee:e=>{i(e),p(null)},onDone:()=>{y(!1);let e=su(ce().stickers[n],n);e?ne(e):(H(),E(!0))},onClose:()=>y(!1)})]}),G.jsx(ld,{stickers:e,cubeSize:n,sides:b?Object.keys(oe):[s],wrongSpots:I,onSelect:se}),G.jsxs(it,{"data-wrong":!!L,"aria-live":`polite`,children:[G.jsx(V,{variant:`subtitle1`,component:`h2`,children:L?r.problems.title:j?r.swap.title:k?r.moved.title:D.length>0?r.turned.title:T?r.camera.doneTitle:b?r.compare.title:r.sideTitle(z+1,r.sides[s])}),G.jsx(et,{children:G.jsx(de,{children:(()=>{if(L)return ud(L);if(j?.isDone)return r.swap.done;if(j)return Object.keys(oe).length>0?r.swap.second:r.swap.first;if(k)return`${r.moved.text} ${r.compare.text}`;if(D.length>0){let e=N?r.holdColours:r.sides,t=D.map(t=>e[t]).join(r.comma);return`${r.turned[N?`normal`:`mini`](t)} ${r.compare.text}`}return T?`${r.compare.text} ${r.camera.done}`:b?r.compare.text:r.howToHold[N?`normal`:`mini`][s]})()})})]}),b?G.jsx(od,{stickers:e,cubeSize:n,numbers:oe,hasSwapped:j?.isDone,onSelect:se}):G.jsxs(G.Fragment,{children:[G.jsxs(rt,{children:[G.jsx(ei,{side:N?s:null,children:G.jsx(ot,{stickers:e,cubeSize:n,side:s,spots:ee,spot:P,wrongSpots:I,onChoose:u})}),G.jsxs(F,{disabled:!cd(e,n,s),onClick:()=>{i(ai(e,s)),u(null),p(null)},children:[G.jsx(nn,{}),r.turnSide]})]}),G.jsx(ut,{getNumLeft:t=>C(n)-te(e,t),onPaint:e=>{P!==null&&(w(P,e),u(null),p(null))}})]}),G.jsx(st,{children:G.jsxs(a,{"data-spread":`true`,children:[G.jsx(F,{onClick:()=>{window.confirm(r.confirmClear)&&(ue(),p(null),B($[0]))},children:r.clear}),R&&!b&&G.jsx(F,{onClick:H,children:r.compare.button}),R&&b&&!N&&G.jsx(F,{onClick:ae?H:re,children:ae?r.swap.cancel:r.swap.button}),R?G.jsx(F,{variant:`contained`,disabled:g,onClick:async()=>{let t=x(e,n),r=t&&su(e,n);if(r&&!x(r.stickers,n))ne(r);else if(p(t),t)t.spots.length>0&&B(f(t.spots[0],n)),h(!0);else{_(!0);try{await o()}catch(e){console.error(`Failed to solve this cube:`,e),p({id:`failed`,spots:[]}),h(!0)}_(!1)}},children:g?r.solving:r.solve}):G.jsx(F,{variant:cd(e,n,s)?`contained`:`outlined`,onClick:()=>{let t=[...$.slice(z+1),...$.slice(0,z)];B(t.find(t=>!cd(e,n,t))??t[0])},children:r.nextSide})]})})]})},ef=({onBack:e,onOpenSolution:t})=>{let{cubeSize:r,stickers:a}=K.useSyncExternalStore(n,ce);K.useEffect(()=>{r===5?dt():r!==`pyraminx`&&ie()},[r]);let o=async()=>{se(await ee(a[r],r)),t(r)},s=r===m,{title:c}=le.screens[s?`own${m}`:`own`];return G.jsxs(d,{children:[G.jsx(tt,{title:c,onBack:e}),G.jsxs(lt,{children:[G.jsx(at,{children:G.jsx(T,{sizes:M,value:r,onChange:oe})}),s?G.jsx(ir,{stickers:a[r],onChange:i,onClear:ue,onSolve:o}):G.jsx(dd,{stickers:a[r],cubeSize:r,onSolve:o},r)]})]})};export{ef as default};