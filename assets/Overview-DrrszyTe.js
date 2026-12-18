import{u as c,j as n,M as t}from"./iframe-BFqmpPnF.js";import{T as d,$ as h,C as o,a as x,b as s,c as e}from"./index-Po1VUp5l.js";import"./preload-helper-Dp1pzeXC.js";import"./Button-DhFEdVh4.js";import"./utils-D4b0SaOF.js";import"./mergeProps-CuVQWYws.js";import"./composeClassName-B5FnVyOf.js";import"./Hidden-CwumBmh9.js";import"./useButton-CKNpEQJw.js";import"./usePress-4cKSiuKL.js";import"./useFocusWithin-DRjhA6fX.js";import"./useFocusRing-DHBcBYLL.js";import"./RSPContexts-DcWbybu_.js";import"./Collection-CVkJpQvd.js";import"./DragAndDrop-BF8_kibf.js";import"./ListKeyboardDelegate-D1Vi1xzy.js";import"./SelectionManager-s6ELZ5bI.js";import"./useEvent-B5yrYf8n.js";import"./SelectionIndicator-CF8lFW3s.js";import"./context-B8u0ewF6.js";import"./useControlledState-DDqtybBz.js";import"./intlStrings-ZMTSFH_M.js";import"./useResizeObserver-CjwkGS2p.js";import"./useLocalizedStringFormatter-gisOPfx8.js";import"./VisuallyHidden-CC1nlpPR.js";function l(r){const i={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...c(),...r.components};return n.jsxs(n.Fragment,{children:[n.jsx(t,{title:"Introduction/Overview",summary:"wip-ui の概要と inhouse デザインシステムとの関係"}),`
`,n.jsx(i.h1,{id:"wip-ui",children:"wip-ui"}),`
`,n.jsxs(i.p,{children:["wip-ui は、GMO ペパボの共通基盤デザインシステム ",n.jsx(i.a,{href:"https://design.pepabo.com/inhouse/",rel:"nofollow",children:"inhouse"})," をベースにした React コンポーネントライブラリです。"]}),`
`,n.jsx(i.h2,{id:"inhouse-とは",children:"inhouse とは"}),`
`,n.jsx(i.p,{children:"inhouse は、ペパボが展開する複数サービスに共通するデザイン原則・ガイドライン・アセットを統一した共通基盤デザインシステムです。プロダクトデザインとコミュニケーションデザインの両方をカバーし、サービスごとのブランドを維持しながら一貫性を担保します。"}),`
`,n.jsxs(i.p,{children:["詳細は ",n.jsx(i.a,{href:"https://design.pepabo.com/inhouse/",rel:"nofollow",children:"design.pepabo.com/inhouse"})," を参照してください。"]}),`
`,n.jsx(i.h2,{id:"フレーバー",children:"フレーバー"}),`
`,n.jsxs(i.p,{children:["inhouse の中核となる仕組みが ",n.jsx(i.strong,{children:"フレーバー（Flavor）"})," です。フレーバーは、ブランドごとに上書き可能なデザイントークンの集合で、以下の 5 つのカテゴリで構成されます。"]}),`
`,n.jsxs(d,{"aria-label":"フレーバーカテゴリ一覧",children:[n.jsxs(h,{children:[n.jsx(o,{id:"category",isRowHeader:!0,children:"カテゴリ"}),n.jsx(o,{id:"content",children:"内容"})]}),n.jsxs(x,{children:[n.jsxs(s,{children:[n.jsx(e,{children:n.jsx(i.strong,{children:"Color"})}),n.jsx(e,{children:"プリミティブカラーとセマンティックカラー"})]}),n.jsxs(s,{children:[n.jsx(e,{children:n.jsx(i.strong,{children:"Elevation"})}),n.jsx(e,{children:"影によるZ軸方向の奥行き表現（レベル 0〜6）"})]}),n.jsxs(s,{children:[n.jsx(e,{children:n.jsx(i.strong,{children:"Icon"})}),n.jsx(e,{children:"Material Design ベースのアイコングリッド"})]}),n.jsxs(s,{children:[n.jsx(e,{children:n.jsx(i.strong,{children:"Sizing"})}),n.jsx(e,{children:"スペーシング、ボタン高さ、角丸、線幅"})]}),n.jsxs(s,{children:[n.jsx(e,{children:n.jsx(i.strong,{children:"Typography"})}),n.jsx(e,{children:"フォントサイズ、行間、フォントファミリー"})]})]})]}),`
`,n.jsx(i.p,{children:"wip-ui では以下のフレーバーが利用可能です。Storybook のツールバーから切り替えて確認できます。"}),`
`,n.jsxs(i.ul,{children:[`
`,n.jsxs(i.li,{children:[n.jsx(i.strong,{children:"Pepper"}),"（デフォルト）"]}),`
`,n.jsx(i.li,{children:n.jsx(i.strong,{children:"Minne"})}),`
`,n.jsx(i.li,{children:n.jsx(i.strong,{children:"Apollo"})}),`
`,n.jsx(i.li,{children:n.jsx(i.strong,{children:"Nachiguro"})}),`
`,n.jsx(i.li,{children:n.jsx(i.strong,{children:"Flippers"})}),`
`,n.jsx(i.li,{children:n.jsx(i.strong,{children:"Kung-pu"})}),`
`,n.jsx(i.li,{children:n.jsx(i.strong,{children:"Lolipop"})}),`
`]}),`
`,n.jsxs(i.p,{children:["セットアップ方法は ",n.jsx(i.a,{href:"?path=/docs/introduction-getting-started--docs",children:"Getting Started"})," を参照してください。"]}),`
`,n.jsx(i.h2,{id:"トークンの-2-層構造",children:"トークンの 2 層構造"}),`
`,n.jsx(i.p,{children:"デザイントークンはプリミティブトークンとセマンティックトークンの 2 層で管理されます。"}),`
`,n.jsxs(i.ul,{children:[`
`,n.jsxs(i.li,{children:[n.jsx(i.strong,{children:"プリミティブトークン"}),": 具体的な値を直接定義（例: ",n.jsx(i.code,{children:"$blue-600: #3e6f99"}),"）"]}),`
`,n.jsxs(i.li,{children:[n.jsx(i.strong,{children:"セマンティックトークン"}),": 意味を持つ名前でプリミティブトークンを参照（例: ",n.jsx(i.code,{children:"$informative-color: $blue-600"}),"）"]}),`
`]}),`
`,n.jsx(i.p,{children:"コンポーネントではセマンティックトークンを使用してください。フレーバーを切り替えた際に、プリミティブトークンの値が変わってもセマンティックな意味が保たれます。"})]})}function _(r={}){const{wrapper:i}={...c(),...r.components};return i?n.jsx(i,{...r,children:n.jsx(l,{...r})}):l(r)}export{_ as default};
