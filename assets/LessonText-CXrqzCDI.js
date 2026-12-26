import{$i as e,Bt as t,Cr as n,Qi as r,mr as i,nt as a,v as o,wr as s,xs as c,ys as l}from"./index-zRN9uOb9.js";var u=c(l(),1),d=e.span`
  &[data-colour] {
    ${o}
    color: var(--part);
  }
`,f=e.b`
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  width: 1.55em;
  height: 1.55em;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: #16202c;
  color: #ffffff;
  font-size: 0.9em;
  line-height: 1;
`,p=e.span`
  white-space: nowrap;
`,m=e.div`
  line-height: 1.5;

  p {
    margin: 0 0 0.5rem;
  }

  strong {
    color: var(--text);
    font-weight: 700;
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-underline-offset: 0.2em;
  }

  /* Lighter than on the cube, to be easy to read. */
  [data-colour="white"] {
    color: #fff;
  }
  [data-colour="yellow"] {
    color: #ffeb3b;
  }
  [data-colour="green"] {
    color: #4cd06a;
  }
  [data-colour="blue"] {
    color: #6ea8ff;
  }
  [data-colour="orange"] {
    color: #ffa033;
  }
  [data-colour="red"] {
    color: #ff6b5e;
  }

  /* The same as in src/signs/shapes.js. A screen reader already says the colour. */
  [data-signs="true"] & {
    [data-colour="white"]::before {
      content: "○\\00a0" / "";
    }
    [data-colour="yellow"]::before {
      content: "●\\00a0" / "";
    }
    [data-colour="green"]::before {
      content: "▲\\00a0" / "";
    }
    [data-colour="blue"]::before {
      content: "■\\00a0" / "";
    }
    [data-colour="orange"]::before {
      content: "✚\\00a0" / "";
    }
    [data-colour="red"]::before {
      content: "★\\00a0" / "";
    }
  }

  /* On a light background, they look like the stickers. */
  [data-theme="light"] & [data-colour]:where(:not(code *)) {
    padding: 0 0.25em;
    border-radius: 0.25em;
    color: #ffffff;
  }
  [data-theme="light"] & [data-colour="white"] {
    background: #ffffff;
    box-shadow: 0 0 0 1px var(--line);
    color: #16202c;
  }
  [data-theme="light"] & [data-colour="yellow"] {
    background: #ffe500;
    color: #16202c;
  }
  [data-theme="light"] & [data-colour="green"] {
    background: #0a7d27;
  }
  [data-theme="light"] & [data-colour="blue"] {
    background: #1450d8;
  }
  [data-theme="light"] & [data-colour="orange"] {
    background: #ff9a1f;
    color: #16202c;
  }
  [data-theme="light"] & [data-colour="red"] {
    background: #d01f1f;
  }

  code {
    background: var(--soft);
    border-radius: 0.25rem;
    padding: 0.1rem 0.3rem;
    font-size: 1.05em;
    /* Only breaks if it is longer than a whole line. */
    display: inline-block;
    max-width: 100%;
    box-sizing: border-box;
  }
`,h=e.div`
  border-left: 3px solid var(--accent);
  padding: 0.25rem 0.75rem;
  min-height: 3rem;
  align-self: stretch;

  &[data-status="right"] {
    border-color: var(--good);
  }
  &[data-status="wrong"] {
    border-color: var(--bad);
  }
`,g=e.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.25rem;

  li[data-done="false"] {
    opacity: 0.6;
  }
`,_=r(),v=({children:e})=>{let n=t(e);return n.every(({notations:e})=>e.length===1)?a(e):n.map(({start:e,notations:t,times:r,colour:i},o)=>{let s=a(t.join(` `)),c=t.length>1&&n.length>1;return _.jsxs(u.Fragment,{children:[o>0&&` `,_.jsx(d,{"data-colour":i,children:c?`(${s})`:s}),r>1&&`×${r}`]},e)})},y=/^[\u00a0\u202f]?[.,:;!?)،؛؟]/,b=e=>e?.text.match(y)?.[0]??``,x=({parts:e})=>e.map(({text:t,isMoves:n,isLetter:r,colour:i,isKeyWord:a},o)=>n?_.jsx(`code`,{dir:`ltr`,children:_.jsx(v,{children:t})},o):r?_.jsxs(p,{children:[_.jsx(f,{children:t}),b(e[o+1])]},o):i?_.jsx(`b`,{"data-colour":i,children:t},o):a?_.jsx(`strong`,{children:t},o):e[o-1]?.isLetter?t.slice(b({text:t}).length):t),S=({children:e})=>_.jsx(x,{parts:s(e,i)}),C=({texts:e})=>n(e,i).map((e,t)=>_.jsx(`p`,{children:_.jsx(x,{parts:e})},t));export{g as a,h as i,S as n,m as r,C as t};