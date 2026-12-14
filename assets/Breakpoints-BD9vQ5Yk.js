import{u as d,j as e,M as o,C as l}from"./iframe-C5slMvqt.js";import{Indicator as t}from"./Breakpoints.stories-BmFPfFk9.js";import{T as p,$ as h,a as c,b as j,c as r,d as s}from"./index-2kaBzb0V.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DE66qjlL.js";import"./clsx-B-dksMZM.js";import"./responsiveClasses-CaDhpJgV.js";import"./Stack-NY8j-k4G.js";import"./Button-BlIHSlwT.js";import"./useFocusRing-DXl4YgA4.js";import"./Hidden-N1riHA6m.js";import"./usePress-Cs9f5KjK.js";import"./RSPContexts-DagW6J8U.js";import"./Collection-D1Q_vrGZ.js";import"./DragAndDrop-B9mNesw8.js";import"./getScrollParent-nN1e6RtA.js";import"./keyboard-CQhEH_yi.js";import"./context-C5lsT70f.js";import"./SelectionManager-B5Md_ocP.js";import"./useEvent-B4t32Dz-.js";import"./FocusScope-DDfELBy_.js";import"./useControlledState-Dm4HfmIe.js";import"./SelectionIndicator-tTGGdAym.js";import"./useLocalizedStringFormatter-Du0dt6ol.js";import"./VisuallyHidden-B-IASGEw.js";import"./composeClassName-szFYzNG4.js";function x(i){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...d(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Foundations/Breakpoints",summary:"レスポンシブデザインのブレークポイント定義"}),`
`,e.jsx(n.h1,{id:"breakpoints",children:"Breakpoints"}),`
`,e.jsx(n.p,{children:"wip-ui のレスポンシブ対応は 7 段階のブレークポイントで構成されています。"}),`
`,e.jsx(n.p,{children:"ブラウザのウィンドウ幅を変更すると、アクティブなブレークポイントがリアルタイムで切り替わります。"}),`
`,e.jsx(l,{of:t,sourceState:"none"}),`
`,e.jsxs(p,{"aria-label":"ブレークポイント一覧",children:[e.jsxs(h,{children:[e.jsx(c,{id:"name",isRowHeader:!0,children:"名前"}),e.jsx(c,{id:"width",children:"幅"}),e.jsx(c,{id:"usage",children:"主な用途"})]}),e.jsxs(j,{children:[e.jsxs(r,{children:[e.jsx(s,{children:e.jsx("code",{children:"xxs"})}),e.jsx(s,{children:"330px〜"}),e.jsx(s,{children:"小型スマートフォン"})]}),e.jsxs(r,{children:[e.jsx(s,{children:e.jsx("code",{children:"xs"})}),e.jsx(s,{children:"480px〜"}),e.jsx(s,{children:"スマートフォン"})]}),e.jsxs(r,{children:[e.jsx(s,{children:e.jsx("code",{children:"s"})}),e.jsx(s,{children:"600px〜"}),e.jsx(s,{children:"大型スマートフォン・小型タブレット"})]}),e.jsxs(r,{children:[e.jsx(s,{children:e.jsx("code",{children:"m"})}),e.jsx(s,{children:"768px〜"}),e.jsx(s,{children:"タブレット"})]}),e.jsxs(r,{children:[e.jsx(s,{children:e.jsx("code",{children:"l"})}),e.jsx(s,{children:"1024px〜"}),e.jsx(s,{children:"小型デスクトップ"})]}),e.jsxs(r,{children:[e.jsx(s,{children:e.jsx("code",{children:"xl"})}),e.jsx(s,{children:"1280px〜"}),e.jsx(s,{children:"デスクトップ"})]}),e.jsxs(r,{children:[e.jsx(s,{children:e.jsx("code",{children:"xxl"})}),e.jsx(s,{children:"1400px〜"}),e.jsx(s,{children:"大型デスクトップ"})]})]})]}),`
`,e.jsx(n.h2,{id:"レスポンシブ-props",children:"レスポンシブ Props"}),`
`,e.jsx(n.p,{children:"多くのコンポーネントの prop がブレークポイントごとの指定に対応しています。単一の値を渡すと全画面幅で適用され、オブジェクトを渡すとブレークポイントごとに切り替わります。"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// 全画面幅で同じ値
<Stack gap="m">...</Stack>

// ブレークポイントごとに切り替え
<Stack gap={{ xxs: 's', m: 'l' }}>...</Stack>
`})}),`
`,e.jsx(n.h2,{id:"responsive-型",children:"Responsive 型"}),`
`,e.jsxs(n.p,{children:["レスポンシブ対応の prop は ",e.jsx(n.code,{children:"Responsive<T>"})," 型で定義されています。"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`type Responsive<T> = T | {
  xxs?: T
  xs?: T
  s?: T
  m?: T
  l?: T
  xl?: T
  xxl?: T
}
`})}),`
`,e.jsx(n.p,{children:"指定したブレークポイント以上の画面幅で値が適用されます。未指定のブレークポイントは、より小さいブレークポイントの値を継承します。"})]})}function P(i={}){const{wrapper:n}={...d(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(x,{...i})}):x(i)}export{P as default};
