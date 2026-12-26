import{$t as e,Ao as t,D as n,Dr as r,E as i,Kn as a,M as o,Mo as s,Oo as c,Or as l,Qt as u,Si as d,Vn as f,Xt as ee,Yt as p,Zt as m,_n as h,ai as te,an as g,at as _,b as v,ci as y,cn as ne,cr as re,dn as b,fn as x,gn as S,hn as C,in as w,ln as T,lr as ie,mn as E,nn as D,nt as O,on as k,pn as A,rn as j,tn as M,un as N,wr as P,xi as ae,yn as F,yr as oe}from"./index-CNEZReBw.js";import{n as se,r as ce}from"./LessonText-B2Qz-B_A.js";import{t as I}from"./TopBar-Bw03T8ks.js";import{a as L,c as le,i as ue,l as R,n as de,o as et,r as tt,s as z,t as nt,u as B}from"./SideEditor-fvwMjXlR.js";var V=ae(),rt=y([V.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),V.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),it=y(V.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),at=y(V.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),H=s(t(),1),ot=.76,st=100*ot,ct=d.div`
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

  ${v} {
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
`,U=d.div`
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

  ${v} {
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
`,lt=d.div`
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
    grid-template: ${12}% ${st}% ${12}% / ${12}% ${st}% ${12}%;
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
`,ut=d.div`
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
`,dt=d.div`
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
`,en=({side:e,children:t})=>{let{top:n,...r}=e?E(e):{};return V.jsxs(dt,{dir:`ltr`,children:[t,e&&V.jsx(`b`,{"data-at":`top`,dir:`auto`,style:_(n),children:a.onTop[n]}),Object.entries(r).map(([e,t])=>V.jsx(`i`,{"data-at":e,style:_(t)},e))]})},tn=[0,1,2,3],nn=e=>{let t=e.length/k.length;return k.map((n,r)=>e.slice(r*t,(r+1)*t))},rn=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return rn(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},an=e=>tn.map(t=>rn(e,t)),on=(e,t)=>nn(e).flatMap((e,n)=>k[n]===t?rn(e):e),sn=k.reduce(e=>e.flatMap(e=>tn.map(t=>[...e,t])),[[]]),cn=e=>e.every(e=>e===0)?0:new Set(e).size,ln=e=>e>3?10:4,un=(e,t)=>{if(!k.every(n=>S(t,n).every(t=>e[t])))return null;let n=nn(e).map(an),r=e=>b(e.all,t)===null,i=sn.map(e=>{let r=e.flatMap((e,t)=>n[t][e]);return{all:r,numWrong:N(r,t),numHolds:cn(e)}}),[a]=i;if(r(a))return null;let o=Math.min(...i.map(({numWrong:e})=>e));if(o>ln(t))return null;let s=i.filter(({numWrong:e})=>e===o).sort((e,t)=>e.numHolds-t.numHolds),c=s.find(r)??s[0],l=k.filter(n=>S(t,n).some(t=>c.all[t]!==e[t]));return l.length===0?null:{stickers:c.all,sides:l}},W={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},dn={F:[108,196,32],B:[54,158,212]},G=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},er=.04,tr=.004,K=e=>{let t=e.map(G),n=er*Math.max(...t,tr),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},q=e=>Math.log(e.map(G).reduce((e,t)=>e+t,0)/3+er),nr=e=>Object.fromEntries(g.map(t=>[t,K(e[t])])),J=nr(W),rr=[{...W,...dn},{...W,F:dn.F},{...W,B:dn.B}].map(nr),ir=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},Y=e=>e.reduce((e,t)=>e+t,0),X=e=>Y(e)/e.length,ar=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),or=(e,t)=>e.map((e,n)=>e-t[n]),sr=(e,t)=>e.map((e,n)=>e+t[n]),Z=(e,t)=>{let[n,r]=or(e,t);return n*n+r*r},cr=(e,t)=>e.filter(e=>F(Number(e),t)),lr=.15,ur=(e,t,n)=>{if(!h(n))return()=>0;let r=A(t,n),i=x(n,r);if(!e[i])return()=>0;let a=q(e[t])-q(e[i]);return e=>{let t=q(W[e])-q(W[r]);return lr*(a-t)**2}},dr=(e,t,n=()=>0)=>{let r=r=>Z(e,t[r])+n(r);return g.reduce((e,t)=>r(t)<r(e)?t:e)},ei=(e,t)=>e.length===g.length*C(t),ti=(e,t=J)=>Object.fromEntries(g.map(n=>[n,sr(t[n],e)])),ni=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ri=.6,ii=3,ai=(e,t,n)=>{let r=Object.keys(e);if(ei(r,n))return ti(or(ar(Object.values(e),X),ar(Object.values(J),X)));let i=cr(r,n),a=a=>Y(r.map(r=>{let o=n=>Z(e[r],a[n])+t[r](n);return i.includes(r)?ii*o(A(r,n)):Math.min(...g.map(o))})),o=(e,t)=>ni.map(t=>ti(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(J,0).concat(rr.flatMap(e=>o(e,ri))).reduce((e,t)=>t.cost<e.cost?t:e).known},oi=(e,t,n)=>{let r=Object.keys(e),i=cr(r,n),a=(r,a)=>i.includes(r)&&A(r,n)!==a?1/0:Z(e[r],t[a]),o=Object.fromEntries(g.map(e=>[e,C(n)])),s={};for(let e of i)s[e]=A(e,n),o[s[e]]--;r.flatMap(e=>g.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:a(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{s[e]||o[t]===0||(s[e]=t,o[t]--)});let c=(e,t)=>{let n={gain:-1/0};for(let i of r){if(s[i]!==e)continue;let r=a(i,e)-a(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},l=()=>{for(let e of g)for(let t of g){if(e===t)continue;let n=[c(e,t),c(t,e)],r=g.filter(n=>![e,t].includes(n)).map(r=>[n[0],c(t,r),c(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=l();e;e=l())e.forEach(({spot:e,to:t})=>s[e]=t);return s},si=4,ci=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,K(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,ur(e,n,t)])),a=ai(n,i,t),o=ei(r,t),s={};for(let e=0;e<(o?si:1);e++)s=o?oi(n,a,t):Object.fromEntries(r.map(e=>[e,dr(n[e],a,i[e])])),a=Object.fromEntries(g.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,ar(t.map(e=>n[e]),ir)]:[e,a[e]]}));for(let e of cr(r,t))s[e]=A(e,t);return s},li=`URL`,ui=(e,t)=>{let n=K(e),[r]=rr;if(dr(n,r)===t)return!1;let i=dr(n,J);return i===t||li.includes(i)&&li.includes(t)?!1:![i,t].includes(`D`)},di=20,ea=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return X(n.map((e,t)=>Math.abs(e-r[t])))<di},ta=.15,na=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(K));return r.some(e=>an(e).some(e=>X(e.map((e,t)=>Z(e,n[t])))<ta))},ra=.4,ia=.25,aa=.5,oa=.6,sa=[.05,.2],ca=[.85,1],la=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>Y(e)-Y(t))},Q=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>X(r.map(t=>t[e])))},ua=200,da=245,eo=e=>{let t=Q(e,sa),n=Q(e,ca),r=n.map((e,n)=>e>da?1:G(e)-G(t[n]));return Math.max(...n)>ua&&Z(K(t),K(n))>.09&&Math.min(...r)>.1*Math.max(...r)},to=(e,t,n,r)=>{let i=i=>la(e,t,n,r,i);return eo(i(aa))?Q(i(oa),sa):Q(i(ra),[ia,.75])},no=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(S(t,n).map((n,i)=>[n,to(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:ro,save:io,subscribe:ao}=c(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),oo=()=>ro().hand,so=()=>io({hand:oo()===`left`?`right`:`left`}),co=ao,lo=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,uo=[`NotAllowedError`,`SecurityError`],es=e=>{let[t,n]=H.useState(`waiting`),[r,i]=H.useState(!1);return H.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(uo.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},ts=e=>32*Math.max(3,e),ns=250,rs=[1,2],is=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=ot*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},as=(e,t,n,r)=>{if(t.length>0&&ea(e,t.at(-1)))return`sameSide`;let i=x(n,r);return i===null?na(e,t)?`shownSide`:null:ui(e[i],r)?`otherSide`:null},os=({order:e,cubeSize:t,onSee:n,onDone:i,onClose:o})=>{let s=H.useRef(null),c=H.useRef(null),{state:u,isBack:d}=es(s),f=H.useSyncExternalStore(co,oo),[ee,p]=H.useState(null),m=ee??(d?2:1),[g,v]=H.useState([]),[y,ne]=H.useState({}),[b,x]=H.useState(null),C=e[g.length],w=C?S(t,C):[];H.useEffect(()=>{if(u!==`on`||!C)return;let e=setInterval(()=>{let e=is(s.current,c.current,m);if(!e)return;let n=no(e,t,C);ne(ci(Object.assign({},...g,n),t)),as(n,g,t,C)||x(null)},ns);return()=>clearInterval(e)},[u,t,C,g,m]);let T=()=>{let r=is(s.current,c.current,m);if(!r)return;let a=no(r,t,C),o=as(a,g,t,C);if(!b&&o){x(o);return}x(null);let l=[...g,a];n(ci(Object.assign({},...l),t)),l.length===e.length?i():v(l)},E=()=>{x(null),v(g.slice(0,-1))},D=u===`on`,O=a.howToHold[h(t)?`normal`:`mini`][C];return V.jsxs(ct,{children:[V.jsxs(`header`,{children:[V.jsx(r,{variant:`h6`,component:`h2`,children:a.sideTitle(g.length+1,a.sides[C])}),V.jsxs(`div`,{children:[D&&V.jsx(re,{exclusive:!0,size:`small`,color:`primary`,value:m,"aria-label":a.camera.zoom,onChange:(e,t)=>t&&p(t),children:rs.map(e=>V.jsx(ie,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),V.jsx(l,{"aria-label":a.camera.close,onClick:o,children:V.jsx(te,{})})]})]}),V.jsx(ce,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:V.jsx(se,{children:D?b===`sameSide`?`${a.camera.sameSide} ${O}`:b===`shownSide`?a.camera.shownSide:b?a.camera.otherSide(a.holdColours[C]):O:a.camera[u]})}),V.jsxs(lt,{children:[V.jsx(`video`,{ref:s,muted:!0,playsInline:!0,hidden:!D,style:{transform:`scale(${m})`}}),V.jsx(`canvas`,{ref:c,width:ts(t),height:ts(t),hidden:!0}),D&&V.jsx(en,{side:h(t)?C:null,children:V.jsx(ut,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${t}, 1fr)`},children:w.map(e=>V.jsx(`span`,{children:y[e]&&V.jsx(`i`,{style:_(y[e])})},e))})})]}),V.jsxs(U,{"data-hand":f,dir:`ltr`,children:[V.jsx(P,{variant:`contained`,size:`large`,startIcon:V.jsx(rt,{}),disabled:!D,onClick:T,children:b?a.camera.takeAnyway:a.camera.take}),V.jsx(l,{"aria-label":a.camera.otherHand,title:a.camera.otherHand,onClick:so,children:V.jsx(at,{})}),V.jsx(P,{disabled:g.length===0,onClick:E,children:a.camera.previous})]}),V.jsxs(r,{variant:`body2`,color:`text.secondary`,children:[h(t)&&a.camera.edges,!h(t)&&g.length>0&&a.camera.anyOrder,` `,g.length===0&&`${a.camera.fit} ${a.camera.private}`,V.jsx(`span`,{children:a.camera.shiny})]})]})},ss=({isOpen:e,...t})=>V.jsx(oe,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:V.jsx(os,{...t})}),cs=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],ls=(e,t,n)=>n===0?e:ls(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),us=e=>cs.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:ls(S(e,t),e,r)}))),ds=k.indexOf(`F`),ec=[...`RUDLB`].map(e=>k.indexOf(e)),tc=3,nc=(e,t,n)=>{let r=[],i=e[ds][0].map(()=>null),a=k.map(()=>i);a[ds]=e[ds][0];let o=(s,c,l,u)=>{if(s===ec.length){let e=a.flat();r.push({stickers:e,numWrong:N(e,t),numMoved:u,numHolds:cn(l)});return}let d=ec[s];for(let r of c)e[r].forEach((e,i)=>{a[d]=e,T(a.flat(),t)>n||o(s+1,c.filter(e=>e!==r),[...l,i],u+(r===d?0:1))});a[d]=i};return o(0,ec,[0],0),r},rc=(e,t)=>{let n=nn(e).map(an),r=t>2?tc:0;for(let e=0;e<=r;e++){let[r]=nc(n,t,e).filter(({numWrong:e})=>e<=ln(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},ic=(e,t)=>{let n=un(e,t),r=k.every(n=>S(t,n).every(t=>e[t]));if(h(t)||!r)return n;let i=n?.stickers??e;if(!b(i,t))return n;let a=rc(e,t);return a&&(a.numWrong<N(i,t)||!b(a.stickers,t))?{stickers:a.stickers,sides:[],isMoved:!0}:n},ac=(e,t,n,r)=>{let i=us(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=un(s,r);return c&&!b(c.stickers,r)?c.stickers:s},oc=d.div`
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

  ${v} {
    align-self: center;
    /* Beside everything else, down to the buttons. */
    grid-row: 1 / 5;
    padding-top: 0.25rem;
  }
`,sc=.87,cc=.42,lc=[0,1],uc={top:{start:[0,-2*cc],row:[sc,cc],column:[-.87,cc]},before:{start:[-.87,-.42],row:[sc,cc],column:lc},next:{start:[0,0],row:[sc,-.42],column:lc}},dc=`#16181c`,el=.09,tl=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),nl=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=tl(uc[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return V.jsxs(V.Fragment,{children:[V.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:dc,stroke:dc}),e.map((e,t)=>{let[i,o]=[el,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=_(n[e]);return V.jsxs(`g`,{children:[V.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),V.jsx(O,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&V.jsxs(`g`,{"data-number":!0,children:[V.jsx(`circle`,{cx:o,cy:s,r:.17}),V.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},rl=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>V.jsx(oc,{dir:`ltr`,children:us(t).map(o=>{let[{face:s}]=o;return V.jsxs(`figure`,{children:[V.jsx(`figcaption`,{dir:`auto`,style:h(t)?_(s):null,children:h(t)?a.onTop[s]:a.sides[s]}),V.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:o.map(({face:o,place:s,spots:c})=>V.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":a.sides[o],"data-chosen":o in n,"data-moved":r&&o in n,onClick:()=>i(o),onKeyDown:({key:e})=>e===`Enter`&&i(o),children:V.jsx(nl,{spots:c,place:s,stickers:e,cubeSize:t,number:n[o]})},o))})]},s)})}),$=[...`FRBLUD`],il={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},al=(e,t,n)=>S(t,n).every(t=>e[t]),ol=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>V.jsx(L,{dir:`ltr`,children:V.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":a.allSides,children:$.map(o=>{let[s,c]=il[o],l=3/t;return V.jsxs(`g`,{role:`button`,"aria-label":a.sides[o],"data-current":n.includes(o),onClick:()=>i(o),children:[S(t,o).map((n,i)=>V.jsxs(H.Fragment,{children:[V.jsx(`rect`,{x:s+.15+i%t*l*.9,y:c+.15+Math.floor(i/t)*l*.9,width:.8*l,height:.8*l,rx:.15,"data-wrong":r.includes(n),fill:_(e[n]).background}),V.jsx(O,{letter:e[n],x:s+.15+(i%t*.9+.4)*l,y:c+.15+(Math.floor(i/t)*.9+.4)*l,size:.8*l})]},n)),V.jsx(`rect`,{"data-frame":!0,x:s,y:c,width:2.9,height:2.9,rx:.3})]},o)})})}),sl=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?a.problems.tooMany(a.colours[t],n,r):a.problems[e],cl=({stickers:t,cubeSize:n,onSolve:o})=>{let[s,c]=H.useState($[0]),[l,u]=H.useState(null),[d,f]=H.useState(null),[ee,p]=H.useState(!1),[te,g]=H.useState(!1),[_,v]=H.useState(!1),[y,re]=H.useState(!1),[x,w]=H.useState(!1),[T,ie]=H.useState([]),[E,O]=H.useState(!1),[k,M]=H.useState(null),N=h(n),ae=S(n,s),F=l??ae.find(e=>!t[e])??null,oe=d?.spots??[],I=ee?d:null,L=$.every(e=>al(t,n,e)),R=$.indexOf(s),z=e=>{c(e),u(null),p(!1),re(!1),w(!1),ie([]),O(!1),M(null)},B=()=>{z($[0]),f(null),re(!0)},at=e=>{j(e.stickers),B(),ie($.filter(t=>e.sides.includes(t))),O(!!e.isMoved)},ot=()=>{B(),M({numbers:{}})},st=e=>{let[r]=Object.keys(k.numbers);r?r===e?M({numbers:{}}):(j(ac(t,r,e,n)),M({numbers:{[e]:1,[r]:2},isDone:!0})):M({numbers:{[e]:1}})},ct=k!==null&&!k.isDone,U=k?.numbers??{},lt=ct?st:z;return V.jsxs(V.Fragment,{children:[lo()&&V.jsxs(tt,{children:[V.jsx(P,{variant:`outlined`,startIcon:V.jsx(rt,{}),onClick:()=>v(!0),children:a.camera.open}),V.jsx(ss,{isOpen:_,order:$,cubeSize:n,onSee:e=>{j(e),f(null)},onDone:()=>{v(!1);let t=ic(e().stickers[n],n);t?at(t):(B(),w(!0))},onClose:()=>v(!1)})]}),V.jsx(ol,{stickers:t,cubeSize:n,sides:y?Object.keys(U):[s],wrongSpots:oe,onSelect:lt}),V.jsxs(ue,{"data-wrong":!!I,"aria-live":`polite`,children:[V.jsx(r,{variant:`subtitle1`,component:`h2`,children:I?a.problems.title:k?a.swap.title:E?a.moved.title:T.length>0?a.turned.title:x?a.camera.doneTitle:y?a.compare.title:a.sideTitle(R+1,a.sides[s])}),V.jsx(ce,{children:V.jsx(se,{children:(()=>{if(I)return sl(I);if(k?.isDone)return a.swap.done;if(k)return Object.keys(U).length>0?a.swap.second:a.swap.first;if(E)return`${a.moved.text} ${a.compare.text}`;if(T.length>0){let e=N?a.holdColours:a.sides,t=T.map(t=>e[t]).join(a.comma);return`${a.turned[N?`normal`:`mini`](t)} ${a.compare.text}`}return x?`${a.compare.text} ${a.camera.done}`:y?a.compare.text:a.howToHold[N?`normal`:`mini`][s]})()})})]}),y?V.jsx(rl,{stickers:t,cubeSize:n,numbers:U,hasSwapped:k?.isDone,onSelect:lt}):V.jsxs(V.Fragment,{children:[V.jsxs(le,{children:[V.jsx(en,{side:N?s:null,children:V.jsx(de,{stickers:t,cubeSize:n,side:s,spots:ae,spot:F,wrongSpots:oe,onChoose:u})}),V.jsxs(P,{disabled:!al(t,n,s),onClick:()=>{j(on(t,s)),u(null),f(null)},children:[V.jsx(it,{}),a.turnSide]})]}),V.jsx(nt,{getNumLeft:e=>C(n)-ne(t,e),onPaint:e=>{F!==null&&(D(F,e),u(null),f(null))}})]}),V.jsx(et,{children:V.jsxs(i,{"data-spread":`true`,children:[V.jsx(P,{onClick:()=>{window.confirm(a.confirmClear)&&(m(),f(null),z($[0]))},children:a.clear}),L&&!y&&V.jsx(P,{onClick:B,children:a.compare.button}),L&&y&&!N&&V.jsx(P,{onClick:ct?B:ot,children:ct?a.swap.cancel:a.swap.button}),L?V.jsx(P,{variant:`contained`,disabled:te,onClick:async()=>{let e=b(t,n),r=e&&ic(t,n);if(r&&!b(r.stickers,n))at(r);else if(f(e),e)e.spots.length>0&&z(A(e.spots[0],n)),p(!0);else{g(!0);try{await o()}catch(e){console.error(`Failed to solve this cube:`,e),f({id:`failed`,spots:[]}),p(!0)}g(!1)}},children:te?a.solving:a.solve}):V.jsx(P,{variant:al(t,n,s)?`contained`:`outlined`,onClick:()=>{let e=[...$.slice(R+1),...$.slice(0,R)];z(e.find(e=>!al(t,n,e))??e[0])},children:a.nextSide})]})})]})},ll=({onBack:t,onOpenSolution:r})=>{let{cubeSize:i,stickers:a}=H.useSyncExternalStore(w,e);return H.useEffect(()=>{i===5&&B()},[i]),V.jsxs(n,{children:[V.jsx(I,{title:f.screens.own.title,onBack:t}),V.jsxs(z,{children:[V.jsx(R,{children:V.jsx(o,{sizes:p,value:i,onChange:ee})}),V.jsx(cl,{stickers:a[i],cubeSize:i,onSolve:async()=>{M(await u(a[i],i)),r(i)}},i)]})]})};export{ll as default};