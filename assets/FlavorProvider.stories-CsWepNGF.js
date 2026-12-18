import{F as v,j as o}from"./iframe-DEnwl4Xl.js";import"./index-DxfGu_Rz.js";import{S as p}from"./index-di9xeVpS.js";import{T as u}from"./index-C5DP_Sny.js";import{T as t}from"./index-D471tivH.js";import{S as r}from"./Stack-DvZ3olPu.js";import{B as n}from"./Button-Cr3IQqEi.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-BufybfG-.js";import"./utils-Bygaid2g.js";import"./mergeProps-Dv9EzMY6.js";import"./composeClassName-B5FnVyOf.js";import"./usePress-LZp92k-h.js";import"./useFocusWithin-CNFH0_y6.js";import"./useFocusRing-G105LmJQ.js";import"./FieldError-CxF9axjk.js";import"./Label-D38mXqos.js";import"./useLabels-Ca9Wwnap.js";import"./Hidden-Cj7XKmbG.js";import"./Text-CR-MiGIn.js";import"./Input-Cw0FSYQn.js";import"./useFormReset-BNNC04g8.js";import"./useControlledState-C8_YdNpb.js";import"./Form-Dd4gWCvX.js";import"./RSPContexts-Ce_Jo1Lz.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-CuiB5KOH.js";import"./useButton-p0qCv1d8.js";const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],x=()=>o.jsxs(r,{gap:"m",children:[o.jsx(t,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),o.jsx(t,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(n,{color:"interactive",children:"保存"}),o.jsx(n,{appearance:"outlined",children:"キャンセル"}),o.jsx(n,{color:"negative",children:"削除"})]}),o.jsx(u,{label:"メールアドレス",placeholder:"email@example.com"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(p,{color:"attention",children:"おすすめ"}),o.jsx(p,{color:"notice",children:"提供終了予定"}),o.jsx(p,{color:"negative",children:"提供終了"})]})]}),Q={title:"Introduction/FlavorProvider",component:v,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:e})=>e)},children:{control:!1}}},a={args:{flavor:"lolipop",children:o.jsx(x,{})}},l={name:"flavor",render:()=>o.jsx(r,{gap:"xl",children:h.map(({flavor:e,label:g})=>o.jsxs(r,{gap:"s",children:[o.jsx(t,{component:"h3",size:"l",fontWeight:"bold",children:g}),o.jsx(v,{flavor:e,children:o.jsx(x,{})})]},e))})},U=["Playground","Flavor"];var i,s,c;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    flavor: 'lolipop',
    children: <Sample />
  }
}`,...(c=(s=a.parameters)==null?void 0:s.docs)==null?void 0:c.source}}};var m,d,f;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'flavor',
  render: () => <Stack gap="xl">
      {flavors.map(({
      flavor,
      label
    }) => <Stack key={flavor} gap="s">
          <Typography component="h3" size="l" fontWeight="bold">
            {label}
          </Typography>
          <FlavorProvider flavor={flavor}>
            <Sample />
          </FlavorProvider>
        </Stack>)}
    </Stack>
}`,...(f=(d=l.parameters)==null?void 0:d.docs)==null?void 0:f.source}}};export{l as Flavor,a as Playground,U as __namedExportsOrder,Q as default};
