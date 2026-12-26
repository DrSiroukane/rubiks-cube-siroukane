import{An as e,Ar as t,Cn as n,En as r,F as i,Fn as a,Gr as o,I as s,Ii as c,In as l,Ln as u,Mi as d,Mn as f,Nn as p,On as ee,Pn as m,Sn as h,Tn as g,V as _,Vn as v,Xi as y,Yi as b,Zr as x,_n as S,as as C,ei as te,ft as w,gn as T,hn as E,ht as D,jn as O,jr as k,k as A,kn as ne,pr as j,rs as re,sr as M,ss as N,ti as P,vn as ie,wn as F,xn as ae,yn as oe,zn as I}from"./index-dxKk_u39.js";import{n as se,r as ce}from"./LessonText-D8pCRn9A.js";import{t as L}from"./TopBar-CKWWtrKU.js";import{a as R,c as le,i as ue,l as z,n as de,o as et,r as tt,s as B,t as nt,u as rt}from"./SideEditor-CjoM52Og.js";var V=b(),it=c([V.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.2`},`0`),V.jsx(`path`,{d:`M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5`},`1`)],`PhotoCamera`),at=c(V.jsx(`path`,{d:`M15.55 5.55 11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10zM19.93 11c-.17-1.39-.72-2.73-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03m3.89-2.42 1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48`}),`RotateRight`),ot=c(V.jsx(`path`,{d:`M6.99 11 3 15l3.99 4v-3H14v-2H6.99zM21 9l-3.99-4v3H10v2h7.01v3z`}),`SwapHoriz`),H=N(C(),1),st=.76,U=100*st,ct=y.div`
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
`,lt=y.div`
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
`,ut=y.div`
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
    grid-template: ${12}% ${U}% ${12}% / ${12}% ${U}% ${12}%;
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
`,dt=y.div`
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
`,en=y.div`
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
`,tn=({side:e,children:t})=>{let{top:n,...r}=e?m(e):{};return V.jsxs(en,{dir:`ltr`,children:[t,e&&V.jsx(`b`,{"data-at":`top`,dir:`auto`,style:D(n),children:j.onTop[n]}),Object.entries(r).map(([e,t])=>V.jsx(`i`,{"data-at":e,style:D(t)},e))]})},nn=[0,1,2,3],rn=e=>{let t=e.length/r.length;return r.map((n,r)=>e.slice(r*t,(r+1)*t))},an=(e,t=1)=>{if(t===0)return e;let n=Math.sqrt(e.length);return an(e.map((t,r)=>{let i=Math.floor(r/n);return e[n*(n-1-r%n)+i]}),t-1)},on=e=>nn.map(t=>an(e,t)),sn=(e,t)=>rn(e).flatMap((e,n)=>r[n]===t?an(e):e),cn=r.reduce(e=>e.flatMap(e=>nn.map(t=>[...e,t])),[[]]),ln=e=>e.every(e=>e===0)?0:new Set(e).size,un=e=>e>3?10:4,dn=(t,n)=>{if(!r.every(e=>l(n,e).every(e=>t[e])))return null;let i=rn(t).map(on),a=e=>O(e.all,n)===null,o=cn.map(t=>{let r=t.flatMap((e,t)=>i[t][e]);return{all:r,numWrong:e(r,n),numHolds:ln(t)}}),[s]=o;if(a(s))return null;let c=Math.min(...o.map(({numWrong:e})=>e));if(c>un(n))return null;let u=o.filter(({numWrong:e})=>e===c).sort((e,t)=>e.numHolds-t.numHolds),d=u.find(a)??u[0],f=r.filter(e=>l(n,e).some(e=>d.all[e]!==t[e]));return f.length===0?null:{stickers:d.all,sides:f}},W={U:[240,215,30],D:[235,235,235],F:[20,150,65],B:[20,75,180],R:[250,115,20],L:[190,25,35]},er={F:[108,196,32],B:[54,158,212]},G=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},tr=.04,nr=.004,K=e=>{let t=e.map(G),n=tr*Math.max(...t,nr),[r,i,a]=t.map(e=>Math.log(e+n));return[r-i,a-i]},q=e=>Math.log(e.map(G).reduce((e,t)=>e+t,0)/3+tr),rr=e=>Object.fromEntries(g.map(t=>[t,K(e[t])])),J=rr(W),ir=[{...W,...er},{...W,F:er.F},{...W,B:er.B}].map(rr),ar=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length/2;return(t[Math.floor(n)]+t[Math.ceil(n)-1])/2},Y=e=>e.reduce((e,t)=>e+t,0),X=e=>Y(e)/e.length,or=(e,t)=>[0,1].map(n=>t(e.map(e=>e[n]))),sr=(e,t)=>e.map((e,n)=>e-t[n]),cr=(e,t)=>e.map((e,n)=>e+t[n]),Z=(e,t)=>{let[n,r]=sr(e,t);return n*n+r*r},lr=(e,t)=>e.filter(e=>I(Number(e),t)),ur=.15,dr=(e,t,n)=>{if(!u(n))return()=>0;let r=p(t,n),i=f(n,r);if(!e[i])return()=>0;let a=q(e[t])-q(e[i]);return e=>{let t=q(W[e])-q(W[r]);return ur*(a-t)**2}},ei=(e,t,n=()=>0)=>{let r=r=>Z(e,t[r])+n(r);return g.reduce((e,t)=>r(t)<r(e)?t:e)},ti=(e,t)=>e.length===g.length*a(t),ni=(e,t=J)=>Object.fromEntries(g.map(n=>[n,cr(t[n],e)])),ri=Array.from({length:18},(e,t)=>{let n=(t-4)/15;return[n,n>0?-1.8*n:-.6*n]}),ii=.6,ai=3,oi=(e,t,n)=>{let r=Object.keys(e);if(ti(r,n))return ni(sr(or(Object.values(e),X),or(Object.values(J),X)));let i=lr(r,n),a=a=>Y(r.map(r=>{let o=n=>Z(e[r],a[n])+t[r](n);return i.includes(r)?ai*o(p(r,n)):Math.min(...g.map(o))})),o=(e,t)=>ri.map(t=>ni(t,e)).map(e=>({known:e,cost:a(e)+t}));return o(J,0).concat(ir.flatMap(e=>o(e,ii))).reduce((e,t)=>t.cost<e.cost?t:e).known},si=(e,t,n)=>{let r=Object.keys(e),i=lr(r,n),o=(r,a)=>i.includes(r)&&p(r,n)!==a?1/0:Z(e[r],t[a]),s=Object.fromEntries(g.map(e=>[e,a(n)])),c={};for(let e of i)c[e]=p(e,n),s[c[e]]--;r.flatMap(e=>g.map(t=>({spot:e,colour:t}))).map(e=>({...e,cost:o(e.spot,e.colour)})).sort((e,t)=>e.cost-t.cost).forEach(({spot:e,colour:t})=>{c[e]||s[t]===0||(c[e]=t,s[t]--)});let l=(e,t)=>{let n={gain:-1/0};for(let i of r){if(c[i]!==e)continue;let r=o(i,e)-o(i,t);r>n.gain&&(n={gain:r,spot:i,to:t})}return n},u=()=>{for(let e of g)for(let t of g){if(e===t)continue;let n=[l(e,t),l(t,e)],r=g.filter(n=>![e,t].includes(n)).map(r=>[n[0],l(t,r),l(r,e)]).concat([n]).find(e=>e.reduce((e,{gain:t})=>e+t,0)>1e-9);if(r)return r}return null};for(let e=u();e;e=u())e.forEach(({spot:e,to:t})=>c[e]=t);return c},ci=4,li=(e,t)=>{let n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,K(t)])),r=Object.keys(n),i=Object.fromEntries(r.map(n=>[n,dr(e,n,t)])),a=oi(n,i,t),o=ti(r,t),s={};for(let e=0;e<(o?ci:1);e++)s=o?si(n,a,t):Object.fromEntries(r.map(e=>[e,ei(n[e],a,i[e])])),a=Object.fromEntries(g.map(e=>{let t=r.filter(t=>s[t]===e);return t.length>0?[e,or(t.map(e=>n[e]),ar)]:[e,a[e]]}));for(let e of lr(r,t))s[e]=p(e,t);return s},ui=`URL`,di=(e,t)=>{let n=K(e),[r]=ir;if(ei(n,r)===t)return!1;let i=ei(n,J);return i===t||ui.includes(i)&&ui.includes(t)?!1:![i,t].includes(`D`)},ea=20,ta=(e,t)=>{let[n,r]=[e,t].map(e=>Object.values(e).flat());return X(n.map((e,t)=>Math.abs(e-r[t])))<ea},na=.15,ra=(e,t)=>{let[n,...r]=[e,...t].map(e=>Object.values(e).map(K));return r.some(e=>on(e).some(e=>X(e.map((e,t)=>Z(e,n[t])))<na))},ia=.4,aa=.25,oa=.5,sa=.6,ca=[.05,.2],la=[.85,1],ua=({data:e,width:t},n,r,i,a)=>{let o=(1-a)/2*i,s=[];for(let a=Math.round(r+o);a<Math.round(r+i-o);a++)for(let r=Math.round(n+o);r<Math.round(n+i-o);r++){let n=4*(a*t+r);s.push([e[n],e[n+1],e[n+2]])}return s.sort((e,t)=>Y(e)-Y(t))},Q=(e,[t,n])=>{let r=e.slice(Math.floor(t*e.length),Math.ceil(n*e.length));return[0,1,2].map(e=>X(r.map(t=>t[e])))},da=200,eo=245,to=e=>{let t=Q(e,ca),n=Q(e,la),r=n.map((e,n)=>e>eo?1:G(e)-G(t[n]));return Math.max(...n)>da&&Z(K(t),K(n))>.09&&Math.min(...r)>.1*Math.max(...r)},no=(e,t,n,r)=>{let i=i=>ua(e,t,n,r,i);return to(i(oa))?Q(i(sa),ca):Q(i(ia),[aa,.75])},ro=(e,t,n)=>{let r=e.width/t;return Object.fromEntries(l(t,n).map((n,i)=>[n,no(e,i%t*r,Math.floor(i/t)*r,r)]))},{get:io,save:ao,subscribe:oo}=re(`rubiks-cube-hand`,{hand:`right`},({hand:e})=>({hand:e===`left`?`left`:`right`})),so=()=>io().hand,co=()=>ao({hand:so()===`left`?`right`:`left`}),lo=oo,uo=()=>typeof navigator.mediaDevices?.getUserMedia==`function`,es=[`NotAllowedError`,`SecurityError`],ts=e=>{let[t,n]=H.useState(`waiting`),[r,i]=H.useState(!1);return H.useEffect(()=>{let t=null,r=!0,a=()=>t?.getTracks().forEach(e=>e.stop());return(async()=>{try{if(t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}},audio:!1}),!r)return a();if(e.current.srcObject=t,await e.current.play(),!r)return;let[o]=t.getTracks();i(o.getSettings?.().facingMode===`environment`),n(`on`)}catch(e){if(!r)return;console.warn(`No camera:`,e),a(),n(es.includes(e.name)?`refused`:`failed`)}})(),()=>{r=!1,a()}},[e]),{state:t,isBack:r}},ns=e=>32*Math.max(3,e),rs=250,is=[1,2],as=(e,t,n)=>{let{videoWidth:r,videoHeight:i}=e;if(!r||!i)return null;let a=st*Math.min(r,i)/n,{width:o}=t,s=t.getContext(`2d`,{willReadFrequently:!0});return s.drawImage(e,(r-a)/2,(i-a)/2,a,a,0,0,o,o),s.getImageData(0,0,o,o)},os=(e,t,n,r)=>{if(t.length>0&&ta(e,t.at(-1)))return`sameSide`;let i=f(n,r);return i===null?ra(e,t)?`shownSide`:null:di(e[i],r)?`otherSide`:null},ss=({order:e,cubeSize:n,onSee:r,onDone:i,onClose:a})=>{let o=H.useRef(null),s=H.useRef(null),{state:c,isBack:f}=ts(o),p=H.useSyncExternalStore(lo,so),[ee,m]=H.useState(null),h=ee??(f?2:1),[g,_]=H.useState([]),[v,y]=H.useState({}),[b,S]=H.useState(null),C=e[g.length],w=C?l(n,C):[];H.useEffect(()=>{if(c!==`on`||!C)return;let e=setInterval(()=>{let e=as(o.current,s.current,h);if(!e)return;let t=ro(e,n,C);y(li(Object.assign({},...g,t),n)),os(t,g,n,C)||S(null)},rs);return()=>clearInterval(e)},[c,n,C,g,h]);let T=()=>{let t=as(o.current,s.current,h);if(!t)return;let a=ro(t,n,C),c=os(a,g,n,C);if(!b&&c){S(c);return}S(null);let l=[...g,a];r(li(Object.assign({},...l),n)),l.length===e.length?i():_(l)},E=()=>{S(null),_(g.slice(0,-1))},O=c===`on`,A=j.howToHold[u(n)?`normal`:`mini`][C];return V.jsxs(ct,{children:[V.jsxs(`header`,{children:[V.jsx(te,{variant:`h6`,component:`h2`,children:j.sideTitle(g.length+1,j.sides[C])}),V.jsxs(`div`,{children:[O&&V.jsx(t,{exclusive:!0,size:`small`,color:`primary`,value:h,"aria-label":j.camera.zoom,onChange:(e,t)=>t&&m(t),children:is.map(e=>V.jsx(k,{value:e,sx:{minWidth:44,minHeight:40,textTransform:`none`},children:`${e}x`},e))}),V.jsx(P,{"aria-label":j.camera.close,onClick:a,children:V.jsx(d,{})})]})]}),V.jsx(ce,{as:`p`,"data-doubtful":!!b,"aria-live":`polite`,children:V.jsx(se,{children:O?b===`sameSide`?`${j.camera.sameSide} ${A}`:b===`shownSide`?j.camera.shownSide:b?j.camera.otherSide(j.holdColours[C]):A:j.camera[c]})}),V.jsxs(ut,{children:[V.jsx(`video`,{ref:o,muted:!0,playsInline:!0,hidden:!O,style:{transform:`scale(${h})`}}),V.jsx(`canvas`,{ref:s,width:ns(n),height:ns(n),hidden:!0}),O&&V.jsx(tn,{side:u(n)?C:null,children:V.jsx(dt,{"aria-hidden":`true`,style:{gridTemplateColumns:`repeat(${n}, 1fr)`},children:w.map(e=>V.jsx(`span`,{children:v[e]&&V.jsx(`i`,{style:D(v[e])})},e))})})]}),V.jsxs(lt,{"data-hand":p,dir:`ltr`,children:[V.jsx(x,{variant:`contained`,size:`large`,startIcon:V.jsx(it,{}),disabled:!O,onClick:T,children:b?j.camera.takeAnyway:j.camera.take}),V.jsx(P,{"aria-label":j.camera.otherHand,title:j.camera.otherHand,onClick:co,children:V.jsx(ot,{})}),V.jsx(x,{disabled:g.length===0,onClick:E,children:j.camera.previous})]}),V.jsxs(te,{variant:`body2`,color:`text.secondary`,children:[u(n)&&j.camera.edges,!u(n)&&g.length>0&&j.camera.anyOrder,` `,g.length===0&&`${j.camera.fit} ${j.camera.private}`,V.jsx(`span`,{children:j.camera.shiny})]})]})},cs=({isOpen:e,...t})=>V.jsx(o,{fullScreen:!0,open:e,slotProps:{paper:{sx:{background:`var(--screen)`}}},onClose:t.onClose,children:V.jsx(ss,{...t})}),ls=[[{face:`U`,place:`top`,quarters:0},{face:`F`,place:`before`,quarters:0},{face:`R`,place:`next`,quarters:0}],[{face:`D`,place:`top`,quarters:3},{face:`L`,place:`before`,quarters:2},{face:`B`,place:`next`,quarters:2}]],us=(e,t,n)=>n===0?e:us(e.map((n,r)=>{let i=Math.floor(r/t);return e[t*(t-1-r%t)+i]}),t,n-1),ds=e=>ls.map(t=>t.map(({face:t,place:n,quarters:r})=>({face:t,place:n,spots:us(l(e,t),e,r)}))),ec=r.indexOf(`F`),tc=[...`RUDLB`].map(e=>r.indexOf(e)),nc=3,rc=(t,n,i)=>{let a=[],o=t[ec][0].map(()=>null),s=r.map(()=>o);s[ec]=t[ec][0];let c=(r,l,u,d)=>{if(r===tc.length){let t=s.flat();a.push({stickers:t,numWrong:e(t,n),numMoved:d,numHolds:ln(u)});return}let f=tc[r];for(let e of l)t[e].forEach((t,a)=>{s[f]=t,ne(s.flat(),n)>i||c(r+1,l.filter(t=>t!==e),[...u,a],d+(e===f?0:1))});s[f]=o};return c(0,tc,[0],0),a},ic=(e,t)=>{let n=rn(e).map(on),r=t>2?nc:0;for(let e=0;e<=r;e++){let[r]=rc(n,t,e).filter(({numWrong:e})=>e<=un(t)).sort((e,t)=>e.numWrong-t.numWrong||e.numMoved-t.numMoved||e.numHolds-t.numHolds);if(r)return r}return null},ac=(t,n)=>{let i=dn(t,n),a=r.every(e=>l(n,e).every(e=>t[e]));if(u(n)||!a)return i;let o=i?.stickers??t;if(!O(o,n))return i;let s=ic(t,n);return s&&(s.numWrong<e(o,n)||!O(s.stickers,n))?{stickers:s.stickers,sides:[],isMoved:!0}:i},oc=(e,t,n,r)=>{let i=ds(r).flat(),[a,o]=[t,n].map(e=>i.find(t=>t.face===e).spots),s=[...e];a.forEach((t,n)=>{s[t]=e[o[n]],s[o[n]]=e[t]});let c=dn(s,r);return c&&!O(c.stickers,r)?c.stickers:s},sc=y.div`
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
`,cc=.87,lc=.42,uc=[0,1],dc={top:{start:[0,-2*lc],row:[cc,lc],column:[-.87,lc]},before:{start:[-.87,-.42],row:[cc,lc],column:uc},next:{start:[0,0],row:[cc,-.42],column:uc}},el=`#16181c`,tl=.09,nl=({start:e,row:t,column:n})=>(r,i)=>e.map((e,a)=>e+r*t[a]+i*n[a]),rl=({spots:e,place:t,stickers:n,cubeSize:r,number:i})=>{let a=nl(dc[t]),[o,s]=a(.5,.5),c=(...e)=>e.map(([e,t])=>a(e,t).join()).join(` `);return V.jsxs(V.Fragment,{children:[V.jsx(`polygon`,{points:c([0,0],[1,0],[1,1],[0,1]),fill:el,stroke:el}),e.map((e,t)=>{let[i,o]=[tl,.91].map(e=>[(t%r+e)/r,(Math.floor(t/r)+e)/r]),[s,l]=a((i[0]+o[0])/2,(i[1]+o[1])/2),{background:u}=D(n[e]);return V.jsxs(`g`,{children:[V.jsx(`polygon`,{"data-colour":n[e],points:c(i,[o[0],i[1]],o,[i[0],o[1]]),fill:u,stroke:u}),V.jsx(w,{letter:n[e],x:s,y:l,size:.7/r})]},e)}),i&&V.jsxs(`g`,{"data-number":!0,children:[V.jsx(`circle`,{cx:o,cy:s,r:.17}),V.jsx(`text`,{x:o,y:s,dy:`0.36em`,children:i})]})]})},il=({stickers:e,cubeSize:t,numbers:n={},hasSwapped:r,onSelect:i})=>V.jsx(sc,{dir:`ltr`,children:ds(t).map(a=>{let[{face:o}]=a;return V.jsxs(`figure`,{children:[V.jsx(`figcaption`,{dir:`auto`,style:u(t)?D(o):null,children:u(t)?j.onTop[o]:j.sides[o]}),V.jsx(`svg`,{viewBox:`-0.9 -0.87 1.8 1.9`,children:a.map(({face:a,place:o,spots:s})=>V.jsx(`g`,{role:`button`,tabIndex:0,"aria-label":j.sides[a],"data-chosen":a in n,"data-moved":r&&a in n,onClick:()=>i(a),onKeyDown:({key:e})=>e===`Enter`&&i(a),children:V.jsx(rl,{spots:s,place:o,stickers:e,cubeSize:t,number:n[a]})},a))})]},o)})}),$=[...`FRBLUD`],al={U:[3,0],L:[0,3],F:[3,3],R:[6,3],B:[9,3],D:[3,6]},ol=(e,t,n)=>l(t,n).every(t=>e[t]),sl=({stickers:e,cubeSize:t,sides:n,wrongSpots:r,onSelect:i})=>V.jsx(R,{dir:`ltr`,children:V.jsx(`svg`,{viewBox:`-0.2 -0.2 12.4 9.4`,role:`group`,"aria-label":j.allSides,children:$.map(a=>{let[o,s]=al[a],c=3/t;return V.jsxs(`g`,{role:`button`,"aria-label":j.sides[a],"data-current":n.includes(a),onClick:()=>i(a),children:[l(t,a).map((n,i)=>V.jsxs(H.Fragment,{children:[V.jsx(`rect`,{x:o+.15+i%t*c*.9,y:s+.15+Math.floor(i/t)*c*.9,width:.8*c,height:.8*c,rx:.15,"data-wrong":r.includes(n),fill:D(e[n]).background}),V.jsx(w,{letter:e[n],x:o+.15+(i%t*.9+.4)*c,y:s+.15+(Math.floor(i/t)*.9+.4)*c,size:.8*c})]},n)),V.jsx(`rect`,{"data-frame":!0,x:o,y:s,width:2.9,height:2.9,rx:.3})]},a)})})}),cl=({id:e,colour:t,count:n,needed:r})=>e===`tooMany`?j.problems.tooMany(j.colours[t],n,r):j.problems[e],ll=({stickers:e,cubeSize:t,onSolve:r})=>{let[o,s]=H.useState($[0]),[c,d]=H.useState(null),[f,m]=H.useState(null),[g,_]=H.useState(!1),[v,y]=H.useState(!1),[b,C]=H.useState(!1),[w,T]=H.useState(!1),[E,D]=H.useState(!1),[k,A]=H.useState([]),[ne,re]=H.useState(!1),[M,N]=H.useState(null),P=u(t),ie=l(t,o),F=c??ie.find(t=>!e[t])??null,ae=f?.spots??[],I=g?f:null,L=$.every(n=>ol(e,t,n)),R=$.indexOf(o),z=e=>{s(e),d(null),_(!1),T(!1),D(!1),A([]),re(!1),N(null)},B=()=>{z($[0]),m(null),T(!0)},rt=e=>{n(e.stickers),B(),A($.filter(t=>e.sides.includes(t))),re(!!e.isMoved)},ot=()=>{B(),N({numbers:{}})},st=r=>{let[i]=Object.keys(M.numbers);i?i===r?N({numbers:{}}):(n(oc(e,i,r,t)),N({numbers:{[r]:1,[i]:2},isDone:!0})):N({numbers:{[r]:1}})},U=M!==null&&!M.isDone,ct=M?.numbers??{},lt=U?st:z;return V.jsxs(V.Fragment,{children:[uo()&&V.jsxs(tt,{children:[V.jsx(x,{variant:`outlined`,startIcon:V.jsx(it,{}),onClick:()=>C(!0),children:j.camera.open}),V.jsx(cs,{isOpen:b,order:$,cubeSize:t,onSee:e=>{n(e),m(null)},onDone:()=>{C(!1);let e=ac(oe().stickers[t],t);e?rt(e):(B(),D(!0))},onClose:()=>C(!1)})]}),V.jsx(sl,{stickers:e,cubeSize:t,sides:w?Object.keys(ct):[o],wrongSpots:ae,onSelect:lt}),V.jsxs(ue,{"data-wrong":!!I,"aria-live":`polite`,children:[V.jsx(te,{variant:`subtitle1`,component:`h2`,children:I?j.problems.title:M?j.swap.title:ne?j.moved.title:k.length>0?j.turned.title:E?j.camera.doneTitle:w?j.compare.title:j.sideTitle(R+1,j.sides[o])}),V.jsx(ce,{children:V.jsx(se,{children:(()=>{if(I)return cl(I);if(M?.isDone)return j.swap.done;if(M)return Object.keys(ct).length>0?j.swap.second:j.swap.first;if(ne)return`${j.moved.text} ${j.compare.text}`;if(k.length>0){let e=P?j.holdColours:j.sides,t=k.map(t=>e[t]).join(j.comma);return`${j.turned[P?`normal`:`mini`](t)} ${j.compare.text}`}return E?`${j.compare.text} ${j.camera.done}`:w?j.compare.text:j.howToHold[P?`normal`:`mini`][o]})()})})]}),w?V.jsx(il,{stickers:e,cubeSize:t,numbers:ct,hasSwapped:M?.isDone,onSelect:lt}):V.jsxs(V.Fragment,{children:[V.jsxs(le,{children:[V.jsx(tn,{side:P?o:null,children:V.jsx(de,{stickers:e,cubeSize:t,side:o,spots:ie,spot:F,wrongSpots:ae,onChoose:d})}),V.jsxs(x,{disabled:!ol(e,t,o),onClick:()=>{n(sn(e,o)),d(null),m(null)},children:[V.jsx(at,{}),j.turnSide]})]}),V.jsx(nt,{getNumLeft:n=>a(t)-ee(e,n),onPaint:e=>{F!==null&&(h(F,e),d(null),m(null))}})]}),V.jsx(et,{children:V.jsxs(i,{"data-spread":`true`,children:[V.jsx(x,{onClick:()=>{window.confirm(j.confirmClear)&&(S(),m(null),z($[0]))},children:j.clear}),L&&!w&&V.jsx(x,{onClick:B,children:j.compare.button}),L&&w&&!P&&V.jsx(x,{onClick:U?B:ot,children:U?j.swap.cancel:j.swap.button}),L?V.jsx(x,{variant:`contained`,disabled:v,onClick:async()=>{let n=O(e,t),i=n&&ac(e,t);if(i&&!O(i.stickers,t))rt(i);else if(m(n),n)n.spots.length>0&&z(p(n.spots[0],t)),_(!0);else{y(!0);try{await r()}catch(e){console.error(`Failed to solve this cube:`,e),m({id:`failed`,spots:[]}),_(!0)}y(!1)}},children:v?j.solving:j.solve}):V.jsx(x,{variant:ol(e,t,o)?`contained`:`outlined`,onClick:()=>{let n=[...$.slice(R+1),...$.slice(0,R)];z(n.find(n=>!ol(e,t,n))??n[0])},children:j.nextSide})]})})]})},ul=({onBack:e,onOpenSolution:t})=>{let{cubeSize:n,stickers:r}=H.useSyncExternalStore(F,oe);return H.useEffect(()=>{n===5?rt():v()},[n]),V.jsxs(s,{children:[V.jsx(L,{title:M.screens.own.title,onBack:e}),V.jsxs(B,{children:[V.jsx(z,{children:V.jsx(_,{sizes:E,value:n,onChange:T})}),V.jsx(ll,{stickers:r[n],cubeSize:n,onSolve:async()=>{ae(await ie(r[n],n)),t(n)}},n)]})]})};export{ul as default};