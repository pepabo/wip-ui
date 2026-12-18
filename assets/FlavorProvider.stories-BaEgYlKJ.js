import{F as v,j as o}from"./iframe-BOnjdgF4.js";import"./index-C7MVgnj3.js";import{S as p}from"./index-Dq8gS0ma.js";import{T as u}from"./index-Dw8Cp4CQ.js";import{T as t}from"./index-Z3riFzVp.js";import{S as r}from"./Stack-BBMpkJd4.js";import{B as n}from"./Button-wgk7gvow.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-Cv7eMags.js";import"./utils-CkZyKogi.js";import"./mergeProps-19NHFnln.js";import"./composeClassName-B5FnVyOf.js";import"./usePress-DNABcwBx.js";import"./useFocusWithin-Dmr0wN-d.js";import"./useFocusRing-Cuagv65D.js";import"./FieldError-qC67ZM8I.js";import"./Label-OQ7y4q-h.js";import"./useLabels-Dbm9UsPh.js";import"./Hidden-Bd4XxIrm.js";import"./Text-DOLmJ9AV.js";import"./Input-DRKooaVi.js";import"./useFormReset-CfJn1ci0.js";import"./useControlledState-BueyEdOk.js";import"./Form-C4c2FrXY.js";import"./RSPContexts-B803QIKZ.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-DbDhDcGm.js";import"./useButton-DUTvcL-g.js";const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],x=()=>o.jsxs(r,{gap:"m",children:[o.jsx(t,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),o.jsx(t,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(n,{color:"interactive",children:"保存"}),o.jsx(n,{appearance:"outlined",children:"キャンセル"}),o.jsx(n,{color:"negative",children:"削除"})]}),o.jsx(u,{label:"メールアドレス",placeholder:"email@example.com"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(p,{color:"attention",children:"おすすめ"}),o.jsx(p,{color:"notice",children:"提供終了予定"}),o.jsx(p,{color:"negative",children:"提供終了"})]})]}),Q={title:"Introduction/FlavorProvider",component:v,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:e})=>e)},children:{control:!1}}},a={args:{flavor:"lolipop",children:o.jsx(x,{})}},l={name:"flavor",render:()=>o.jsx(r,{gap:"xl",children:h.map(({flavor:e,label:g})=>o.jsxs(r,{gap:"s",children:[o.jsx(t,{component:"h3",size:"l",fontWeight:"bold",children:g}),o.jsx(v,{flavor:e,children:o.jsx(x,{})})]},e))})},U=["Playground","Flavor"];var i,s,c;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
