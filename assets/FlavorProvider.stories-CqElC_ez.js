import{F as v,j as o}from"./iframe-C1GUgcaM.js";import"./index-CXcXLz0Q.js";import{S as p}from"./index-BPs8nbUV.js";import{T as u}from"./index-ag71Pth2.js";import{T as t}from"./index-CMm6QK6R.js";import{S as r}from"./Stack-C3WgrxYH.js";import{B as i}from"./Button-BPar3Myr.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-BP_udBEN.js";import"./utils-Cato_7Wh.js";import"./composeClassName-B5FnVyOf.js";import"./usePress-CEOdPfUl.js";import"./useFocusRing-BuUO4G2c.js";import"./FieldError-DIXpRP0U.js";import"./Label-Clyo4ibq.js";import"./useLabels-Ci8mOewR.js";import"./Hidden-HG0d9-C1.js";import"./Text-vaJWQLBD.js";import"./RSPContexts-BnbMRdrk.js";import"./Form-LXFY7Dar.js";import"./useFormReset-Da3vAT-q.js";import"./useControlledState-Bkii7KXY.js";import"./Button-B1ujAc6h.js";const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],x=()=>o.jsxs(r,{gap:"m",children:[o.jsx(t,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),o.jsx(t,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(i,{color:"interactive",children:"保存"}),o.jsx(i,{appearance:"outlined",children:"キャンセル"}),o.jsx(i,{color:"negative",children:"削除"})]}),o.jsx(u,{label:"メールアドレス",placeholder:"email@example.com"}),o.jsxs(r,{flexDirection:"row",gap:"s",children:[o.jsx(p,{color:"positive",children:"稼働中"}),o.jsx(p,{color:"notice",children:"要確認"}),o.jsx(p,{color:"negative",children:"停止中"})]})]}),J={title:"Introduction/FlavorProvider",component:v,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:e})=>e)},children:{control:!1}}},a={args:{flavor:"lolipop",children:o.jsx(x,{})}},l={name:"flavor",render:()=>o.jsx(r,{gap:"xl",children:h.map(({flavor:e,label:g})=>o.jsxs(r,{gap:"s",children:[o.jsx(t,{component:"h3",size:"l",fontWeight:"bold",children:g}),o.jsx(v,{flavor:e,children:o.jsx(x,{})})]},e))})};var s,n,c;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
