import{F as v,j as o}from"./iframe-CRPSsraP.js";import"./index-EwaYj1qo.js";import{S as p}from"./index-Bp_VPE2s.js";import{T as u}from"./index-D9KstLx8.js";import{T as i}from"./index-NJO04ztW.js";import{S as r}from"./Stack-C8MNkL3D.js";import{B as n}from"./Button-zOhM-UqQ.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-D7F5InXn.js";import"./utils-CMs67R6x.js";import"./mergeProps-bkZA48Wz.js";import"./composeClassName-B5FnVyOf.js";import"./usePress-BsWYoihQ.js";import"./useFocusWithin-CKc7seEj.js";import"./useFocusRing-CedCZrSb.js";import"./FieldError-C5mZhy6b.js";import"./Label-DsOzUsON.js";import"./useLabels-DySTZjoa.js";import"./Hidden-fBPOs39w.js";import"./Text-DC2ivcm5.js";import"./RSPContexts-BUQDrXZn.js";import"./Form-DVfukll2.js";import"./useFormReset-ZZ2UMWd0.js";import"./useControlledState-DoSqefOc.js";import"./Button-D0sYbW3a.js";const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],x=()=>o.jsxs(r,{gap:"m",children:[o.jsx(i,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),o.jsx(i,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(n,{color:"interactive",children:"保存"}),o.jsx(n,{appearance:"outlined",children:"キャンセル"}),o.jsx(n,{color:"negative",children:"削除"})]}),o.jsx(u,{label:"メールアドレス",placeholder:"email@example.com"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(p,{color:"positive",children:"稼働中"}),o.jsx(p,{color:"notice",children:"要確認"}),o.jsx(p,{color:"negative",children:"停止中"})]})]}),L={title:"Introduction/FlavorProvider",component:v,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:e})=>e)},children:{control:!1}}},a={args:{flavor:"lolipop",children:o.jsx(x,{})}},l={name:"flavor",render:()=>o.jsx(r,{gap:"xl",children:h.map(({flavor:e,label:g})=>o.jsxs(r,{gap:"s",children:[o.jsx(i,{component:"h3",size:"l",fontWeight:"bold",children:g}),o.jsx(v,{flavor:e,children:o.jsx(x,{})})]},e))})},M=["Playground","Flavor"];var t,s,c;a.parameters={...a.parameters,docs:{...(t=a.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(f=(d=l.parameters)==null?void 0:d.docs)==null?void 0:f.source}}};export{l as Flavor,a as Playground,M as __namedExportsOrder,L as default};
