import{$n as e,Bn as t,D as n,Fi as r,Fn as i,Gn as a,Ha as o,Hn as s,In as c,Jn as l,Ki as u,Ln as d,N as f,O as ee,Pn as p,Qn as m,Rn as h,Ui as g,Un as _,Vn as v,Wn as y,Xn as b,Yn as x,Zn as S,b as C,er as w,fo as T,ir as te,ji as E,la as ne,mo as re,no as D,nr as O,oa as k,ot as A,qi as j,qn as ie,ra as M,rt as N,to as ae,tr as P,ua as F,za as oe}from"./index-BM4cilw-.js";import{n as se,r as ce}from"./LessonText-BOFfbrR9.js";import{t as I}from"./TopBar-lsU9lgAd.js";import{a as L,c as le,i as ue,l as de,n as et,o as tt,r as nt,s as R,t as rt,u as z}from"./SideEditor-eDa-gMI8.js";var B=ae(),it=o([B.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),B.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),at=o(B.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ot=o(B.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),V=re(T(),1),st=.76,ct=100*st,H=D.div`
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

  ${C} {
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
`,U=D.div`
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

  ${C} {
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
`,lt=D.div`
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
    grid-template: ${12}% ${ct}% ${12}% / ${12}% ${ct}% ${12}%;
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
`,ut=D.div`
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
`,dt=D.div`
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
`,en=({side:t,children:n})=>{let{top:i,...a}=t?e(t):{};return B.jsxs(dt,{dir:`ltr`,children:[n,t&&B.jsx(`b`,{"data-at":`top`,dir:`auto`,style:A(i),children:r.onTop[i]}),Object.entries(a).map(([e,t])=>B.jsx(`i`,{"data-at":e,style:A(t)},e))]})},tn=[0,1,2,3],nn=e=>{let t=e.length/a.length;return a.map((n,r)=>e.slice(r*t,(r+1)*t))},rn=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return rn(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},an=e=>tn.map(t=>rn(e,t)),on=(e,t)=>nn(e).flatMap((e,n)=>a[n]===t?rn(e):e),sn=a.reduce(e=>e.flatMap(e=>tn.map(t=>[...e,t])),[[]]),cn=e=>e.every(e=>e===0)?0:new Set(e).size,ln=e=>e>3?10:4,un=(e,t)=>{if(!a.every(n=>P(t,n).every(t=>e[t])))return null;let n=nn(e).map(an),r=e=>b(e.all,t)===null,i=sn.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:x(r,t),numHolds:cn(e)}}),[o]=i;if(r(o))return null;let s=Math.min(...i.map(({numWrong:e})=>e));if(s>ln(t))return null;let c=i.filter(({numWrong:e})=>e===s).sort((e,t)=>e.numHolds-t.numHolds),l=c.find(r)??c[0],u=a.filter(n=>P(t,n).some(t=>l.all[t]!==e[t]));return u.length===0?null:{stickers:l.all,sides:u}},W={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},dn={F:[108,196,32],B:[54,158,212]},G=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},er=.04,tr=.004,K=e=>{let t=e.map(G),n=er*Math.max(...t,tr),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},q=e=>Math.log(e.map(G).reduce((e,t)=>e+t,0)/3+er),nr=e=>Object.fromEntries(y.map(t=>[t,K(e[t])])),J=nr(W),rr=[{...W,...dn},{...W,F:dn.F},{...W,B:dn.B}].map(nr),ir=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},Y=e=>e.reduce((e,t)=>e+t,0),X=e=>Y(e)/e.length,ar=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),or=(e,t)=>e.map((e,n)=>e-t[n]),sr=(e,t)=>e.map((e,n)=>e+t[n]),Z=(e,t)=>{let[n,r]=or(e,t);return n*n+r*r},cr=(e,t)=>e.filter(e=>te(Number(e),t)),lr=.15,ur=(e,t,n)=>{if(!O(n))return()=>0;let r=m(t,n),i=S(n,r);if(!e[i])return()=>0;let a=q(e[t])-q(e[i]);return e=>{let t=q(W[e])-q(W[r]);return lr*(a-t)**2}},dr=(e,t,n=()=>0)=>{let r=r=>Z(e,t[r])+n(r);return y.reduce((e,t)=>r(t)<r(e)?t:e)},ei=(e,t)=>e.length===y.length*w(t),ti=(e,t=J)=>Object.fromEntries(y.map(n=>[n,sr(t[n],e)])),ni=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ri=.6,ii=3,ai=(e,t,n)=>{let r=Object.keys(e);if(ei(r,n))return ti(or(ar(Object.values(e),X),ar(Object.values(J),X)));let i=cr(r,n),a=a=>Y(r.map(r=>{let o=n=>Z(e[r],a[n])+t[r](n);return i.includes(r)?ii*o(m(r,n)):Math.min(...y.map(o))})),o=(e,t)=>ni.map(t=>ti(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(J,0).concat(rr.flatMap(e=>o(e,ri))).reduce((e,t)=>t.cost<e.cost?t:e).known},oi=(e,t,n)=>{let r=Object.keys(e),i=cr(r,n),a=(r,a)=>i.includes(r)&&m(r,n)!==a?1/0:Z(e[r],t[a]),o=Object.fromEntries(y.map(e=>[e,w(n)])),s={};for(let e of i)s[e]=m(e,n),o[s[e]]--;r.flatMap(e=>y.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of y)for(let t of y){if(e===t)continue;let n=[c(e,t),c(t,e)],r=y.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},si=4,ci=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,K(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,ur(e,n,t)])),a=ai(n,i,t),o=ei(r,t),s={};for(let e=0;e<(o?si:1);e++)s=o?oi(n,a,t):Object.fromEntries(r.map(e=>[e,dr(n[e],a,i[e])])),a=Object.fromEntries(y.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,ar(t.map(e=>n[e]),ir)]:[e,a[e]]}));for(let e of cr(r,t))s[e]=m(e,t);return s},li=`URL`,ui=(e,t)=>{let n=K(e),[r]=rr;if(dr(n,r)===t)return!1;let i=dr(n,J);return i===t||li.includes(i)&&li.includes(t)?!1:![i,t].includes(`D`)},di=20,ea=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return X(n.map((e,t)=>Math.abs(e-r[t])))<di},ta=.15,na=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(K));return r.some(e=>an(e).some(e=>X(e.map((e,t)=>Z(e,n[t])))<ta))},ra=.4,ia=.25,aa=.5,oa=.6,sa=[.05,.2],ca=[.85,1],la=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>Y(e)-Y(t))},Q=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>X(r.map(t=>t[e])))},ua=200,da=245,eo=e=>{let t=Q(e,sa),n=Q(e,ca),r=n.map((e,n)=>e>da?1:G(e)-G(t[n]));return Math.max(...n)>ua&&Z(K(t),K(n))>.09&&Math.min(...r)>.1*Math.max(...r)},to=(e,t,n,r)=>{let i=i=>la(e,t,n,r,i);return eo(i(aa))?Q(i(oa),sa):Q(i(ra),[ia,.75])},no=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(P(t,n).map((n,i)=>[n,to(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ro,save:io,subscribe:ao}=g(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),oo=()=>ro().hand,so=()=>io({hand:oo()===`left`?`right`:`left`}),co=ao,lo=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,uo=[`NotAllowedError`,`SecurityError`],es=e=>{let[t,n]=V.useState(`waiting`),[r,i]=V.useState(!1);return V.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(uo.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},ts=e=>32*Math.max(3,e),ns=250,rs=[1,2],is=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=st*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},as=(e,t,n,r)=>{if(t.length>0&&ea(e,t.at(-1)))return`sameSide`;let i=S(n,r);return i===null?na(e,t)?`shownSide`:null:ui(e[i],r)?`otherSide`:null},os=({order:e,cubeSize:t,onSee:n,onDone:i,onClose:a})=>{let o=V.useRef(null),s=V.useRef(null),{state:c,isBack:l}=es(o),d=V.useSyncExternalStore(co,oo),[f,ee]=V.useState(null),p=f??(l?2:1),[m,h]=V.useState([]),[g,_]=V.useState({}),[v,y]=V.useState(null),b=e[m.length],x=b?P(t,b):[];V.useEffect(()=>{if(c!==`on`||!b)return;let e=setInterval(()=>{let e=is(o.current,s.current,p);if(!e)return;let n=no(e,t,b);_(ci(Object.assign({},...m,n),t)),as(n,m,t,b)||y(null)},ns);return()=>clearInterval(e)},[c,t,b,m,p]);let S=()=>{let r=is(o.current,s.current,p);if(!r)return;let a=no(r,t,b),c=as(a,m,t,b);if(!v&&c){y(c);return}y(null);let l=[...m,a];n(ci(Object.assign({},...l),t)),l.length===e.length?i():h(l)},C=()=>{y(null),h(m.slice(0,-1))},w=c===`on`,T=r.howToHold[O(t)?`normal`:`mini`][b];return B.jsxs(H,{children:[B.jsxs(`header`,{children:[B.jsx(ne,{variant:`h6`,component:`h2`,children:r.sideTitle(m.length+1,r.sides[b])}),B.jsxs(`div`,{children:[w&&B.jsx(u,{exclusive:!0,size:`small`,color:`primary`,value:p,"aria-label":r.camera.zoom,onChange:(e,t)=>t&&ee(t),children:rs.map(e=>B.jsx(j,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),B.jsx(F,{"aria-label":r.camera.close,onClick:a,children:B.jsx(oe,{})})]})]}),B.jsx(ce,{as:`p`,"data-doubtful":!!v,"aria-live":`polite`,children:B.jsx(se,{children:w?v===`sameSide`?`${r.camera.sameSide} ${T}`:v===`shownSide`?r.camera.shownSide:v?r.camera.otherSide(r.holdColours[b]):T:r.camera[c]})}),B.jsxs(lt,{children:[B.jsx(`video`,{ref:o,muted:!0,playsInline:!0,hidden:!w,style:{transform:`scale(${p})`}}),B.jsx(`canvas`,{ref:s,width:ts(t),height:ts(t),hidden:!0}),w&&B.jsx(en,{side:O(t)?b:null,children:B.jsx(ut,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:x.map(e=>B.jsx(`span`,{children:g[e]&&B.jsx(`i`,{style:A(g[e])})},e))})})]}),B.jsxs(U,{"data-hand":d,dir:`ltr`,children:[B.jsx(k,{variant:`contained`,size:`large`,startIcon:B.jsx(it,{}),disabled:!w,onClick:S,children:v?r.camera.takeAnyway:r.camera.take}),B.jsx(F,{"aria-label":r.camera.otherHand,title:r.camera.otherHand,onClick:so,children:B.jsx(ot,{})}),B.jsx(k,{disabled:m.length===0,onClick:C,children:r.camera.previous})]}),B.jsxs(ne,{variant:`body2`,color:`text.secondary`,children:[O(t)&&r.camera.edges,!O(t)&&m.length>0&&r.camera.anyOrder,` `,m.length===0&&`${r.camera.fit} ${r.camera.private}`,B.jsx(`span`,{children:r.camera.shiny})]})]})},ss=({isOpen:e,...t})=>B.jsx(M,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:B.jsx(os,{...t})}),cs=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ls=(e,t,n)=>n===0?e:ls(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),us=e=>cs.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ls(P(e,t),e,r)}))),ds=a.indexOf(`F`),ec=[...`RUDLB`].map(e=>a.indexOf(e)),tc=3,nc=(e,t,n)=>{let r=[],i=e[ds][0].map(()=>null),o=a.map(()=>i);o[ds]=e[ds][0];let s=(a,c,u,d)=>{if(a===ec.length){let e=o.flat();r.push({stickers:e,numWrong:x(e,t),numMoved:d,numHolds:cn(u)});return}let f=ec[a];for(let r of c)e[r].forEach((e,i)=>{o[f]=e,l(o.flat(),t)>n||s(a+1,c.filter(e=>e!==r),[...u,i],d+(r===f?0:1))});o[f]=i};return s(0,ec,[0],0),r},rc=(e,t)=>{let n=nn(e).map(an),r=t>2?tc:0;for(let e=0;e<=r;e++){let[r]=nc(n,t,e).filter(({numWrong:e})=>e<=ln(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},ic=(e,t)=>{let n=un(e,t),r=a.every(n=>P(t,n).every(t=>e[t]));if(O(t)||!r)return n;let i=n?.stickers??e;if(!b(i,t))return n;let o=rc(e,t);return o&&(o.numWrong<x(i,t)||!b(o.stickers,t))?{stickers:o.stickers,sides:[],isMoved:!0}:n},ac=(e,t,n,r)=>{let i=us(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=un(s,r);return c&&!b(c.stickers,r)?c.stickers:s},oc=D.div`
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

  ${C} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,sc=.87,cc=.42,lc=[0,1],uc={top:{start:[0,-2*cc],row:[sc,cc],column:[-.87,cc]},before:{start:[-.87,-.42],row:[sc,cc],column:lc},next:{start:[0,0],row:[sc,-.42],column:lc}},dc=`#16181c`,el=.09,tl=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),nl=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=tl(uc[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return B.jsxs(B.Fragment,{children:[B.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:dc,stroke:dc}),e.map((e,t)=>{let[i,o]=[el,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=A(n[e]);return B.jsxs(`g`,{children:[B.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),B.jsx(N,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&B.jsxs(`g`,{"data-number":!0,children:[B.jsx(`circle`,{cx:o,cy:s,r:.17}),B.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},rl=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:i,onSelect:a})=>B.jsx(oc,{dir:`ltr`,children:us(t).map(o=>{let[{face:s}]=o;return B.jsxs(`figure`,{children:[B.jsx(`figcaption`,{dir:`auto`,style:O(t)?A(s):null,children:O(t)?r.onTop[s]:r.sides[s]}),B.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:o.map(({face:o,place:s,spots:c})=>B.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":r.sides[o],"data-chosen":o in n,"data-moved":i&&o in n,onClick:()=>a(o),onKeyDown:({key:e})=>e===`Enter`&&a(o),children:B.jsx(nl,{spots:c,place:s,stickers:e,cubeSize:t,number:n[o]})},o))})]},s)})}),$=[...`FRBLUD`],il={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},al=(e,t,n)=>P(t,n).every(t=>e[t]),ol=({stickers:e,cubeSize:t,sides:n,wrongSpots:i,onSelect:a})=>B.jsx(L,{dir:`ltr`,children:B.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":r.allSides,children:$.map(o=>{let[s,c]=il[o],l=3/t;return B.jsxs(`g`,{role:`button`,"aria-label":r.sides[o],"data-current":n.includes(o),onClick:()=>a(o),children:[P(t,o).map((n,r)=>B.jsxs(V.Fragment,{children:[B.jsx(`rect`,{x:s+.15+r%t*l*.9,y:c+.15+Math.floor(r/t)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":i.includes(n),fill:A(e[n]).background}),B.jsx(N,{letter:e[n],x:s+.15+(r%t*.9+.4)*l,y:c+.15+(Math.floor(r/t)*.9+.4)*l,size:.8*l})]},n)),B.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),sl=({id:e,colour:t,count:n,needed:i})=>e===`tooMany`?r.problems.tooMany(r.colours[t],n,i):r.problems[e],cl=({stickers:e,cubeSize:t,onSolve:i})=>{let[a,o]=V.useState($[0]),[l,u]=V.useState(null),[d,f]=V.useState(null),[ee,p]=V.useState(!1),[g,_]=V.useState(!1),[y,x]=V.useState(!1),[S,C]=V.useState(!1),[T,te]=V.useState(!1),[E,re]=V.useState([]),[D,A]=V.useState(!1),[j,M]=V.useState(null),N=O(t),ae=P(t,a),F=l??ae.find(t=>!e[t])??null,oe=d?.spots??[],I=ee?d:null,L=$.every(n=>al(e,t,n)),de=$.indexOf(a),R=e=>{o(e),u(null),p(!1),C(!1),te(!1),re([]),A(!1),M(null)},z=()=>{R($[0]),f(null),C(!0)},ot=e=>{s(e.stickers),z(),re($.filter(t=>e.sides.includes(t))),A(!!e.isMoved)},st=()=>{z(),M({numbers:{}})},ct=n=>{let[r]=Object.keys(j.numbers);r?r===n?M({numbers:{}}):(s(ac(e,r,n,t)),M({numbers:{[n]:1,[r]:2},isDone:!0})):M({numbers:{[n]:1}})},H=j!==null&&!j.isDone,U=j?.numbers??{},lt=H?ct:R;return B.jsxs(B.Fragment,{children:[lo()&&B.jsxs(nt,{children:[B.jsx(k,{variant:`outlined`,startIcon:B.jsx(it,{}),onClick:()=>x(!0),children:r.camera.open}),B.jsx(ss,{isOpen:y,order:$,cubeSize:t,onSee:e=>{s(e),f(null)},onDone:()=>{x(!1);let e=ic(h().stickers[t],t);e?ot(e):(z(),te(!0))},onClose:()=>x(!1)})]}),B.jsx(ol,{stickers:e,cubeSize:t,sides:S?Object.keys(U):[a],wrongSpots:oe,onSelect:lt}),B.jsxs(ue,{"data-wrong":!!I,"aria-live":`polite`,children:[B.jsx(ne,{variant:`subtitle1`,component:`h2`,children:I?r.problems.title:j?r.swap.title:D?r.moved.title:E.length>0?r.turned.title:T?r.camera.doneTitle:S?r.compare.title:r.sideTitle(de+1,r.sides[a])}),B.jsx(ce,{children:B.jsx(se,{children:(()=>{if(I)return sl(I);if(j?.isDone)return r.swap.done;if(j)return Object.keys(U).length>0?r.swap.second:r.swap.first;if(D)return`${r.moved.text} ${r.compare.text}`;if(E.length>0){let e=N?r.holdColours:r.sides,t=E.map(t=>e[t]).join(r.comma);return`${r.turned[N?`normal`:`mini`](t)} ${r.compare.text}`}return T?`${r.compare.text} ${r.camera.done}`:S?r.compare.text:r.howToHold[N?`normal`:`mini`][a]})()})})]}),S?B.jsx(rl,{stickers:e,cubeSize:t,numbers:U,hasSwapped:j?.isDone,onSelect:lt}):B.jsxs(B.Fragment,{children:[B.jsxs(le,{children:[B.jsx(en,{side:N?a:null,children:B.jsx(et,{stickers:e,cubeSize:t,side:a,spots:ae,spot:F,wrongSpots:oe,onChoose:u})}),B.jsxs(k,{disabled:!al(e,t,a),onClick:()=>{s(on(e,a)),u(null),f(null)},children:[B.jsx(at,{}),r.turnSide]})]}),B.jsx(rt,{getNumLeft:n=>w(t)-ie(e,n),onPaint:e=>{F!==null&&(v(F,e),u(null),f(null))}})]}),B.jsx(tt,{children:B.jsxs(n,{"data-spread":`true`,children:[B.jsx(k,{onClick:()=>{window.confirm(r.confirmClear)&&(c(),f(null),R($[0]))},children:r.clear}),L&&!S&&B.jsx(k,{onClick:z,children:r.compare.button}),L&&S&&!N&&B.jsx(k,{onClick:H?z:st,children:H?r.swap.cancel:r.swap.button}),L?B.jsx(k,{variant:`contained`,disabled:g,onClick:async()=>{let n=b(e,t),r=n&&ic(e,t);if(r&&!b(r.stickers,t))ot(r);else if(f(n),n)n.spots.length>0&&R(m(n.spots[0],t)),p(!0);else{_(!0);try{await i()}catch(e){console.error(`Failed to solve this cube:`,e),f({id:`failed`,spots:[]}),p(!0)}_(!1)}},children:g?r.solving:r.solve}):B.jsx(k,{variant:al(e,t,a)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(de+1),...$.slice(0,de)];R(n.find(n=>!al(e,t,n))??n[0])},children:r.nextSide})]})})]})},ll=({onBack:e,onOpenSolution:n})=>{let{cubeSize:r,stickers:a}=V.useSyncExternalStore(_,h);return V.useEffect(()=>{r===5&&z()},[r]),B.jsxs(ee,{children:[B.jsx(I,{title:E.screens.own.title,onBack:e}),B.jsxs(R,{children:[B.jsx(de,{children:B.jsx(f,{sizes:p,value:r,onChange:i})}),B.jsx(cl,{stickers:a[r],cubeSize:r,onSolve:async()=>{t(await d(a[r],r)),n(r)}},r)]})]})};export{ll as default};