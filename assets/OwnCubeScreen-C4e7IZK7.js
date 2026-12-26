import{An as e,Dn as t,Dr as n,En as r,Er as i,F as a,Fn as o,Gi as s,I as c,Ki as l,Ln as u,Mi as d,Mn as f,Nn as p,Oi as ee,On as m,Qo as te,Sn as h,Tn as g,V as _,Vr as v,Xr as ne,Zr as y,_n as b,bn as x,dn as S,dt as C,es as w,fn as T,hn as re,jn as E,k as D,kn as O,lr as k,mn as A,mt as j,ns as M,pn as ie,qr as N,rr as ae,vn as oe,wn as se,xn as P,yn as F}from"./index-C2PBIfhx.js";import{n as ce,r as le}from"./LessonText-BqSj0aKt.js";import{t as I}from"./TopBar-CqqNRn-v.js";import{a as L,c as ue,i as de,l as R,n as et,o as tt,r as nt,s as z,t as rt,u as it}from"./SideEditor-Bz5HXx3N.js";var B=s(),at=d([B.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),B.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),ot=d(B.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),st=d(B.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),V=M(w(),1),ct=.76,H=100*ct,U=l.div`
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

  ${D} {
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
`,lt=l.div`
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

  ${D} {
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
`,ut=l.div`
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
    grid-template: ${12}% ${H}% ${12}% / ${12}% ${H}% ${12}%;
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
`,dt=l.div`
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
`,en=l.div`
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
`,tn=({side:t,children:n})=>{let{top:r,...i}=t?e(t):{};return B.jsxs(en,{dir:`ltr`,children:[n,t&&B.jsx(`b`,{"data-at":`top`,dir:`auto`,style:j(r),children:k.onTop[r]}),Object.entries(i).map(([e,t])=>B.jsx(`i`,{"data-at":e,style:j(t)},e))]})},nn=[0,1,2,3],rn=e=>{let t=e.length/h.length;return h.map((n,r)=>e.slice(r*t,(r+1)*t))},an=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return an(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},on=e=>nn.map(t=>an(e,t)),sn=(e,t)=>rn(e).flatMap((e,n)=>h[n]===t?an(e):e),cn=h.reduce(e=>e.flatMap(e=>nn.map(t=>[...e,t])),[[]]),ln=e=>e.every(e=>e===0)?0:new Set(e).size,un=e=>e>3?10:4,dn=(e,n)=>{if(!h.every(t=>f(n,t).every(t=>e[t])))return null;let i=rn(e).map(on),a=e=>t(e.all,n)===null,o=cn.map(e=>{let t=e.flatMap((e,t)=>i[t][e]);return{all:t,numWrong:r(t,n),numHolds:ln(e)}}),[s]=o;if(a(s))return null;let c=Math.min(...o.map(({numWrong:e})=>e));if(c>un(n))return null;let l=o.filter(({numWrong:e})=>e===c).sort((e,t)=>e.numHolds-t.numHolds),u=l.find(a)??l[0],d=h.filter(t=>f(n,t).some(t=>u.all[t]!==e[t]));return d.length===0?null:{stickers:u.all,sides:d}},W={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},er={F:[108,196,32],B:[54,158,212]},G=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},tr=.04,nr=.004,K=e=>{let t=e.map(G),n=tr*Math.max(...t,nr),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},q=e=>Math.log(e.map(G).reduce((e,t)=>e+t,0)/3+tr),rr=e=>Object.fromEntries(P.map(t=>[t,K(e[t])])),J=rr(W),ir=[{...W,...er},{...W,F:er.F},{...W,B:er.B}].map(rr),ar=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},Y=e=>e.reduce((e,t)=>e+t,0),X=e=>Y(e)/e.length,or=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),sr=(e,t)=>e.map((e,n)=>e-t[n]),cr=(e,t)=>e.map((e,n)=>e+t[n]),Z=(e,t)=>{let[n,r]=sr(e,t);return n*n+r*r},lr=(e,t)=>e.filter(e=>o(Number(e),t)),ur=.15,dr=(e,t,n)=>{if(!p(n))return()=>0;let r=O(t,n),i=m(n,r);if(!e[i])return()=>0;let a=q(e[t])-q(e[i]);return e=>{let t=q(W[e])-q(W[r]);return ur*(a-t)**2}},ei=(e,t,n=()=>0)=>{let r=r=>Z(e,t[r])+n(r);return P.reduce((e,t)=>r(t)<r(e)?t:e)},ti=(e,t)=>e.length===P.length*E(t),ni=(e,t=J)=>Object.fromEntries(P.map(n=>[n,cr(t[n],e)])),ri=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ii=.6,ai=3,oi=(e,t,n)=>{let r=Object.keys(e);if(ti(r,n))return ni(sr(or(Object.values(e),X),or(Object.values(J),X)));let i=lr(r,n),a=a=>Y(r.map(r=>{let o=n=>Z(e[r],a[n])+t[r](n);return i.includes(r)?ai*o(O(r,n)):Math.min(...P.map(o))})),o=(e,t)=>ri.map(t=>ni(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(J,0).concat(ir.flatMap(e=>o(e,ii))).reduce((e,t)=>t.cost<e.cost?t:e).known},si=(e,t,n)=>{let r=Object.keys(e),i=lr(r,n),a=(r,a)=>i.includes(r)&&O(r,n)!==a?1/0:Z(e[r],t[a]),o=Object.fromEntries(P.map(e=>[e,E(n)])),s={};for(let e of i)s[e]=O(e,n),o[s[e]]--;r.flatMap(e=>P.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of P)for(let t of P){if(e===t)continue;let n=[c(e,t),c(t,e)],r=P.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},ci=4,li=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,K(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,dr(e,n,t)])),a=oi(n,i,t),o=ti(r,t),s={};for(let e=0;e<(o?ci:1);e++)s=o?si(n,a,t):Object.fromEntries(r.map(e=>[e,ei(n[e],a,i[e])])),a=Object.fromEntries(P.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,or(t.map(e=>n[e]),ar)]:[e,a[e]]}));for(let e of lr(r,t))s[e]=O(e,t);return s},ui=`URL`,di=(e,t)=>{let n=K(e),[r]=ir;if(ei(n,r)===t)return!1;let i=ei(n,J);return i===t||ui.includes(i)&&ui.includes(t)?!1:![i,t].includes(`D`)},ea=20,ta=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return X(n.map((e,t)=>Math.abs(e-r[t])))<ea},na=.15,ra=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(K));return r.some(e=>on(e).some(e=>X(e.map((e,t)=>Z(e,n[t])))<na))},ia=.4,aa=.25,oa=.5,sa=.6,ca=[.05,.2],la=[.85,1],ua=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>Y(e)-Y(t))},Q=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>X(r.map(t=>t[e])))},da=200,eo=245,to=e=>{let t=Q(e,ca),n=Q(e,la),r=n.map((e,n)=>e>eo?1:G(e)-G(t[n]));return Math.max(...n)>da&&Z(K(t),K(n))>.09&&Math.min(...r)>.1*Math.max(...r)},no=(e,t,n,r)=>{let i=i=>ua(e,t,n,r,i);return to(i(oa))?Q(i(sa),ca):Q(i(ia),[aa,.75])},ro=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(f(t,n).map((n,i)=>[n,no(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:io,save:ao,subscribe:oo}=te(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),so=()=>io().hand,co=()=>ao({hand:so()===`left`?`right`:`left`}),lo=oo,uo=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,es=[`NotAllowedError`,`SecurityError`],ts=e=>{let[t,n]=V.useState(`waiting`),[r,i]=V.useState(!1);return V.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(es.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},ns=e=>32*Math.max(3,e),rs=250,is=[1,2],as=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ct*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},os=(e,t,n,r)=>{if(t.length>0&&ta(e,t.at(-1)))return`sameSide`;let i=m(n,r);return i===null?ra(e,t)?`shownSide`:null:di(e[i],r)?`otherSide`:null},ss=({order:e,cubeSize:t,onSee:r,onDone:a,onClose:o})=>{let s=V.useRef(null),c=V.useRef(null),{state:l,isBack:u}=ts(s),d=V.useSyncExternalStore(lo,so),[m,te]=V.useState(null),h=m??(u?2:1),[g,_]=V.useState([]),[v,b]=V.useState({}),[x,S]=V.useState(null),C=e[g.length],w=C?f(t,C):[];V.useEffect(()=>{if(l!==`on`||!C)return;let e=setInterval(()=>{let e=as(s.current,c.current,h);if(!e)return;let n=ro(e,t,C);b(li(Object.assign({},...g,n),t)),os(n,g,t,C)||S(null)},rs);return()=>clearInterval(e)},[l,t,C,g,h]);let T=()=>{let n=as(s.current,c.current,h);if(!n)return;let i=ro(n,t,C),o=os(i,g,t,C);if(!x&&o){S(o);return}S(null);let l=[...g,i];r(li(Object.assign({},...l),t)),l.length===e.length?a():_(l)},re=()=>{S(null),_(g.slice(0,-1))},E=l===`on`,D=k.howToHold[p(t)?`normal`:`mini`][C];return B.jsxs(U,{children:[B.jsxs(`header`,{children:[B.jsx(ne,{variant:`h6`,component:`h2`,children:k.sideTitle(g.length+1,k.sides[C])}),B.jsxs(`div`,{children:[E&&B.jsx(i,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":k.camera.zoom,onChange:(e,t)=>t&&te(t),children:is.map(e=>B.jsx(n,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),B.jsx(y,{"aria-label":k.camera.close,onClick:o,children:B.jsx(ee,{})})]})]}),B.jsx(le,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:B.jsx(ce,{children:E?x===`sameSide`?`${k.camera.sameSide} ${D}`:x===`shownSide`?k.camera.shownSide:x?k.camera.otherSide(k.holdColours[C]):D:k.camera[l]})}),B.jsxs(ut,{children:[B.jsx(`video`,{ref:s,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${h})`}}),B.jsx(`canvas`,{ref:c,width:ns(t),height:ns(t),hidden:!0}),E&&B.jsx(tn,{side:p(t)?C:null,children:B.jsx(dt,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:w.map(e=>B.jsx(`span`,{children:v[e]&&B.jsx(`i`,{style:j(v[e])})},e))})})]}),B.jsxs(lt,{"data-hand":d,dir:`ltr`,children:[B.jsx(N,{variant:`contained`,size:`large`,startIcon:B.jsx(at,{}),disabled:!E,onClick:T,children:x?k.camera.takeAnyway:k.camera.take}),B.jsx(y,{"aria-label":k.camera.otherHand,title:k.camera.otherHand,onClick:co,children:B.jsx(st,{})}),B.jsx(N,{disabled:g.length===0,onClick:re,children:k.camera.previous})]}),B.jsxs(ne,{variant:`body2`,color:`text.secondary`,children:[p(t)&&k.camera.edges,!p(t)&&g.length>0&&k.camera.anyOrder,` `,g.length===0&&`${k.camera.fit} ${k.camera.private}`,B.jsx(`span`,{children:k.camera.shiny})]})]})},cs=({isOpen:e,...t})=>B.jsx(v,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:B.jsx(ss,{...t})}),ls=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],us=(e,t,n)=>n===0?e:us(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ds=e=>ls.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:us(f(e,t),e,r)}))),ec=h.indexOf(`F`),tc=[...`RUDLB`].map(e=>h.indexOf(e)),nc=3,rc=(e,t,n)=>{let i=[],a=e[ec][0].map(()=>null),o=h.map(()=>a);o[ec]=e[ec][0];let s=(c,l,u,d)=>{if(c===tc.length){let e=o.flat();i.push({stickers:e,numWrong:r(e,t),numMoved:d,numHolds:ln(u)});return}let f=tc[c];for(let r of l)e[r].forEach((e,i)=>{o[f]=e,g(o.flat(),t)>n||s(c+1,l.filter(e=>e!==r),[...u,i],d+(r===f?0:1))});o[f]=a};return s(0,tc,[0],0),i},ic=(e,t)=>{let n=rn(e).map(on),r=t>2?nc:0;for(let e=0;e<=r;e++){let[r]=rc(n,t,e).filter(({numWrong:e})=>e<=un(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},ac=(e,n)=>{let i=dn(e,n),a=h.every(t=>f(n,t).every(t=>e[t]));if(p(n)||!a)return i;let o=i?.stickers??e;if(!t(o,n))return i;let s=ic(e,n);return s&&(s.numWrong<r(o,n)||!t(s.stickers,n))?{stickers:s.stickers,sides:[],isMoved:!0}:i},oc=(e,n,r,i)=>{let a=ds(i).flat(),[o,s]=[n,r].map(e=>a.find(t=>t.face===e).spots),c=[...e];o.forEach((t,n)=>{c[t]=e[s[n]],c[s[n]]=e[t]});let l=dn(c,i);return l&&!t(l.stickers,i)?l.stickers:c},sc=l.div`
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

  ${D} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,cc=.87,lc=.42,uc=[0,1],dc={top:{start:[0,-2*lc],row:[cc,lc],column:[-.87,lc]},before:{start:[-.87,-.42],row:[cc,lc],column:uc},next:{start:[0,0],row:[cc,-.42],column:uc}},el=`#16181c`,tl=.09,nl=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),rl=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=nl(dc[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return B.jsxs(B.Fragment,{children:[B.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:el,stroke:el}),e.map((e,t)=>{let[i,o]=[tl,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=j(n[e]);return B.jsxs(`g`,{children:[B.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),B.jsx(C,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&B.jsxs(`g`,{"data-number":!0,children:[B.jsx(`circle`,{cx:o,cy:s,r:.17}),B.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},il=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>B.jsx(sc,{dir:`ltr`,children:ds(t).map(a=>{let[{face:o}]=a;return B.jsxs(`figure`,{children:[B.jsx(`figcaption`,{dir:`auto`,style:p(t)?j(o):null,children:p(t)?k.onTop[o]:k.sides[o]}),B.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>B.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":k.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:B.jsx(rl,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],al={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},ol=(e,t,n)=>f(t,n).every(t=>e[t]),sl=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>B.jsx(L,{dir:`ltr`,children:B.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":k.allSides,children:$.map(a=>{let[o,s]=al[a],c=3/t;return B.jsxs(`g`,{role:`button`,"aria-label":k.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[f(t,a).map((n,i)=>B.jsxs(V.Fragment,{children:[B.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:j(e[n]).background}),B.jsx(C,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),B.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),cl=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?k.problems.tooMany(k.colours[t],n,r):k.problems[e],ll=({stickers:e,cubeSize:n,onSolve:r})=>{let[i,o]=V.useState($[0]),[s,c]=V.useState(null),[l,u]=V.useState(null),[d,ee]=V.useState(!1),[m,te]=V.useState(!1),[h,g]=V.useState(!1),[_,v]=V.useState(!1),[y,b]=V.useState(!1),[x,S]=V.useState([]),[C,w]=V.useState(!1),[T,D]=V.useState(null),A=p(n),j=f(n,i),M=s??j.find(t=>!e[t])??null,ae=l?.spots??[],P=d?l:null,I=$.every(t=>ol(e,n,t)),L=$.indexOf(i),R=e=>{o(e),c(null),ee(!1),v(!1),b(!1),S([]),w(!1),D(null)},z=()=>{R($[0]),u(null),v(!0)},it=e=>{F(e.stickers),z(),S($.filter(t=>e.sides.includes(t))),w(!!e.isMoved)},st=()=>{z(),D({numbers:{}})},ct=t=>{let[r]=Object.keys(T.numbers);r?r===t?D({numbers:{}}):(F(oc(e,r,t,n)),D({numbers:{[t]:1,[r]:2},isDone:!0})):D({numbers:{[t]:1}})},H=T!==null&&!T.isDone,U=T?.numbers??{},lt=H?ct:R;return B.jsxs(B.Fragment,{children:[uo()&&B.jsxs(nt,{children:[B.jsx(N,{variant:`outlined`,startIcon:B.jsx(at,{}),onClick:()=>g(!0),children:k.camera.open}),B.jsx(cs,{isOpen:h,order:$,cubeSize:n,onSee:e=>{F(e),u(null)},onDone:()=>{g(!1);let e=ac(re().stickers[n],n);e?it(e):(z(),b(!0))},onClose:()=>g(!1)})]}),B.jsx(sl,{stickers:e,cubeSize:n,sides:_?Object.keys(U):[i],wrongSpots:ae,onSelect:lt}),B.jsxs(de,{"data-wrong":!!P,"aria-live":`polite`,children:[B.jsx(ne,{variant:`subtitle1`,component:`h2`,children:P?k.problems.title:T?k.swap.title:C?k.moved.title:x.length>0?k.turned.title:y?k.camera.doneTitle:_?k.compare.title:k.sideTitle(L+1,k.sides[i])}),B.jsx(le,{children:B.jsx(ce,{children:(()=>{if(P)return cl(P);if(T?.isDone)return k.swap.done;if(T)return Object.keys(U).length>0?k.swap.second:k.swap.first;if(C)return`${k.moved.text} ${k.compare.text}`;if(x.length>0){let e=A?k.holdColours:k.sides,t=x.map(t=>e[t]).join(k.comma);return`${k.turned[A?`normal`:`mini`](t)} ${k.compare.text}`}return y?`${k.compare.text} ${k.camera.done}`:_?k.compare.text:k.howToHold[A?`normal`:`mini`][i]})()})})]}),_?B.jsx(il,{stickers:e,cubeSize:n,numbers:U,hasSwapped:T?.isDone,onSelect:lt}):B.jsxs(B.Fragment,{children:[B.jsxs(ue,{children:[B.jsx(tn,{side:A?i:null,children:B.jsx(et,{stickers:e,cubeSize:n,side:i,spots:j,spot:M,wrongSpots:ae,onChoose:c})}),B.jsxs(N,{disabled:!ol(e,n,i),onClick:()=>{F(sn(e,i)),c(null),u(null)},children:[B.jsx(ot,{}),k.turnSide]})]}),B.jsx(rt,{getNumLeft:t=>E(n)-se(e,t),onPaint:e=>{M!==null&&(oe(M,e),c(null),u(null))}})]}),B.jsx(tt,{children:B.jsxs(a,{"data-spread":`true`,children:[B.jsx(N,{onClick:()=>{window.confirm(k.confirmClear)&&(ie(),u(null),R($[0]))},children:k.clear}),I&&!_&&B.jsx(N,{onClick:z,children:k.compare.button}),I&&_&&!A&&B.jsx(N,{onClick:H?z:st,children:H?k.swap.cancel:k.swap.button}),I?B.jsx(N,{variant:`contained`,disabled:m,onClick:async()=>{let i=t(e,n),a=i&&ac(e,n);if(a&&!t(a.stickers,n))it(a);else if(u(i),i)i.spots.length>0&&R(O(i.spots[0],n)),ee(!0);else{te(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),u({id:`failed`,spots:[]}),ee(!0)}te(!1)}},children:m?k.solving:k.solve}):B.jsx(N,{variant:ol(e,n,i)?`contained`:`outlined`,onClick:()=>{let t=[...$.slice(L+1),...$.slice(0,L)];R(t.find(t=>!ol(e,n,t))??t[0])},children:k.nextSide})]})})]})},ul=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=V.useSyncExternalStore(x,re);return V.useEffect(()=>{n===5?it():u()},[n]),B.jsxs(c,{children:[B.jsx(I,{title:ae.screens.own.title,onBack:e}),B.jsxs(z,{children:[B.jsx(R,{children:B.jsx(_,{sizes:S,value:n,onChange:T})}),B.jsx(ll,{stickers:r[n],cubeSize:n,onSolve:async()=>{b(await A(r[n],n)),t(n)}},n)]})]})};export{ul as default};