import{F as v,j as o}from"./iframe-CLYUek00.js";import"./index-DxWbdTM8.js";import{S as p}from"./index-Co0YWFyr.js";import{T as u}from"./index-BVTw6Tdz.js";import{T as t}from"./index-U3hYZH5Q.js";import{S as r}from"./Stack-AJ7_P2ge.js";import{B as n}from"./Button-BG2NdyhA.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-7Co0hODb.js";import"./utils-BxavAjYh.js";import"./mergeProps-D9y2mJGe.js";import"./composeClassName-B5FnVyOf.js";import"./usePress-BOITKCBh.js";import"./useFocusWithin-iVJRaAaG.js";import"./useFocusRing-Ct5AxVco.js";import"./FieldError-DqJe49bh.js";import"./Label-NPz5H1rr.js";import"./useLabels-BiH71_TZ.js";import"./Hidden-CzeIUNwD.js";import"./Text-upAsQji-.js";import"./Input-C51URwnc.js";import"./useFormReset-iigDJX7C.js";import"./useControlledState-g5nsqYGE.js";import"./Form-BJezL_-W.js";import"./RSPContexts-Q5zKXf_U.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-6VE6_Av2.js";import"./useButton-DlMeLMyT.js";const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],x=()=>o.jsxs(r,{gap:"m",children:[o.jsx(t,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),o.jsx(t,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(n,{color:"interactive",children:"保存"}),o.jsx(n,{appearance:"outlined",children:"キャンセル"}),o.jsx(n,{color:"negative",children:"削除"})]}),o.jsx(u,{label:"メールアドレス",placeholder:"email@example.com"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(p,{color:"attention",children:"おすすめ"}),o.jsx(p,{color:"notice",children:"提供終了予定"}),o.jsx(p,{color:"negative",children:"提供終了"})]})]}),Q={title:"Introduction/FlavorProvider",component:v,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:e})=>e)},children:{control:!1}}},a={args:{flavor:"lolipop",children:o.jsx(x,{})}},l={name:"flavor",render:()=>o.jsx(r,{gap:"xl",children:h.map(({flavor:e,label:g})=>o.jsxs(r,{gap:"s",children:[o.jsx(t,{component:"h3",size:"l",fontWeight:"bold",children:g}),o.jsx(v,{flavor:e,children:o.jsx(x,{})})]},e))})},U=["Playground","Flavor"];var i,s,c;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
