import{Ar as e,Bt as t,D as n,Ft as r,Ht as i,It as a,Jt as o,Lo as s,Lt as c,Nr as l,Nt as u,Oi as d,Pr as f,Pt as p,Wt as m,cr as h,di as g,er as _,fr as v,gr as y,ki as b,or as x,qn as S,xr as C,zo as w,zt as T}from"./index-S35S_k1h.js";import{t as E}from"./TopBar-DgN0T4aX.js";import{c as D,n as O,t as k}from"./SolveButtons-CipnC8LW.js";var A=w(s(),1),j=b.div`
  grid-area: cube;
  min-height: 0;
  overflow-y: auto;

  > div {
    box-sizing: border-box;
    max-width: 44rem;
    margin: 0 auto;
    padding: 0.5rem 1rem 6rem;
    display: grid;
    gap: 1.25rem;
    grid-template:
      "results" auto
      "list" auto
      / minmax(0, 1fr);
  }

  ${h} {
    > div {
      padding: 1.25rem 1.5rem 6rem;
    }
  }

  ${x} {
    > div {
      max-width: 76rem;
      padding-inline: 2rem;
      column-gap: 3rem;
      align-items: start;
      grid-template:
        "results list" auto
        / min(24rem, 36vw) minmax(0, 1fr);
    }

    table {
      position: sticky;
      top: 1.25rem;
    }
  }
`,M=b.div`
  grid-area: list;
  display: grid;
  gap: 1.25rem;

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 500;
  }

  section > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0 1rem;
    margin-bottom: 0.5rem;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr));
    gap: 0.5rem;
  }
`,N=b.button`
  box-sizing: border-box;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.25rem;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  background: none;
  color: inherit;
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;

  &[data-best="true"] {
    border: 2px solid var(--good);
    font-weight: 500;
  }

  &:hover {
    background: var(--soft);
  }

  &:focus-visible {
    outline: 3px solid var(--good);
    outline-offset: 2px;
  }
`,P=b.div`
  padding: 1rem 1rem calc(1.5rem + env(safe-area-inset-bottom));
  display: grid;
  gap: 0.75rem;

  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  h2 {
    font-variant-numeric: tabular-nums;
  }

  /* In line with the words above and below. */
  [role="group"] {
    margin-inline-start: -0.5rem;
  }

  [data-picture] {
    height: clamp(6rem, 22vh, 12rem);
  }

  svg:not(.MuiSvgIcon-root) {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${h} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1rem;
  }
`,F=864e5,I=e=>new Date(e).setHours(0,0,0,0),L=e=>{let t=new Map;for(let n of e){let e=n.date?I(n.date):null;t.has(e)||t.set(e,[]),t.get(e).push(n)}return[...t].map(([e,t])=>({day:e,solves:t.reverse(),best:i(t)})).sort((e,t)=>(t.day??0)-(e.day??0))},R=()=>`${S()}-u-nu-latn`,z=e=>e[0].toUpperCase()+e.slice(1),B=(e,t=Date.now())=>{let n=I(t),r=Math.round((n-e)/F);if(r===0||r===1)return z(new Intl.RelativeTimeFormat(R(),{numeric:`auto`}).format(-r,`day`));let i=new Date(e).getFullYear()===new Date(t).getFullYear();return z(new Intl.DateTimeFormat(R(),{weekday:`long`,day:`numeric`,month:`long`,...!i&&{year:`numeric`}}).format(e))},V=e=>new Intl.DateTimeFormat(R(),{timeStyle:`short`}).format(e),H=d(),U=({solve:n,cubeSize:r,isBest:i,onDelete:a,onShow:s,onClose:c})=>{let u=_.times,d=o(r,n.scramble);return H.jsxs(P,{children:[H.jsxs(`header`,{children:[H.jsxs(`div`,{children:[H.jsx(l,{variant:`h4`,component:`h2`,children:H.jsx(`span`,{dir:`ltr`,children:t(n)})}),i&&H.jsx(l,{color:`success`,children:u.best}),n.date&&H.jsxs(l,{variant:`body2`,color:`text.secondary`,children:[B(n.date),`, `,V(n.date)]})]}),H.jsx(f,{"aria-label":u.close,onClick:c,children:H.jsx(g,{})})]}),H.jsx(k,{solve:n,label:u.correct,onDelete:a}),H.jsx(l,{variant:`body2`,color:`text.secondary`,children:u.penalties}),d?H.jsxs(H.Fragment,{children:[H.jsx(l,{component:`h3`,sx:{fontWeight:500},children:u.mix}),H.jsx(l,{dir:`ltr`,sx:{wordSpacing:`0.3em`},children:n.scramble}),H.jsx(`div`,{"data-picture":!0,children:H.jsx(D,{cubeSize:r,scramble:n.scramble})}),H.jsx(e,{fullWidth:!0,size:`large`,variant:`contained`,sx:{minHeight:48},onClick:s,children:u.show})]}):H.jsx(l,{color:`text.secondary`,children:u.noMix})]})},W=({solve:e,onClose:t,...n})=>{let r=v();return H.jsx(C,{anchor:r?`right`:`bottom`,open:!!e,onClose:t,slotProps:{paper:{role:`dialog`,"aria-label":_.times.solve,sx:r?{width:`26rem`}:{maxWidth:`40rem`,mx:`auto`,borderRadius:`1.5rem 1.5rem 0 0`}}},children:e&&H.jsx(U,{solve:e,onClose:t,...n})})},G=200,K=(e,t)=>{let n=[],r=t;for(let t of e){if(r<=0)break;n.push({...t,shown:t.solves.slice(0,r)}),r-=t.solves.length}return n},q=({day:e,solves:n,shown:r,best:i,onOpen:a})=>H.jsxs(`section`,{children:[H.jsxs(`header`,{children:[H.jsx(`h2`,{children:e===null?_.times.noDate:B(e)}),H.jsx(l,{variant:`body2`,color:`text.secondary`,component:`span`,children:_.summary(n.length,T(i))})]}),H.jsx(`ul`,{children:r.map((e,r)=>H.jsx(`li`,{children:H.jsx(N,{type:`button`,dir:`ltr`,"data-best":n.length>1&&Number.isFinite(i)&&m(e)===i,onClick:()=>a(e),children:t(e)})},n.length-r))})]}),J=({openKey:t=null,onShowMix:o,onBack:s})=>{let d=_.times,f=A.useSyncExternalStore(c,r),h=A.useSyncExternalStore(c,a),[g,v]=A.useState(t),[b,x]=A.useState(G),[S,C]=A.useState(null),w=A.useMemo(()=>L(h),[h]),T=g===null?void 0:h.find(e=>p(e)===g);return H.jsxs(n,{children:[H.jsx(E,{title:d.titleOf(f),onBack:s}),H.jsx(j,{children:H.jsxs(`div`,{children:[H.jsx(O,{solves:h}),H.jsxs(M,{children:[h.length===0&&H.jsx(l,{children:d.empty}),K(w,b).map(e=>H.jsx(q,{...e,onOpen:e=>v(p(e))},e.day)),h.length>b&&H.jsx(e,{variant:`outlined`,sx:{minHeight:44},onClick:()=>x(b+G),children:d.more})]})]})}),H.jsx(W,{solve:T,cubeSize:f,isBest:!!T&&h.length>1&&m(T)<1/0&&m(T)===i(h),onDelete:()=>{let e=u(T);v(null),C(()=>e)},onShow:()=>o(f,T.scramble,g),onClose:()=>v(null)}),H.jsx(y,{open:!!S,autoHideDuration:8e3,onClose:(e,t)=>t!==`clickaway`&&C(null),message:d.deleted,action:H.jsx(e,{onClick:()=>{S(),C(null)},children:d.undo})})]})};export{J as default};