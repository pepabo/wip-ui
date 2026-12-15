import{u as d,j as e,M as o,C as l}from"./iframe-C0zGq5jK.js";import{Indicator as t}from"./Breakpoints.stories-9cE8MbMH.js";import{T as p,$ as h,C as c,a as j,b as r,c as n}from"./index-DK_8tMvw.js";import"./preload-helper-Dp1pzeXC.js";import"./index-u281Babo.js";import"./composeClassName-B5FnVyOf.js";import"./responsiveClasses-CaDhpJgV.js";import"./Stack-qI0BHF-d.js";import"./Button-DGsiKw1W.js";import"./utils-BnghVX2u.js";import"./mergeProps-CYUUzslJ.js";import"./Hidden-DFlEJ-Px.js";import"./useButton-DQFKSbhB.js";import"./usePress-Civ4GJ1R.js";import"./useFocusWithin-BOZ2yFTM.js";import"./useFocusRing-wdyzTZfe.js";import"./RSPContexts-0dfdOnS8.js";import"./Collection-DgsNTvP1.js";import"./DragAndDrop-aSTOl7qQ.js";import"./getScrollParent-DMOEHY9A.js";import"./keyboard-BUJRDLbx.js";import"./SelectionIndicator-C47NcjyV.js";import"./SelectionManager-C0t2jG31.js";import"./useEvent-Cf4hpHBP.js";import"./FocusScope-DV7BD8MX.js";import"./context-Dx19jSks.js";import"./useControlledState-yR3nJqsy.js";import"./ListKeyboardDelegate-4QMwvbL3.js";import"./useLocalizedStringFormatter-n6Tlth1v.js";import"./VisuallyHidden-BJvd0T5M.js";function x(i){const s={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...d(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Foundations/Breakpoints",summary:"レスポンシブデザインのブレークポイント定義"}),`
`,e.jsx(s.h1,{id:"breakpoints",children:"Breakpoints"}),`
`,e.jsx(s.p,{children:"wip-ui のレスポンシブ対応は 7 段階のブレークポイントで構成されています。"}),`
`,e.jsx(s.p,{children:"ブラウザのウィンドウ幅を変更すると、アクティブなブレークポイントがリアルタイムで切り替わります。"}),`
`,e.jsx(l,{of:t,sourceState:"none"}),`
`,e.jsxs(p,{"aria-label":"ブレークポイント一覧",children:[e.jsxs(h,{children:[e.jsx(c,{id:"name",isRowHeader:!0,children:"名前"}),e.jsx(c,{id:"width",children:"幅"}),e.jsx(c,{id:"usage",children:"主な用途"})]}),e.jsxs(j,{children:[e.jsxs(r,{children:[e.jsx(n,{children:e.jsx("code",{children:"xxs"})}),e.jsx(n,{children:"330px〜"}),e.jsx(n,{children:"小型スマートフォン"})]}),e.jsxs(r,{children:[e.jsx(n,{children:e.jsx("code",{children:"xs"})}),e.jsx(n,{children:"480px〜"}),e.jsx(n,{children:"スマートフォン"})]}),e.jsxs(r,{children:[e.jsx(n,{children:e.jsx("code",{children:"s"})}),e.jsx(n,{children:"600px〜"}),e.jsx(n,{children:"大型スマートフォン・小型タブレット"})]}),e.jsxs(r,{children:[e.jsx(n,{children:e.jsx("code",{children:"m"})}),e.jsx(n,{children:"768px〜"}),e.jsx(n,{children:"タブレット"})]}),e.jsxs(r,{children:[e.jsx(n,{children:e.jsx("code",{children:"l"})}),e.jsx(n,{children:"1024px〜"}),e.jsx(n,{children:"小型デスクトップ"})]}),e.jsxs(r,{children:[e.jsx(n,{children:e.jsx("code",{children:"xl"})}),e.jsx(n,{children:"1280px〜"}),e.jsx(n,{children:"デスクトップ"})]}),e.jsxs(r,{children:[e.jsx(n,{children:e.jsx("code",{children:"xxl"})}),e.jsx(n,{children:"1400px〜"}),e.jsx(n,{children:"大型デスクトップ"})]})]})]}),`
`,e.jsx(s.h2,{id:"レスポンシブ-props",children:"レスポンシブ Props"}),`
`,e.jsx(s.p,{children:"多くのコンポーネントの prop がブレークポイントごとの指定に対応しています。単一の値を渡すと全画面幅で適用され、オブジェクトを渡すとブレークポイントごとに切り替わります。"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-tsx",children:`// 全画面幅で同じ値
<Stack gap="m">...</Stack>

// ブレークポイントごとに切り替え
<Stack gap={{ xxs: 's', m: 'l' }}>...</Stack>
`})}),`
`,e.jsx(s.h2,{id:"responsive-型",children:"Responsive 型"}),`
`,e.jsxs(s.p,{children:["レスポンシブ対応の prop は ",e.jsx(s.code,{children:"Responsive<T>"})," 型で定義されています。"]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-typescript",children:`type Responsive<T> = T | {
  xxs?: T
  xs?: T
  s?: T
  m?: T
  l?: T
  xl?: T
  xxl?: T
}
`})}),`
`,e.jsx(s.p,{children:"指定したブレークポイント以上の画面幅で値が適用されます。未指定のブレークポイントは、より小さいブレークポイントの値を継承します。"})]})}function G(i={}){const{wrapper:s}={...d(),...i.components};return s?e.jsx(s,{...i,children:e.jsx(x,{...i})}):x(i)}export{G as default};
