import{An as e,Cn as t,Dn as n,Dr as r,En as i,F as a,Hr as o,I as s,In as c,Jr as l,Ki as u,Mn as d,Ni as f,Nn as p,On as m,Or as ee,Pn as h,Qr as g,Rn as _,Sn as v,Tn as te,V as y,Zr as ne,bn as b,dt as x,es as S,fn as C,gn as re,hn as w,ir as T,is as E,jn as D,k as O,ki as ie,kn as k,mn as ae,mt as A,ns as j,pn as oe,qi as M,ur as N,vn as se,xn as P,yn as ce}from"./index-Bbo7S46m.js";import{n as le,r as ue}from"./LessonText-Bjnl1Omh.js";import{t as F}from"./TopBar-CLaj0KDu.js";import{a as I,c as de,i as et,l as L,n as tt,o as nt,r as rt,s as R,t as it,u as at}from"./SideEditor-BvdZj7eY.js";var z=u(),ot=f([z.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),z.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),st=f(z.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ct=f(z.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),B=E(j(),1),lt=.76,V=100*lt,H=M.div`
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

  ${O} {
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
`,ut=M.div`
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

  ${O} {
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
`,dt=M.div`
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
`,en=M.div`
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
`,tn=M.div`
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
`,nn=({side:e,children:t})=>{let{top:n,...r}=e?D(e):{};return z.jsxs(tn,{dir:`ltr`,children:[t,e&&z.jsx(`b`,{"data-at":`top`,dir:`auto`,style:A(n),children:N.onTop[n]}),Object.entries(r).map(([e,t])=>z.jsx(`i`,{"data-at":e,style:A(t)},e))]})},rn=[0,1,2,3],an=e=>{let n=e.length/t.length;return t.map((t,r)=>e.slice(r*n,(r+1)*n))},on=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return on(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},sn=e=>rn.map(t=>on(e,t)),cn=(e,n)=>an(e).flatMap((e,r)=>t[r]===n?on(e):e),ln=t.reduce(e=>e.flatMap(e=>rn.map(t=>[...e,t])),[[]]),un=e=>e.every(e=>e===0)?0:new Set(e).size,dn=e=>e>3?10:4,er=(e,r)=>{if(!t.every(t=>p(r,t).every(t=>e[t])))return null;let i=an(e).map(sn),a=e=>m(e.all,r)===null,o=ln.map(e=>{let t=e.flatMap((e,t)=>i[t][e]);return{all:t,numWrong:n(t,r),numHolds:un(e)}}),[s]=o;if(a(s))return null;let c=Math.min(...o.map(({numWrong:e})=>e));if(c>dn(r))return null;let l=o.filter(({numWrong:e})=>e===c).sort((e,t)=>e.numHolds-t.numHolds),u=l.find(a)??l[0],d=t.filter(t=>p(r,t).some(t=>u.all[t]!==e[t]));return d.length===0?null:{stickers:u.all,sides:d}},U={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},tr={F:[108,196,32],B:[54,158,212]},W=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},nr=.04,rr=.004,G=e=>{let t=e.map(W),n=nr*Math.max(...t,rr),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},K=e=>Math.log(e.map(W).reduce((e,t)=>e+t,0)/3+nr),ir=e=>Object.fromEntries(v.map(t=>[t,G(e[t])])),q=ir(U),ar=[{...U,...tr},{...U,F:tr.F},{...U,B:tr.B}].map(ir),or=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},J=e=>e.reduce((e,t)=>e+t,0),Y=e=>J(e)/e.length,sr=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),cr=(e,t)=>e.map((e,n)=>e-t[n]),lr=(e,t)=>e.map((e,n)=>e+t[n]),X=(e,t)=>{let[n,r]=cr(e,t);return n*n+r*r},ur=(e,t)=>e.filter(e=>c(Number(e),t)),dr=.15,ei=(t,n,r)=>{if(!h(r))return()=>0;let i=e(n,r),a=k(r,i);if(!t[a])return()=>0;let o=K(t[n])-K(t[a]);return e=>{let t=K(U[e])-K(U[i]);return dr*(o-t)**2}},ti=(e,t,n=()=>0)=>{let r=r=>X(e,t[r])+n(r);return v.reduce((e,t)=>r(t)<r(e)?t:e)},ni=(e,t)=>e.length===v.length*d(t),ri=(e,t=q)=>Object.fromEntries(v.map(n=>[n,lr(t[n],e)])),ii=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ai=.6,oi=3,si=(t,n,r)=>{let i=Object.keys(t);if(ni(i,r))return ri(cr(sr(Object.values(t),Y),sr(Object.values(q),Y)));let a=ur(i,r),o=o=>J(i.map(i=>{let s=e=>X(t[i],o[e])+n[i](e);return a.includes(i)?oi*s(e(i,r)):Math.min(...v.map(s))})),s=(e,t)=>ii.map(t=>ri(t,e)).map(e=>({known:e,cost:o(e)+t}));return s(q,0).concat(ar.flatMap(e=>s(e,ai))).reduce((e,t)=>t.cost<e.cost?t:e).known},ci=(t,n,r)=>{let i=Object.keys(t),a=ur(i,r),o=(i,o)=>a.includes(i)&&e(i,r)!==o?1/0:X(t[i],n[o]),s=Object.fromEntries(v.map(e=>[e,d(r)])),c={};for(let t of a)c[t]=e(t,r),s[c[t]]--;i.flatMap(e=>v.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:o(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{c[e]||s[t]===0||(c[e]=t,s[t]--)});let l=(e,t)=>{let n={gain:-1/0};for(let r of i){if(c[r]!==e)continue;let i=o(r,e)-o(r,t);i>n.gain&&(n={gain:i,spot:r,to:t})}return n},u=()=>{for(let e of v)for(let t of v){if(e===t)continue;let n=[l(e,t),l(t,e)],r=v.filter(n=>![e,t].includes(n)).map(r=>[n[0],l(t,r),l(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=u();e;e=u())e.forEach(({spot:e,to:t})=>c[e]=t);return c},li=4,ui=(t,n)=>{let r=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,G(t)])),i=Object.keys(r),a=Object.fromEntries(i.map(e=>[e,ei(t,e,n)])),o=si(r,a,n),s=ni(i,n),c={};for(let e=0;e<(s?li:1);e++)c=s?ci(r,o,n):Object.fromEntries(i.map(e=>[e,ti(r[e],o,a[e])])),o=Object.fromEntries(v.map(e=>{let t=i.filter(t=>c[t]===e);return t.length>0?[e,sr(t.map(e=>r[e]),or)]:[e,o[e]]}));for(let t of ur(i,n))c[t]=e(t,n);return c},di=`URL`,ea=(e,t)=>{let n=G(e),[r]=ar;if(ti(n,r)===t)return!1;let i=ti(n,q);return i===t||di.includes(i)&&di.includes(t)?!1:![i,t].includes(`D`)},ta=20,na=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return Y(n.map((e,t)=>Math.abs(e-r[t])))<ta},ra=.15,ia=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(G));return r.some(e=>sn(e).some(e=>Y(e.map((e,t)=>X(e,n[t])))<ra))},aa=.4,oa=.25,sa=.5,ca=.6,la=[.05,.2],ua=[.85,1],da=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>J(e)-J(t))},Z=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>Y(r.map(t=>t[e])))},eo=200,to=245,no=e=>{let t=Z(e,la),n=Z(e,ua),r=n.map((e,n)=>e>to?1:W(e)-W(t[n]));return Math.max(...n)>eo&&X(G(t),G(n))>.09&&Math.min(...r)>.1*Math.max(...r)},ro=(e,t,n,r)=>{let i=i=>da(e,t,n,r,i);return no(i(sa))?Z(i(ca),la):Z(i(aa),[oa,.75])},io=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(p(t,n).map((n,i)=>[n,ro(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ao,save:oo,subscribe:so}=S(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),co=()=>ao().hand,lo=()=>oo({hand:co()===`left`?`right`:`left`}),uo=so,es=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,ts=[`NotAllowedError`,`SecurityError`],ns=e=>{let[t,n]=B.useState(`waiting`),[r,i]=B.useState(!1);return B.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(ts.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},rs=e=>32*Math.max(3,e),is=250,as=[1,2],os=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=lt*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},ss=(e,t,n,r)=>{if(t.length>0&&na(e,t.at(-1)))return`sameSide`;let i=k(n,r);return i===null?ia(e,t)?`shownSide`:null:ea(e[i],r)?`otherSide`:null},cs=({order:e,cubeSize:t,onSee:n,onDone:i,onClose:a})=>{let o=B.useRef(null),s=B.useRef(null),{state:c,isBack:u}=ns(o),d=B.useSyncExternalStore(uo,co),[f,m]=B.useState(null),_=f??(u?2:1),[v,te]=B.useState([]),[y,b]=B.useState({}),[x,S]=B.useState(null),C=e[v.length],re=C?p(t,C):[];B.useEffect(()=>{if(c!==`on`||!C)return;let e=setInterval(()=>{let e=os(o.current,s.current,_);if(!e)return;let n=io(e,t,C);b(ui(Object.assign({},...v,n),t)),ss(n,v,t,C)||S(null)},is);return()=>clearInterval(e)},[c,t,C,v,_]);let w=()=>{let r=os(o.current,s.current,_);if(!r)return;let a=io(r,t,C),c=ss(a,v,t,C);if(!x&&c){S(c);return}S(null);let l=[...v,a];n(ui(Object.assign({},...l),t)),l.length===e.length?i():te(l)},T=()=>{S(null),te(v.slice(0,-1))},E=c===`on`,D=N.howToHold[h(t)?`normal`:`mini`][C];return z.jsxs(H,{children:[z.jsxs(`header`,{children:[z.jsx(ne,{variant:`h6`,component:`h2`,children:N.sideTitle(v.length+1,N.sides[C])}),z.jsxs(`div`,{children:[E&&z.jsx(r,{exclusive:!0,size:`small`,color:`primary`,value:_,"aria-label":N.camera.zoom,onChange:(e,t)=>t&&m(t),children:as.map(e=>z.jsx(ee,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),z.jsx(g,{"aria-label":N.camera.close,onClick:a,children:z.jsx(ie,{})})]})]}),z.jsx(ue,{as:`p`,"data-doubtful":!!x,"aria-live":`polite`,children:z.jsx(le,{children:E?x===`sameSide`?`${N.camera.sameSide} ${D}`:x===`shownSide`?N.camera.shownSide:x?N.camera.otherSide(N.holdColours[C]):D:N.camera[c]})}),z.jsxs(dt,{children:[z.jsx(`video`,{ref:o,muted:!0,playsInline:!0,hidden:!E,style:{transform:`scale(${_})`}}),z.jsx(`canvas`,{ref:s,width:rs(t),height:rs(t),hidden:!0}),E&&z.jsx(nn,{side:h(t)?C:null,children:z.jsx(en,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:re.map(e=>z.jsx(`span`,{children:y[e]&&z.jsx(`i`,{style:A(y[e])})},e))})})]}),z.jsxs(ut,{"data-hand":d,dir:`ltr`,children:[z.jsx(l,{variant:`contained`,size:`large`,startIcon:z.jsx(ot,{}),disabled:!E,onClick:w,children:x?N.camera.takeAnyway:N.camera.take}),z.jsx(g,{"aria-label":N.camera.otherHand,title:N.camera.otherHand,onClick:lo,children:z.jsx(ct,{})}),z.jsx(l,{disabled:v.length===0,onClick:T,children:N.camera.previous})]}),z.jsxs(ne,{variant:`body2`,color:`text.secondary`,children:[h(t)&&N.camera.edges,!h(t)&&v.length>0&&N.camera.anyOrder,` `,v.length===0&&`${N.camera.fit} ${N.camera.private}`,z.jsx(`span`,{children:N.camera.shiny})]})]})},ls=({isOpen:e,...t})=>z.jsx(o,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:z.jsx(cs,{...t})}),us=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ds=(e,t,n)=>n===0?e:ds(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ec=e=>us.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ds(p(e,t),e,r)}))),tc=t.indexOf(`F`),nc=[...`RUDLB`].map(e=>t.indexOf(e)),rc=3,ic=(e,r,a)=>{let o=[],s=e[tc][0].map(()=>null),c=t.map(()=>s);c[tc]=e[tc][0];let l=(t,u,d,f)=>{if(t===nc.length){let e=c.flat();o.push({stickers:e,numWrong:n(e,r),numMoved:f,numHolds:un(d)});return}let p=nc[t];for(let n of u)e[n].forEach((e,o)=>{c[p]=e,i(c.flat(),r)>a||l(t+1,u.filter(e=>e!==n),[...d,o],f+(n===p?0:1))});c[p]=s};return l(0,nc,[0],0),o},ac=(e,t)=>{let n=an(e).map(sn),r=t>2?rc:0;for(let e=0;e<=r;e++){let[r]=ic(n,t,e).filter(({numWrong:e})=>e<=dn(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},oc=(e,r)=>{let i=er(e,r),a=t.every(t=>p(r,t).every(t=>e[t]));if(h(r)||!a)return i;let o=i?.stickers??e;if(!m(o,r))return i;let s=ac(e,r);return s&&(s.numWrong<n(o,r)||!m(s.stickers,r))?{stickers:s.stickers,sides:[],isMoved:!0}:i},sc=(e,t,n,r)=>{let i=ec(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=er(s,r);return c&&!m(c.stickers,r)?c.stickers:s},cc=M.div`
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

  ${O} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,lc=.87,Q=.42,uc=[0,1],dc={top:{start:[0,-2*Q],row:[lc,Q],column:[-.87,Q]},before:{start:[-.87,-.42],row:[lc,Q],column:uc},next:{start:[0,0],row:[lc,-.42],column:uc}},el=`#16181c`,tl=.09,nl=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),rl=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=nl(dc[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return z.jsxs(z.Fragment,{children:[z.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:el,stroke:el}),e.map((e,t)=>{let[i,o]=[tl,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=A(n[e]);return z.jsxs(`g`,{children:[z.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),z.jsx(x,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&z.jsxs(`g`,{"data-number":!0,children:[z.jsx(`circle`,{cx:o,cy:s,r:.17}),z.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},il=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>z.jsx(cc,{dir:`ltr`,children:ec(t).map(a=>{let[{face:o}]=a;return z.jsxs(`figure`,{children:[z.jsx(`figcaption`,{dir:`auto`,style:h(t)?A(o):null,children:h(t)?N.onTop[o]:N.sides[o]}),z.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>z.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":N.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:z.jsx(rl,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],al={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},ol=(e,t,n)=>p(t,n).every(t=>e[t]),sl=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>z.jsx(I,{dir:`ltr`,children:z.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":N.allSides,children:$.map(a=>{let[o,s]=al[a],c=3/t;return z.jsxs(`g`,{role:`button`,"aria-label":N.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[p(t,a).map((n,i)=>z.jsxs(B.Fragment,{children:[z.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:A(e[n]).background}),z.jsx(x,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),z.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),cl=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?N.problems.tooMany(N.colours[t],n,r):N.problems[e],ll=({stickers:t,cubeSize:n,onSolve:r})=>{let[i,o]=B.useState($[0]),[s,c]=B.useState(null),[u,f]=B.useState(null),[ee,g]=B.useState(!1),[_,v]=B.useState(!1),[y,x]=B.useState(!1),[S,C]=B.useState(!1),[w,T]=B.useState(!1),[E,D]=B.useState([]),[O,ie]=B.useState(!1),[k,A]=B.useState(null),j=h(n),oe=p(n,i),M=s??oe.find(e=>!t[e])??null,se=u?.spots??[],P=ee?u:null,F=$.every(e=>ol(t,n,e)),I=$.indexOf(i),L=e=>{o(e),c(null),g(!1),C(!1),T(!1),D([]),ie(!1),A(null)},R=()=>{L($[0]),f(null),C(!0)},at=e=>{b(e.stickers),R(),D($.filter(t=>e.sides.includes(t))),ie(!!e.isMoved)},ct=()=>{R(),A({numbers:{}})},lt=e=>{let[r]=Object.keys(k.numbers);r?r===e?A({numbers:{}}):(b(sc(t,r,e,n)),A({numbers:{[e]:1,[r]:2},isDone:!0})):A({numbers:{[e]:1}})},V=k!==null&&!k.isDone,H=k?.numbers??{},ut=V?lt:L;return z.jsxs(z.Fragment,{children:[es()&&z.jsxs(rt,{children:[z.jsx(l,{variant:`outlined`,startIcon:z.jsx(ot,{}),onClick:()=>x(!0),children:N.camera.open}),z.jsx(ls,{isOpen:y,order:$,cubeSize:n,onSee:e=>{b(e),f(null)},onDone:()=>{x(!1);let e=oc(re().stickers[n],n);e?at(e):(R(),T(!0))},onClose:()=>x(!1)})]}),z.jsx(sl,{stickers:t,cubeSize:n,sides:S?Object.keys(H):[i],wrongSpots:se,onSelect:ut}),z.jsxs(et,{"data-wrong":!!P,"aria-live":`polite`,children:[z.jsx(ne,{variant:`subtitle1`,component:`h2`,children:P?N.problems.title:k?N.swap.title:O?N.moved.title:E.length>0?N.turned.title:w?N.camera.doneTitle:S?N.compare.title:N.sideTitle(I+1,N.sides[i])}),z.jsx(ue,{children:z.jsx(le,{children:(()=>{if(P)return cl(P);if(k?.isDone)return N.swap.done;if(k)return Object.keys(H).length>0?N.swap.second:N.swap.first;if(O)return`${N.moved.text} ${N.compare.text}`;if(E.length>0){let e=j?N.holdColours:N.sides,t=E.map(t=>e[t]).join(N.comma);return`${N.turned[j?`normal`:`mini`](t)} ${N.compare.text}`}return w?`${N.compare.text} ${N.camera.done}`:S?N.compare.text:N.howToHold[j?`normal`:`mini`][i]})()})})]}),S?z.jsx(il,{stickers:t,cubeSize:n,numbers:H,hasSwapped:k?.isDone,onSelect:ut}):z.jsxs(z.Fragment,{children:[z.jsxs(de,{children:[z.jsx(nn,{side:j?i:null,children:z.jsx(tt,{stickers:t,cubeSize:n,side:i,spots:oe,spot:M,wrongSpots:se,onChoose:c})}),z.jsxs(l,{disabled:!ol(t,n,i),onClick:()=>{b(cn(t,i)),c(null),f(null)},children:[z.jsx(st,{}),N.turnSide]})]}),z.jsx(it,{getNumLeft:e=>d(n)-te(t,e),onPaint:e=>{M!==null&&(ce(M,e),c(null),f(null))}})]}),z.jsx(nt,{children:z.jsxs(a,{"data-spread":`true`,children:[z.jsx(l,{onClick:()=>{window.confirm(N.confirmClear)&&(ae(),f(null),L($[0]))},children:N.clear}),F&&!S&&z.jsx(l,{onClick:R,children:N.compare.button}),F&&S&&!j&&z.jsx(l,{onClick:V?R:ct,children:V?N.swap.cancel:N.swap.button}),F?z.jsx(l,{variant:`contained`,disabled:_,onClick:async()=>{let i=m(t,n),a=i&&oc(t,n);if(a&&!m(a.stickers,n))at(a);else if(f(i),i)i.spots.length>0&&L(e(i.spots[0],n)),g(!0);else{v(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),f({id:`failed`,spots:[]}),g(!0)}v(!1)}},children:_?N.solving:N.solve}):z.jsx(l,{variant:ol(t,n,i)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(I+1),...$.slice(0,I)];L(e.find(e=>!ol(t,n,e))??e[0])},children:N.nextSide})]})})]})},ul=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=B.useSyncExternalStore(P,re);return B.useEffect(()=>{n===5?at():_()},[n]),z.jsxs(s,{children:[z.jsx(F,{title:T.screens.own.title,onBack:e}),z.jsxs(R,{children:[z.jsx(L,{children:z.jsx(y,{sizes:C,value:n,onChange:oe})}),z.jsx(ll,{stickers:r[n],cubeSize:n,onSolve:async()=>{se(await w(r[n],n)),t(n)}},n)]})]})};export{ul as default};