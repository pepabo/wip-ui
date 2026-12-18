import{F as v,j as o}from"./iframe-DzoPAuin.js";import"./index-DCvTrItQ.js";import{S as p}from"./index-DLcpHtcA.js";import{T as u}from"./index-02B3Q1WK.js";import{T as t}from"./index--0rFzoJq.js";import{S as r}from"./Stack-HL5ibA5a.js";import{B as n}from"./Button-B4Rtk5dz.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-Ra_bHabR.js";import"./utils-C2niJIzY.js";import"./mergeProps-YV5rx5V0.js";import"./composeClassName-B5FnVyOf.js";import"./usePress-CgTsKqj-.js";import"./useFocusWithin-BtDVaTO4.js";import"./useFocusRing-Q89vMxNc.js";import"./FieldError-DsIx_--Y.js";import"./Label-D0PrBFQC.js";import"./useLabels-zXJLRlYP.js";import"./Hidden-CzoPg1n4.js";import"./Text-amKWa7R0.js";import"./Input-DPtiPYXJ.js";import"./useFormReset-R7DYlqEf.js";import"./useControlledState-CvSEU3a1.js";import"./Form-lrQ6d9f_.js";import"./RSPContexts-D5z1tg_l.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-BvC5nYXH.js";import"./useButton-qz7pYn75.js";const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],x=()=>o.jsxs(r,{gap:"m",children:[o.jsx(t,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),o.jsx(t,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(n,{color:"interactive",children:"保存"}),o.jsx(n,{appearance:"outlined",children:"キャンセル"}),o.jsx(n,{color:"negative",children:"削除"})]}),o.jsx(u,{label:"メールアドレス",placeholder:"email@example.com"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(p,{color:"attention",children:"おすすめ"}),o.jsx(p,{color:"notice",children:"提供終了予定"}),o.jsx(p,{color:"negative",children:"提供終了"})]})]}),Q={title:"Introduction/FlavorProvider",component:v,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:e})=>e)},children:{control:!1}}},a={args:{flavor:"lolipop",children:o.jsx(x,{})}},l={name:"flavor",render:()=>o.jsx(r,{gap:"xl",children:h.map(({flavor:e,label:g})=>o.jsxs(r,{gap:"s",children:[o.jsx(t,{component:"h3",size:"l",fontWeight:"bold",children:g}),o.jsx(v,{flavor:e,children:o.jsx(x,{})})]},e))})},U=["Playground","Flavor"];var i,s,c;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
