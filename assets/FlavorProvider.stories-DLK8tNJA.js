import{F as v,j as o}from"./iframe-DNhHl0Le.js";import"./index-CeYdfejh.js";import{S as p}from"./index-C2a8ZwdY.js";import{T as u}from"./index-Ds_GDTHk.js";import{T as t}from"./index-B013J8GY.js";import{S as r}from"./Stack-B0afvPaB.js";import{B as n}from"./Button-BvROhPek.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-CiHFrdWN.js";import"./utils-BuLJ9u88.js";import"./mergeProps-CfRf8gea.js";import"./composeClassName-B5FnVyOf.js";import"./usePress-C1_3ISQN.js";import"./useFocusWithin-CDB98GMC.js";import"./useFocusRing-Dv8x-J_D.js";import"./FieldError-DZIXm9B_.js";import"./Label-DqnsC00L.js";import"./useLabels-D0gsHCeh.js";import"./Hidden-RsdENqog.js";import"./Text-BqtuvoBn.js";import"./RSPContexts-MLUyjXrh.js";import"./Form-BLUdTZey.js";import"./useFormReset-DSkzs-70.js";import"./useControlledState-xPKaLnUo.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-vapwytoI.js";import"./useButton-BJSzYw9f.js";const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],x=()=>o.jsxs(r,{gap:"m",children:[o.jsx(t,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),o.jsx(t,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(n,{color:"interactive",children:"保存"}),o.jsx(n,{appearance:"outlined",children:"キャンセル"}),o.jsx(n,{color:"negative",children:"削除"})]}),o.jsx(u,{label:"メールアドレス",placeholder:"email@example.com"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(p,{color:"attention",children:"おすすめ"}),o.jsx(p,{color:"notice",children:"提供終了予定"}),o.jsx(p,{color:"negative",children:"提供終了"})]})]}),N={title:"Introduction/FlavorProvider",component:v,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:e})=>e)},children:{control:!1}}},a={args:{flavor:"lolipop",children:o.jsx(x,{})}},l={name:"flavor",render:()=>o.jsx(r,{gap:"xl",children:h.map(({flavor:e,label:g})=>o.jsxs(r,{gap:"s",children:[o.jsx(t,{component:"h3",size:"l",fontWeight:"bold",children:g}),o.jsx(v,{flavor:e,children:o.jsx(x,{})})]},e))})},Q=["Playground","Flavor"];var i,s,c;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(f=(d=l.parameters)==null?void 0:d.docs)==null?void 0:f.source}}};export{l as Flavor,a as Playground,Q as __namedExportsOrder,N as default};
