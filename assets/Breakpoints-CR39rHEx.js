import{u as d,j as e,M as o,C as l}from"./iframe-DHw5bzTB.js";import{Indicator as t}from"./Breakpoints.stories-B7abylyd.js";import{T as p,$ as h,C as c,a as j,b as r,c as n}from"./index-CXQj6z08.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B9IiVBX8.js";import"./composeClassName-B5FnVyOf.js";import"./Stack-thE4o24K.js";import"./Button-BdRPykBh.js";import"./utils-C6lLhNJc.js";import"./mergeProps-CuOEak1w.js";import"./Hidden-p6qNxJ_H.js";import"./useButton-DGoABAYg.js";import"./usePress-B301YYsK.js";import"./useFocusWithin-D4v99fmR.js";import"./useFocusRing-BHyGgXHp.js";import"./RSPContexts-D6MBgolF.js";import"./Collection-10HURz6Y.js";import"./DragAndDrop-CSMzH_IV.js";import"./getScrollParent-CLmiJ0yo.js";import"./keyboard-CcOT-rh7.js";import"./context-C9qTuW3F.js";import"./SelectionManager-CtRRAvz3.js";import"./useEvent-B0X_4BKz.js";import"./FocusScope-BMKZeGmU.js";import"./useControlledState-DxORFINN.js";import"./SelectionIndicator-DGEq7Yz6.js";import"./useLocalizedStringFormatter-DmmLKZ5l.js";import"./VisuallyHidden-DaiWQlzv.js";function x(i){const s={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...d(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Foundations/Breakpoints",summary:"レスポンシブデザインのブレークポイント定義"}),`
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
`,e.jsx(s.p,{children:"指定したブレークポイント以上の画面幅で値が適用されます。未指定のブレークポイントは、より小さいブレークポイントの値を継承します。"})]})}function z(i={}){const{wrapper:s}={...d(),...i.components};return s?e.jsx(s,{...i,children:e.jsx(x,{...i})}):x(i)}export{z as default};
