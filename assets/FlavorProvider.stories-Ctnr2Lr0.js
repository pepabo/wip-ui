import{F as v,j as o}from"./iframe-CNXLr1nw.js";import"./index-DJYMw68d.js";import{S as p}from"./index-C6tLTlxG.js";import{T as u}from"./index-DWaiTbZm.js";import{T as i}from"./index-CUF-cbo6.js";import{S as r}from"./Stack-C-zUnRJM.js";import{B as n}from"./Button-JYi1eUYV.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-DqnDZvMj.js";import"./utils-B5x8iyNl.js";import"./mergeProps-BvodFhCw.js";import"./composeClassName-B5FnVyOf.js";import"./usePress-CnSaLJJw.js";import"./useFocusWithin-DJQlJIaM.js";import"./useFocusRing-BBjyHjVA.js";import"./FieldError-vfJaAuuY.js";import"./Label-CiVWkgHs.js";import"./useLabels-DLxzAoeM.js";import"./Hidden-BaDNh_Eq.js";import"./Text-B8wo5o1h.js";import"./RSPContexts-BGaRa9CS.js";import"./Form-DsFBkhoN.js";import"./useFormReset-DR4yBSRq.js";import"./useControlledState-Li6mWEv5.js";import"./Button-UBeurI0A.js";import"./useButton-DN6meTB2.js";const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],x=()=>o.jsxs(r,{gap:"m",children:[o.jsx(i,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),o.jsx(i,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(n,{color:"interactive",children:"保存"}),o.jsx(n,{appearance:"outlined",children:"キャンセル"}),o.jsx(n,{color:"negative",children:"削除"})]}),o.jsx(u,{label:"メールアドレス",placeholder:"email@example.com"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(p,{color:"positive",children:"稼働中"}),o.jsx(p,{color:"notice",children:"要確認"}),o.jsx(p,{color:"negative",children:"停止中"})]})]}),M={title:"Introduction/FlavorProvider",component:v,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:e})=>e)},children:{control:!1}}},a={args:{flavor:"lolipop",children:o.jsx(x,{})}},l={name:"flavor",render:()=>o.jsx(r,{gap:"xl",children:h.map(({flavor:e,label:g})=>o.jsxs(r,{gap:"s",children:[o.jsx(i,{component:"h3",size:"l",fontWeight:"bold",children:g}),o.jsx(v,{flavor:e,children:o.jsx(x,{})})]},e))})},N=["Playground","Flavor"];var t,s,c;a.parameters={...a.parameters,docs:{...(t=a.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(f=(d=l.parameters)==null?void 0:d.docs)==null?void 0:f.source}}};export{l as Flavor,a as Playground,N as __namedExportsOrder,M as default};
