import{F as v,j as o}from"./iframe-BUzJsN-g.js";import"./index-C_nhQnvM.js";import{S as p}from"./index-D2IKJe5g.js";import{T as u}from"./index-WEGbtnCu.js";import{T as t}from"./index-x8CunIaK.js";import{S as r}from"./Stack-GL21pbGq.js";import{B as i}from"./Button-CWhYKup4.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-Cgg0F0vv.js";import"./utils-WGBLNFXe.js";import"./composeClassName-B5FnVyOf.js";import"./usePress-r4954VIF.js";import"./useFocusRing-DNxU-WzO.js";import"./FieldError-6cow5h2p.js";import"./Label-BrpataCO.js";import"./useLabels-D21WrDLY.js";import"./Hidden-KymwmBMU.js";import"./Text-BqS8V8C0.js";import"./RSPContexts-CA1aSxMa.js";import"./Form-CojT4bV_.js";import"./useFormReset-BB4P2qXC.js";import"./useControlledState-Cmgrqhvs.js";import"./Button-CR_6Mpk8.js";const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],x=()=>o.jsxs(r,{gap:"m",children:[o.jsx(t,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),o.jsx(t,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(i,{color:"interactive",children:"保存"}),o.jsx(i,{appearance:"outlined",children:"キャンセル"}),o.jsx(i,{color:"negative",children:"削除"})]}),o.jsx(u,{label:"メールアドレス",placeholder:"email@example.com"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(p,{color:"positive",children:"稼働中"}),o.jsx(p,{color:"notice",children:"要確認"}),o.jsx(p,{color:"negative",children:"停止中"})]})]}),J={title:"Introduction/FlavorProvider",component:v,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:e})=>e)},children:{control:!1}}},a={args:{flavor:"lolipop",children:o.jsx(x,{})}},l={name:"flavor",render:()=>o.jsx(r,{gap:"xl",children:h.map(({flavor:e,label:g})=>o.jsxs(r,{gap:"s",children:[o.jsx(t,{component:"h3",size:"l",fontWeight:"bold",children:g}),o.jsx(v,{flavor:e,children:o.jsx(x,{})})]},e))})};var s,n,c;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    flavor: 'lolipop',
    children: <Sample />
  }
}`,...(c=(n=a.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var m,d,f;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(f=(d=l.parameters)==null?void 0:d.docs)==null?void 0:f.source}}};const K=["Playground","Flavor"];export{l as Flavor,a as Playground,K as __namedExportsOrder,J as default};
