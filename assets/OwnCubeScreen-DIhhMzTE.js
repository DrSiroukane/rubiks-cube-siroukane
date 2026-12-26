import{$t as e,Ar as t,D as n,E as r,Fo as i,Lo as a,M as o,Nr as s,Oi as c,Pr as l,Qt as u,Sn as d,Tr as ee,Wn as f,Xn as p,_n as m,an as h,at as g,b as _,bn as v,cn as y,di as b,dn as te,en as ne,fn as x,gn as S,hi as C,hn as w,in as T,ki as E,ln as D,mn as O,mr as re,nn as ie,nt as k,on as ae,pn as A,pr as j,sn as oe,tn as M,vn as se,wn as ce,yn as N,zo as P}from"./index-S35S_k1h.js";import{n as le,r as ue}from"./LessonText-CQArhk2W.js";import{t as F}from"./TopBar-DgN0T4aX.js";import{a as I,c as de,i as et,l as L,n as tt,o as nt,r as rt,s as R,t as it,u as at}from"./SideEditor-Cbh5uMKx.js";var z=c(),ot=C([z.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),z.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),st=C(z.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ct=C(z.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),B=P(a(),1),lt=.76,V=100*lt,H=E.div`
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

  ${_} {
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
`,ut=E.div`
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

  ${_} {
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
`,dt=E.div`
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
`,en=E.div`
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
`,tn=E.div`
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
`,nn=({side:e,children:t})=>{let{top:n,...r}=e?m(e):{};return z.jsxs(tn,{dir:`ltr`,children:[t,e&&z.jsx(`b`,{"data-at":`top`,dir:`auto`,style:g(n),children:p.onTop[n]}),Object.entries(r).map(([e,t])=>z.jsx(`i`,{"data-at":e,style:g(t)},e))]})},rn=[0,1,2,3],an=e=>{let t=e.length/D.length;return D.map((n,r)=>e.slice(r*t,(r+1)*t))},on=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return on(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},sn=e=>rn.map(t=>on(e,t)),cn=(e,t)=>an(e).flatMap((e,n)=>D[n]===t?on(e):e),ln=D.reduce(e=>e.flatMap(e=>rn.map(t=>[...e,t])),[[]]),un=e=>e.every(e=>e===0)?0:new Set(e).size,dn=e=>e>3?10:4,er=(e,t)=>{if(!D.every(n=>N(t,n).every(t=>e[t])))return null;let n=an(e).map(sn),r=e=>O(e.all,t)===null,i=ln.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:A(r,t),numHolds:un(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>dn(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=D.filter(n=>N(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},U={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tr={F:[108,196,32],B:[54,158,212]},W=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},nr=.04,rr=.004,G=e=>{let t=e.map(W),n=nr*Math.max(...t,rr),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},K=e=>Math.log(e.map(W).reduce((e,t)=>e+t,0)/3+nr),ir=e=>Object.fromEntries(y.map(t=>[t,G(e[t])])),q=ir(U),ar=[{...U,...tr},{...U,F:tr.F},{...U,B:tr.B}].map(ir),or=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},J=e=>e.reduce((e,t)=>e+t,0),Y=e=>J(e)/e.length,sr=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),cr=(e,t)=>e.map((e,n)=>e-t[n]),lr=(e,t)=>e.map((e,n)=>e+t[n]),X=(e,t)=>{let[n,r]=cr(e,t);return n*n+r*r},ur=(e,t)=>e.filter(e=>d(Number(e),t)),dr=.15,ei=(e,t,n)=>{if(!v(n))return()=>0;let r=S(t,n),i=w(n,r);if(!e[i])return()=>0;let a=K(e[t])-K(e[i]);return e=>{let t=K(U[e])-K(U[r]);return dr*(a-t)**2}},ti=(e,t,n=()=>0)=>{let r=r=>X(e,t[r])+n(r);return y.reduce((e,t)=>r(t)<r(e)?t:e)},ni=(e,t)=>e.length===y.length*se(t),ri=(e,t=q)=>Object.fromEntries(y.map(n=>[n,lr(t[n],e)])),ii=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ai=.6,oi=3,si=(e,t,n)=>{let r=Object.keys(e);if(ni(r,n))return ri(cr(sr(Object.values(e),Y),sr(Object.values(q),Y)));let i=ur(r,n),a=a=>J(r.map(r=>{let o=n=>X(e[r],a[n])+t[r](n);return i.includes(r)?oi*o(S(r,n)):Math.min(...y.map(o))})),o=(e,t)=>ii.map(t=>ri(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(q,0).concat(ar.flatMap(e=>o(e,ai))).reduce((e,t)=>t.cost<e.cost?t:e).known},ci=(e,t,n)=>{let r=Object.keys(e),i=ur(r,n),a=(r,a)=>i.includes(r)&&S(r,n)!==a?1/0:X(e[r],t[a]),o=Object.fromEntries(y.map(e=>[e,se(n)])),s={};for(let e of i)s[e]=S(e,n),o[s[e]]--;r.flatMap(e=>y.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of y)for(let t of y){if(e===t)continue;let n=[c(e,t),c(t,e)],r=y.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},li=4,ui=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,G(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,ei(e,n,t)])),a=si(n,i,t),o=ni(r,t),s={};for(let e=0;e<(o?li:1);e++)s=o?ci(n,a,t):Object.fromEntries(r.map(e=>[e,ti(n[e],a,i[e])])),a=Object.fromEntries(y.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,sr(t.map(e=>n[e]),or)]:[e,a[e]]}));for(let e of ur(r,t))s[e]=S(e,t);return s},di=`URL`,ea=(e,t)=>{let n=G(e),[r]=ar;if(ti(n,r)===t)return!1;let i=ti(n,q);return i===t||di.includes(i)&&di.includes(t)?!1:![i,t].includes(`D`)},ta=20,na=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Y(n.map((e,t)=>Math.abs(e-r[t])))<ta},ra=.15,ia=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(G));return r.some(e=>sn(e).some(e=>Y(e.map((e,t)=>X(e,n[t])))<ra))},aa=.4,oa=.25,sa=.5,ca=.6,la=[.05,.2],ua=[.85,1],da=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>J(e)-J(t))},Z=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Y(r.map(t=>t[e])))},eo=200,to=245,no=e=>{let t=Z(e,la),n=Z(e,ua),r=n.map((e,n)=>e>to?1:W(e)-W(t[n]));return Math.max(...n)>eo&&X(G(t),G(n))>.09&&Math.min(...r)>.1*Math.max(...r)},ro=(e,t,n,r)=>{let i=i=>da(e,t,n,r,i);return no(i(sa))?Z(i(ca),la):Z(i(aa),[oa,.75])},io=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(N(t,n).map((n,i)=>[n,ro(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ao,save:oo,subscribe:so}=i(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),co=()=>ao().hand,lo=()=>oo({hand:co()===`left`?`right`:`left`}),uo=so,es=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,ts=[`NotAllowedError`,`SecurityError`],ns=e=>{let[t,n]=B.useState(`waiting`),[r,i]=B.useState(!1);return B.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(ts.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},rs=e=>32*Math.max(3,e),is=250,as=[1,2],os=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=lt*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ss=(e,t,n,r)=>{if(t.length>0&&na(e,t.at(-1)))return`sameSide`;let i=w(n,r);return i===null?ia(e,t)?`shownSide`:null:ea(e[i],r)?`otherSide`:null},cs=({order:e,cubeSize:n,onSee:r,onDone:i,onClose:a})=>{let o=B.useRef(null),c=B.useRef(null),{state:u,isBack:d}=ns(o),ee=B.useSyncExternalStore(uo,co),[f,m]=B.useState(null),h=f??(d?2:1),[_,y]=B.useState([]),[te,ne]=B.useState({}),[x,S]=B.useState(null),C=e[_.length],w=C?N(n,C):[];B.useEffect(()=>{if(u!==`on`||!C)return;let e=setInterval(()=>{let e=os(o.current,c.current,h);if(!e)return;let t=io(e,n,C);ne(ui(Object.assign({},..._,t),n)),ss(t,_,n,C)||S(null)},is);return()=>clearInterval(e)},[u,n,C,_,h]);let T=()=>{let t=os(o.current,c.current,h);if(!t)return;let a=io(t,n,C),s=ss(a,_,n,C);if(!x&&s){S(s);return}S(null);let l=[..._,a];r(ui(Object.assign({},...l),n)),l.length===e.length?i():y(l)},E=()=>{S(null),y(_.slice(0,-1))},D=u===`on`,O=p.howToHold[v(n)?`normal`:`mini`][C];return z.jsxs(H,{children:[z.jsxs(`header`,{children:[z.jsx(s,{variant:`h6`,component:`h2`,children:p.sideTitle(_.length+1,p.sides[C])}),z.jsxs(`div`,{children:[D&&z.jsx(j,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":p.camera.zoom,onChange:(e,t)=>t&&m(t),children:as.map(e=>z.jsx(re,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),z.jsx(l,{"aria-label":p.camera.close,onClick:a,children:z.jsx(b,{})})]})]}),z.jsx(ue,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:z.jsx(le,{children:D?x===`sameSide`?`${p.camera.sameSide} ${O}`:x===`shownSide`?p.camera.shownSide:x?p.camera.otherSide(p.holdColours[C]):O:p.camera[u]})}),z.jsxs(dt,{children:[z.jsx(`video`,{ref:o,muted:!0,playsInline:!0,hidden:!D,style:{transform:`scale(${h})`}}),z.jsx(`canvas`,{ref:c,width:rs(n),height:rs(n),hidden:!0}),D&&z.jsx(nn,{side:v(n)?C:null,children:z.jsx(en,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${n}, 1fr)`},children:w.map(e=>z.jsx(`span`,{children:te[e]&&z.jsx(`i`,{style:g(te[e])})},e))})})]}),z.jsxs(ut,{"data-hand":ee,dir:`ltr`,children:[z.jsx(t,{variant:`contained`,size:`large`,startIcon:z.jsx(ot,{}),disabled:!D,onClick:T,children:x?p.camera.takeAnyway:p.camera.take}),z.jsx(l,{"aria-label":p.camera.otherHand,title:p.camera.otherHand,onClick:lo,children:z.jsx(ct,{})}),z.jsx(t,{disabled:_.length===0,onClick:E,children:p.camera.previous})]}),z.jsxs(s,{variant:`body2`,color:`text.secondary`,children:[v(n)&&p.camera.edges,!v(n)&&_.length>0&&p.camera.anyOrder,` `,_.length===0&&`${p.camera.fit} ${p.camera.private}`,z.jsx(`span`,{children:p.camera.shiny})]})]})},ls=({isOpen:e,...t})=>z.jsx(ee,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:z.jsx(cs,{...t})}),us=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ds=(e,t,n)=>n===0?e:ds(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ec=e=>us.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ds(N(e,t),e,r)}))),tc=D.indexOf(`F`),nc=[...`RUDLB`].map(e=>D.indexOf(e)),rc=3,ic=(e,t,n)=>{let r=[],i=e[tc][0].map(()=>null),a=D.map(()=>i);a[tc]=e[tc][0];let o=(s,c,l,u)=>{if(s===nc.length){let e=a.flat();r.push({stickers:e,numWrong:A(e,t),numMoved:u,numHolds:un(l)});return}let d=nc[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,x(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,nc,[0],0),r},ac=(e,t)=>{let n=an(e).map(sn),r=t>2?rc:0;for(let e=0;e<=r;e++){let[r]=ic(n,t,e).filter(({numWrong:e})=>e<=dn(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},oc=(e,t)=>{let n=er(e,t),r=D.every(n=>N(t,n).every(t=>e[t]));if(v(t)||!r)return n;let i=n?.stickers??e;if(!O(i,t))return n;let a=ac(e,t);return a&&(a.numWrong<A(i,t)||!O(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},sc=(e,t,n,r)=>{let i=ec(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=er(s,r);return c&&!O(c.stickers,r)?c.stickers:s},cc=E.div`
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

  ${_} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,lc=.87,Q=.42,uc=[0,1],dc={top:{start:[0,-2*Q],row:[lc,Q],column:[-.87,Q]},before:{start:[-.87,-.42],row:[lc,Q],column:uc},next:{start:[0,0],row:[lc,-.42],column:uc}},el=`#16181c`,tl=.09,nl=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),rl=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=nl(dc[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return z.jsxs(z.Fragment,{children:[z.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:el,stroke:el}),e.map((e,t)=>{let[i,o]=[tl,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=g(n[e]);return z.jsxs(`g`,{children:[z.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),z.jsx(k,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&z.jsxs(`g`,{"data-number":!0,children:[z.jsx(`circle`,{cx:o,cy:s,r:.17}),z.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},il=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>z.jsx(cc,{dir:`ltr`,children:ec(t).map(a=>{let[{face:o}]=a;return z.jsxs(`figure`,{children:[z.jsx(`figcaption`,{dir:`auto`,style:v(t)?g(o):null,children:v(t)?p.onTop[o]:p.sides[o]}),z.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>z.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":p.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:z.jsx(rl,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],al={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},ol=(e,t,n)=>N(t,n).every(t=>e[t]),sl=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>z.jsx(I,{dir:`ltr`,children:z.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":p.allSides,children:$.map(a=>{let[o,s]=al[a],c=3/t;return z.jsxs(`g`,{role:`button`,"aria-label":p.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[N(t,a).map((n,i)=>z.jsxs(B.Fragment,{children:[z.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:g(e[n]).background}),z.jsx(k,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),z.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),cl=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?p.problems.tooMany(p.colours[t],n,r):p.problems[e],ll=({stickers:e,cubeSize:n,onSolve:i})=>{let[a,o]=B.useState($[0]),[c,l]=B.useState(null),[u,d]=B.useState(null),[ee,f]=B.useState(!1),[m,g]=B.useState(!1),[_,y]=B.useState(!1),[b,x]=B.useState(!1),[C,w]=B.useState(!1),[T,E]=B.useState([]),[D,re]=B.useState(!1),[k,A]=B.useState(null),j=v(n),oe=N(n,a),M=c??oe.find(t=>!e[t])??null,ce=u?.spots??[],P=ee?u:null,F=$.every(t=>ol(e,n,t)),I=$.indexOf(a),L=e=>{o(e),l(null),f(!1),x(!1),w(!1),E([]),re(!1),A(null)},R=()=>{L($[0]),d(null),x(!0)},at=e=>{ae(e.stickers),R(),E($.filter(t=>e.sides.includes(t))),re(!!e.isMoved)},ct=()=>{R(),A({numbers:{}})},lt=t=>{let[r]=Object.keys(k.numbers);r?r===t?A({numbers:{}}):(ae(sc(e,r,t,n)),A({numbers:{[t]:1,[r]:2},isDone:!0})):A({numbers:{[t]:1}})},V=k!==null&&!k.isDone,H=k?.numbers??{},ut=V?lt:L;return z.jsxs(z.Fragment,{children:[es()&&z.jsxs(rt,{children:[z.jsx(t,{variant:`outlined`,startIcon:z.jsx(ot,{}),onClick:()=>y(!0),children:p.camera.open}),z.jsx(ls,{isOpen:_,order:$,cubeSize:n,onSee:e=>{ae(e),d(null)},onDone:()=>{y(!1);let e=oc(ie().stickers[n],n);e?at(e):(R(),w(!0))},onClose:()=>y(!1)})]}),z.jsx(sl,{stickers:e,cubeSize:n,sides:b?Object.keys(H):[a],wrongSpots:ce,onSelect:ut}),z.jsxs(et,{"data-wrong":!!P,"aria-live":`polite`,children:[z.jsx(s,{variant:`subtitle1`,component:`h2`,children:P?p.problems.title:k?p.swap.title:D?p.moved.title:T.length>0?p.turned.title:C?p.camera.doneTitle:b?p.compare.title:p.sideTitle(I+1,p.sides[a])}),z.jsx(ue,{children:z.jsx(le,{children:(()=>{if(P)return cl(P);if(k?.isDone)return p.swap.done;if(k)return Object.keys(H).length>0?p.swap.second:p.swap.first;if(D)return`${p.moved.text} ${p.compare.text}`;if(T.length>0){let e=j?p.holdColours:p.sides,t=T.map(t=>e[t]).join(p.comma);return`${p.turned[j?`normal`:`mini`](t)} ${p.compare.text}`}return C?`${p.compare.text} ${p.camera.done}`:b?p.compare.text:p.howToHold[j?`normal`:`mini`][a]})()})})]}),b?z.jsx(il,{stickers:e,cubeSize:n,numbers:H,hasSwapped:k?.isDone,onSelect:ut}):z.jsxs(z.Fragment,{children:[z.jsxs(de,{children:[z.jsx(nn,{side:j?a:null,children:z.jsx(tt,{stickers:e,cubeSize:n,side:a,spots:oe,spot:M,wrongSpots:ce,onChoose:l})}),z.jsxs(t,{disabled:!ol(e,n,a),onClick:()=>{ae(cn(e,a)),l(null),d(null)},children:[z.jsx(st,{}),p.turnSide]})]}),z.jsx(it,{getNumLeft:t=>se(n)-te(e,t),onPaint:e=>{M!==null&&(h(M,e),l(null),d(null))}})]}),z.jsx(nt,{children:z.jsxs(r,{"data-spread":`true`,children:[z.jsx(t,{onClick:()=>{window.confirm(p.confirmClear)&&(ne(),d(null),L($[0]))},children:p.clear}),F&&!b&&z.jsx(t,{onClick:R,children:p.compare.button}),F&&b&&!j&&z.jsx(t,{onClick:V?R:ct,children:V?p.swap.cancel:p.swap.button}),F?z.jsx(t,{variant:`contained`,disabled:m,onClick:async()=>{let t=O(e,n),r=t&&oc(e,n);if(r&&!O(r.stickers,n))at(r);else if(d(t),t)t.spots.length>0&&L(S(t.spots[0],n)),f(!0);else{g(!0);try{await i()}catch(e){console.error(`Failed to solve this cube:`,e),d({id:`failed`,spots:[]}),f(!0)}g(!1)}},children:m?p.solving:p.solve}):z.jsx(t,{variant:ol(e,n,a)?`contained`:`outlined`,onClick:()=>{let t=[...$.slice(I+1),...$.slice(0,I)];L(t.find(t=>!ol(e,n,t))??t[0])},children:p.nextSide})]})})]})},ul=({onBack:t,onOpenSolution:r})=>{let{cubeSize:i,stickers:a}=B.useSyncExternalStore(oe,ie);return B.useEffect(()=>{i===5?at():ce()},[i]),z.jsxs(n,{children:[z.jsx(F,{title:f.screens.own.title,onBack:t}),z.jsxs(R,{children:[z.jsx(L,{children:z.jsx(o,{sizes:u,value:i,onChange:e})}),z.jsx(ll,{stickers:a[i],cubeSize:i,onSolve:async()=>{T(await M(a[i],i)),r(i)}},i)]})]})};export{ul as default};