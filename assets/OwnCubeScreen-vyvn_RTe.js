import{An as e,Bn as t,Cn as n,Dn as r,En as i,F as a,Fn as o,Hn as s,I as c,In as l,Kr as u,Ln as d,Mn as f,Mr as p,Nn as m,Pi as h,Pn as g,Qi as _,Qr as v,Ri as y,Rn as b,Sn as ee,Tn as x,V as S,Zi as C,_n as w,as as te,bn as ne,cr as T,ft as E,gn as re,ht as D,jn as O,jr as k,k as A,kn as ie,ls as ae,mr as j,ri as M,ss as oe,ti as se,vn as ce,wn as N,yn as P}from"./index-B74B0k48.js";import{n as le,r as ue}from"./LessonText-C5AkP-u-.js";import{t as F}from"./TopBar-BrQni_yc.js";import{a as I,c as de,i as et,l as L,n as tt,o as nt,r as rt,s as R,t as it,u as at}from"./SideEditor-CbHBYSjg.js";var z=C(),ot=y([z.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),z.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),st=y(z.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ct=y(z.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),B=ae(oe(),1),lt=.76,V=100*lt,H=_.div`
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

  ${A} {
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
`,ut=_.div`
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

  ${A} {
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
`,dt=_.div`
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
    grid-template: ${12}% ${V}% ${12}% / ${12}% ${V}% ${12}%;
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
`,en=_.div`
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
`,tn=_.div`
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
`,nn=({side:e,children:t})=>{let{top:n,...r}=e?o(e):{};return z.jsxs(tn,{dir:`ltr`,children:[t,e&&z.jsx(`b`,{"data-at":`top`,dir:`auto`,style:D(n),children:j.onTop[n]}),Object.entries(r).map(([e,t])=>z.jsx(`i`,{"data-at":e,style:D(t)},e))]})},rn=[0,1,2,3],an=e=>{let t=e.length/r.length;return r.map((n,r)=>e.slice(r*t,(r+1)*t))},on=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return on(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},sn=e=>rn.map(t=>on(e,t)),cn=(e,t)=>an(e).flatMap((e,n)=>r[n]===t?on(e):e),ln=r.reduce(e=>e.flatMap(e=>rn.map(t=>[...e,t])),[[]]),un=e=>e.every(e=>e===0)?0:new Set(e).size,dn=e=>e>3?10:4,er=(e,t)=>{if(!r.every(n=>d(t,n).every(t=>e[t])))return null;let n=an(e).map(sn),i=e=>f(e.all,t)===null,a=ln.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:O(r,t),numHolds:un(e)}}),[o]=a;if(i(o))return null;let s=Math.min(...a.map(({numWrong:e})=>e));if(s>dn(t))return null;let c=a.filter(({numWrong:e})=>e===s).sort((e,t)=>e.numHolds-t.numHolds),l=c.find(i)??c[0],u=r.filter(n=>d(t,n).some(t=>l.all[t]!==e[t]));return u.length===0?null:{stickers:l.all,sides:u}},U={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tr={F:[108,196,32],B:[54,158,212]},W=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},nr=.04,rr=.004,G=e=>{let t=e.map(W),n=nr*Math.max(...t,rr),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},K=e=>Math.log(e.map(W).reduce((e,t)=>e+t,0)/3+nr),ir=e=>Object.fromEntries(i.map(t=>[t,G(e[t])])),q=ir(U),ar=[{...U,...tr},{...U,F:tr.F},{...U,B:tr.B}].map(ir),or=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},J=e=>e.reduce((e,t)=>e+t,0),Y=e=>J(e)/e.length,sr=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),cr=(e,t)=>e.map((e,n)=>e-t[n]),lr=(e,t)=>e.map((e,n)=>e+t[n]),X=(e,t)=>{let[n,r]=cr(e,t);return n*n+r*r},ur=(e,n)=>e.filter(e=>t(Number(e),n)),dr=.15,ei=(e,t,n)=>{if(!b(n))return()=>0;let r=g(t,n),i=m(n,r);if(!e[i])return()=>0;let a=K(e[t])-K(e[i]);return e=>{let t=K(U[e])-K(U[r]);return dr*(a-t)**2}},ti=(e,t,n=()=>0)=>{let r=r=>X(e,t[r])+n(r);return i.reduce((e,t)=>r(t)<r(e)?t:e)},ni=(e,t)=>e.length===i.length*l(t),ri=(e,t=q)=>Object.fromEntries(i.map(n=>[n,lr(t[n],e)])),ii=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ai=.6,oi=3,si=(e,t,n)=>{let r=Object.keys(e);if(ni(r,n))return ri(cr(sr(Object.values(e),Y),sr(Object.values(q),Y)));let a=ur(r,n),o=o=>J(r.map(r=>{let s=n=>X(e[r],o[n])+t[r](n);return a.includes(r)?oi*s(g(r,n)):Math.min(...i.map(s))})),s=(e,t)=>ii.map(t=>ri(t,e)).map(e=>({known:e,cost:o(e)+t}));return s(q,0).concat(ar.flatMap(e=>s(e,ai))).reduce((e,t)=>t.cost<e.cost?t:e).known},ci=(e,t,n)=>{let r=Object.keys(e),a=ur(r,n),o=(r,i)=>a.includes(r)&&g(r,n)!==i?1/0:X(e[r],t[i]),s=Object.fromEntries(i.map(e=>[e,l(n)])),c={};for(let e of a)c[e]=g(e,n),s[c[e]]--;r.flatMap(e=>i.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:o(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{c[e]||s[t]===0||(c[e]=t,s[t]--)});let u=(e,t)=>{let n={gain:-1/0};for(let i of r){if(c[i]!==e)continue;let r=o(i,e)-o(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},d=()=>{for(let e of i)for(let t of i){if(e===t)continue;let n=[u(e,t),u(t,e)],r=i.filter(n=>![e,t].includes(n)).map(r=>[n[0],u(t,r),u(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=d();e;e=d())e.forEach(({spot:e,to:t})=>c[e]=t);return c},li=4,ui=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,G(t)])),r=Object.keys(n),a=Object.fromEntries(r.map(n=>[n,ei(e,n,t)])),o=si(n,a,t),s=ni(r,t),c={};for(let e=0;e<(s?li:1);e++)c=s?ci(n,o,t):Object.fromEntries(r.map(e=>[e,ti(n[e],o,a[e])])),o=Object.fromEntries(i.map(e=>{let t=r.filter(t=>c[t]===e);return t.length>0?[e,sr(t.map(e=>n[e]),or)]:[e,o[e]]}));for(let e of ur(r,t))c[e]=g(e,t);return c},di=`URL`,ea=(e,t)=>{let n=G(e),[r]=ar;if(ti(n,r)===t)return!1;let i=ti(n,q);return i===t||di.includes(i)&&di.includes(t)?!1:![i,t].includes(`D`)},ta=20,na=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Y(n.map((e,t)=>Math.abs(e-r[t])))<ta},ra=.15,ia=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(G));return r.some(e=>sn(e).some(e=>Y(e.map((e,t)=>X(e,n[t])))<ra))},aa=.4,oa=.25,sa=.5,ca=.6,la=[.05,.2],ua=[.85,1],da=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>J(e)-J(t))},Z=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Y(r.map(t=>t[e])))},eo=200,to=245,no=e=>{let t=Z(e,la),n=Z(e,ua),r=n.map((e,n)=>e>to?1:W(e)-W(t[n]));return Math.max(...n)>eo&&X(G(t),G(n))>.09&&Math.min(...r)>.1*Math.max(...r)},ro=(e,t,n,r)=>{let i=i=>da(e,t,n,r,i);return no(i(sa))?Z(i(ca),la):Z(i(aa),[oa,.75])},io=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(d(t,n).map((n,i)=>[n,ro(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ao,save:oo,subscribe:so}=te(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),co=()=>ao().hand,lo=()=>oo({hand:co()===`left`?`right`:`left`}),uo=so,es=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,ts=[`NotAllowedError`,`SecurityError`],ns=e=>{let[t,n]=B.useState(`waiting`),[r,i]=B.useState(!1);return B.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(ts.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},rs=e=>32*Math.max(3,e),is=250,as=[1,2],os=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=lt*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ss=(e,t,n,r)=>{if(t.length>0&&na(e,t.at(-1)))return`sameSide`;let i=m(n,r);return i===null?ia(e,t)?`shownSide`:null:ea(e[i],r)?`otherSide`:null},cs=({order:e,cubeSize:t,onSee:n,onDone:r,onClose:i})=>{let a=B.useRef(null),o=B.useRef(null),{state:s,isBack:c}=ns(a),l=B.useSyncExternalStore(uo,co),[u,f]=B.useState(null),m=u??(c?2:1),[g,_]=B.useState([]),[y,ee]=B.useState({}),[x,S]=B.useState(null),C=e[g.length],w=C?d(t,C):[];B.useEffect(()=>{if(s!==`on`||!C)return;let e=setInterval(()=>{let e=os(a.current,o.current,m);if(!e)return;let n=io(e,t,C);ee(ui(Object.assign({},...g,n),t)),ss(n,g,t,C)||S(null)},is);return()=>clearInterval(e)},[s,t,C,g,m]);let te=()=>{let i=os(a.current,o.current,m);if(!i)return;let s=io(i,t,C),c=ss(s,g,t,C);if(!x&&c){S(c);return}S(null);let l=[...g,s];n(ui(Object.assign({},...l),t)),l.length===e.length?r():_(l)},ne=()=>{S(null),_(g.slice(0,-1))},T=s===`on`,E=j.howToHold[b(t)?`normal`:`mini`][C];return z.jsxs(H,{children:[z.jsxs(`header`,{children:[z.jsx(se,{variant:`h6`,component:`h2`,children:j.sideTitle(g.length+1,j.sides[C])}),z.jsxs(`div`,{children:[T&&z.jsx(k,{exclusive:!0,size:`small`,color:`primary`,value:m,"aria-label":j.camera.zoom,onChange:(e,t)=>t&&f(t),children:as.map(e=>z.jsx(p,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),z.jsx(M,{"aria-label":j.camera.close,onClick:i,children:z.jsx(h,{})})]})]}),z.jsx(ue,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:z.jsx(le,{children:T?x===`sameSide`?`${j.camera.sameSide} ${E}`:x===`shownSide`?j.camera.shownSide:x?j.camera.otherSide(j.holdColours[C]):E:j.camera[s]})}),z.jsxs(dt,{children:[z.jsx(`video`,{ref:a,muted:!0,playsInline:!0,hidden:!T,style:{transform:`scale(${m})`}}),z.jsx(`canvas`,{ref:o,width:rs(t),height:rs(t),hidden:!0}),T&&z.jsx(nn,{side:b(t)?C:null,children:z.jsx(en,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:w.map(e=>z.jsx(`span`,{children:y[e]&&z.jsx(`i`,{style:D(y[e])})},e))})})]}),z.jsxs(ut,{"data-hand":l,dir:`ltr`,children:[z.jsx(v,{variant:`contained`,size:`large`,startIcon:z.jsx(ot,{}),disabled:!T,onClick:te,children:x?j.camera.takeAnyway:j.camera.take}),z.jsx(M,{"aria-label":j.camera.otherHand,title:j.camera.otherHand,onClick:lo,children:z.jsx(ct,{})}),z.jsx(v,{disabled:g.length===0,onClick:ne,children:j.camera.previous})]}),z.jsxs(se,{variant:`body2`,color:`text.secondary`,children:[b(t)&&j.camera.edges,!b(t)&&g.length>0&&j.camera.anyOrder,` `,g.length===0&&`${j.camera.fit} ${j.camera.private}`,z.jsx(`span`,{children:j.camera.shiny})]})]})},ls=({isOpen:e,...t})=>z.jsx(u,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:z.jsx(cs,{...t})}),us=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ds=(e,t,n)=>n===0?e:ds(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ec=e=>us.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ds(d(e,t),e,r)}))),tc=r.indexOf(`F`),nc=[...`RUDLB`].map(e=>r.indexOf(e)),rc=3,ic=(t,n,i)=>{let a=[],o=t[tc][0].map(()=>null),s=r.map(()=>o);s[tc]=t[tc][0];let c=(r,l,u,d)=>{if(r===nc.length){let e=s.flat();a.push({stickers:e,numWrong:O(e,n),numMoved:d,numHolds:un(u)});return}let f=nc[r];for(let a of l)t[a].forEach((t,o)=>{s[f]=t,e(s.flat(),n)>i||c(r+1,l.filter(e=>e!==a),[...u,o],d+(a===f?0:1))});s[f]=o};return c(0,nc,[0],0),a},ac=(e,t)=>{let n=an(e).map(sn),r=t>2?rc:0;for(let e=0;e<=r;e++){let[r]=ic(n,t,e).filter(({numWrong:e})=>e<=dn(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},oc=(e,t)=>{let n=er(e,t),i=r.every(n=>d(t,n).every(t=>e[t]));if(b(t)||!i)return n;let a=n?.stickers??e;if(!f(a,t))return n;let o=ac(e,t);return o&&(o.numWrong<O(a,t)||!f(o.stickers,t))?{stickers:o.stickers,sides:[],isMoved:!0}:n},sc=(e,t,n,r)=>{let i=ec(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=er(s,r);return c&&!f(c.stickers,r)?c.stickers:s},cc=_.div`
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

  ${A} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,lc=.87,Q=.42,uc=[0,1],dc={top:{start:[0,-2*Q],row:[lc,Q],column:[-.87,Q]},before:{start:[-.87,-.42],row:[lc,Q],column:uc},next:{start:[0,0],row:[lc,-.42],column:uc}},el=`#16181c`,tl=.09,nl=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),rl=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=nl(dc[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return z.jsxs(z.Fragment,{children:[z.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:el,stroke:el}),e.map((e,t)=>{let[i,o]=[tl,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=D(n[e]);return z.jsxs(`g`,{children:[z.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),z.jsx(E,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&z.jsxs(`g`,{"data-number":!0,children:[z.jsx(`circle`,{cx:o,cy:s,r:.17}),z.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},il=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>z.jsx(cc,{dir:`ltr`,children:ec(t).map(a=>{let[{face:o}]=a;return z.jsxs(`figure`,{children:[z.jsx(`figcaption`,{dir:`auto`,style:b(t)?D(o):null,children:b(t)?j.onTop[o]:j.sides[o]}),z.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>z.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":j.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:z.jsx(rl,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],al={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},ol=(e,t,n)=>d(t,n).every(t=>e[t]),sl=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>z.jsx(I,{dir:`ltr`,children:z.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":j.allSides,children:$.map(a=>{let[o,s]=al[a],c=3/t;return z.jsxs(`g`,{role:`button`,"aria-label":j.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[d(t,a).map((n,i)=>z.jsxs(B.Fragment,{children:[z.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:D(e[n]).background}),z.jsx(E,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),z.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),cl=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?j.problems.tooMany(j.colours[t],n,r):j.problems[e],ll=({stickers:e,cubeSize:t,onSolve:r})=>{let[i,o]=B.useState($[0]),[s,c]=B.useState(null),[u,p]=B.useState(null),[m,h]=B.useState(!1),[_,y]=B.useState(!1),[ee,x]=B.useState(!1),[S,C]=B.useState(!1),[w,te]=B.useState(!1),[T,E]=B.useState([]),[re,D]=B.useState(!1),[O,k]=B.useState(null),A=b(t),ae=d(t,i),M=s??ae.find(t=>!e[t])??null,oe=u?.spots??[],P=m?u:null,F=$.every(n=>ol(e,t,n)),I=$.indexOf(i),L=e=>{o(e),c(null),h(!1),C(!1),te(!1),E([]),D(!1),k(null)},R=()=>{L($[0]),p(null),C(!0)},at=e=>{N(e.stickers),R(),E($.filter(t=>e.sides.includes(t))),D(!!e.isMoved)},ct=()=>{R(),k({numbers:{}})},lt=n=>{let[r]=Object.keys(O.numbers);r?r===n?k({numbers:{}}):(N(sc(e,r,n,t)),k({numbers:{[n]:1,[r]:2},isDone:!0})):k({numbers:{[n]:1}})},V=O!==null&&!O.isDone,H=O?.numbers??{},ut=V?lt:L;return z.jsxs(z.Fragment,{children:[es()&&z.jsxs(rt,{children:[z.jsx(v,{variant:`outlined`,startIcon:z.jsx(ot,{}),onClick:()=>x(!0),children:j.camera.open}),z.jsx(ls,{isOpen:ee,order:$,cubeSize:t,onSee:e=>{N(e),p(null)},onDone:()=>{x(!1);let e=oc(ne().stickers[t],t);e?at(e):(R(),te(!0))},onClose:()=>x(!1)})]}),z.jsx(sl,{stickers:e,cubeSize:t,sides:S?Object.keys(H):[i],wrongSpots:oe,onSelect:ut}),z.jsxs(et,{"data-wrong":!!P,"aria-live":`polite`,children:[z.jsx(se,{variant:`subtitle1`,component:`h2`,children:P?j.problems.title:O?j.swap.title:re?j.moved.title:T.length>0?j.turned.title:w?j.camera.doneTitle:S?j.compare.title:j.sideTitle(I+1,j.sides[i])}),z.jsx(ue,{children:z.jsx(le,{children:(()=>{if(P)return cl(P);if(O?.isDone)return j.swap.done;if(O)return Object.keys(H).length>0?j.swap.second:j.swap.first;if(re)return`${j.moved.text} ${j.compare.text}`;if(T.length>0){let e=A?j.holdColours:j.sides,t=T.map(t=>e[t]).join(j.comma);return`${j.turned[A?`normal`:`mini`](t)} ${j.compare.text}`}return w?`${j.compare.text} ${j.camera.done}`:S?j.compare.text:j.howToHold[A?`normal`:`mini`][i]})()})})]}),S?z.jsx(il,{stickers:e,cubeSize:t,numbers:H,hasSwapped:O?.isDone,onSelect:ut}):z.jsxs(z.Fragment,{children:[z.jsxs(de,{children:[z.jsx(nn,{side:A?i:null,children:z.jsx(tt,{stickers:e,cubeSize:t,side:i,spots:ae,spot:M,wrongSpots:oe,onChoose:c})}),z.jsxs(v,{disabled:!ol(e,t,i),onClick:()=>{N(cn(e,i)),c(null),p(null)},children:[z.jsx(st,{}),j.turnSide]})]}),z.jsx(it,{getNumLeft:n=>l(t)-ie(e,n),onPaint:e=>{M!==null&&(n(M,e),c(null),p(null))}})]}),z.jsx(nt,{children:z.jsxs(a,{"data-spread":`true`,children:[z.jsx(v,{onClick:()=>{window.confirm(j.confirmClear)&&(ce(),p(null),L($[0]))},children:j.clear}),F&&!S&&z.jsx(v,{onClick:R,children:j.compare.button}),F&&S&&!A&&z.jsx(v,{onClick:V?R:ct,children:V?j.swap.cancel:j.swap.button}),F?z.jsx(v,{variant:`contained`,disabled:_,onClick:async()=>{let n=f(e,t),i=n&&oc(e,t);if(i&&!f(i.stickers,t))at(i);else if(p(n),n)n.spots.length>0&&L(g(n.spots[0],t)),h(!0);else{y(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),p({id:`failed`,spots:[]}),h(!0)}y(!1)}},children:_?j.solving:j.solve}):z.jsx(v,{variant:ol(e,t,i)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(I+1),...$.slice(0,I)];L(n.find(n=>!ol(e,t,n))??n[0])},children:j.nextSide})]})})]})},ul=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=B.useSyncExternalStore(x,ne);return B.useEffect(()=>{n===5?at():s()},[n]),z.jsxs(c,{children:[z.jsx(F,{title:T.screens.own.title,onBack:e}),z.jsxs(R,{children:[z.jsx(L,{children:z.jsx(S,{sizes:re,value:n,onChange:w})}),z.jsx(ll,{stickers:r[n],cubeSize:n,onSolve:async()=>{ee(await P(r[n],n)),t(n)}},n)]})]})};export{ul as default};