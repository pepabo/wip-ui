import{j as e}from"./iframe-C5slMvqt.js";import"./index-00M3sHdK.js";import{S as t}from"./index-9RffvGJt.js";import{T as x}from"./index-Cxbqpxi3.js";import{T as s}from"./index-DE66qjlL.js";import{S as o}from"./Stack-NY8j-k4G.js";import{B as n}from"./Button-J2l7ZIBG.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-CVs-GdC-.js";import"./useFocusRing-DXl4YgA4.js";import"./clsx-B-dksMZM.js";import"./usePress-Cs9f5KjK.js";import"./composeClassName-szFYzNG4.js";import"./FieldError-LotBM0Uz.js";import"./useLabels-Ol3cfR72.js";import"./Hidden-N1riHA6m.js";import"./Text-CJYugO-l.js";import"./RSPContexts-DagW6J8U.js";import"./Form-CeOq5SSv.js";import"./useFormReset-DADU9GuU.js";import"./useControlledState-Dm4HfmIe.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-BlIHSlwT.js";const p=({flavor:r="pepper",children:i})=>e.jsx("div",{"data-flavor":r,style:{display:"contents"},children:i});try{p.displayName="FlavorProvider",p.__docgenInfo={description:"",displayName:"FlavorProvider",props:{flavor:{defaultValue:{value:"pepper"},description:"適用するデザイントークンのフレーバー。省略時は `pepper`。",name:"flavor",required:!1,type:{name:"enum",value:[{value:'"pepper"'},{value:'"minne"'},{value:'"apollo"'},{value:'"nachiguro"'},{value:'"flippers"'},{value:'"kung-pu"'},{value:'"lolipop"'}]}},children:{defaultValue:null,description:"フレーバーを適用する対象の React 要素",name:"children",required:!1,type:{name:"ReactNode"}}}}}catch{}const h=[{flavor:"lolipop",label:"lolipop（ロリポップ！）"},{flavor:"apollo",label:"apollo（ゲーマーズ）"},{flavor:"pepper",label:"pepper（既定・利用実績なし）"},{flavor:"minne",label:"minne（利用実績なし）"},{flavor:"nachiguro",label:"nachiguro（利用実績なし）"},{flavor:"flippers",label:"flippers（利用実績なし）"},{flavor:"kung-pu",label:"kung-pu（利用実績なし）"}],g=()=>e.jsxs(o,{gap:"m",children:[e.jsx(s,{component:"span",size:"xl",fontWeight:"bold",children:"見出し"}),e.jsx(s,{children:"本文のテキストです。フレーバーによって、色や形が変わります。"}),e.jsxs(o,{flexDirection:"row",gap:"s",children:[e.jsx(n,{color:"interactive",children:"保存"}),e.jsx(n,{appearance:"outlined",children:"キャンセル"}),e.jsx(n,{color:"negative",children:"削除"})]}),e.jsx(x,{label:"メールアドレス",placeholder:"email@example.com"}),e.jsxs(o,{flexDirection:"row",gap:"s",children:[e.jsx(t,{color:"positive",children:"稼働中"}),e.jsx(t,{color:"notice",children:"要確認"}),e.jsx(t,{color:"negative",children:"停止中"})]})]}),G={title:"Introduction/FlavorProvider",component:p,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{flavor:{control:"select",options:h.map(({flavor:r})=>r)},children:{control:!1}}},a={args:{flavor:"lolipop",children:e.jsx(g,{})}},l={name:"flavor",render:()=>e.jsx(o,{gap:"xl",children:h.map(({flavor:r,label:i})=>e.jsxs(o,{gap:"s",children:[e.jsx(s,{component:"h3",size:"l",fontWeight:"bold",children:i}),e.jsx(p,{flavor:r,children:e.jsx(g,{})})]},r))})};var c,u,m;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    flavor: 'lolipop',
    children: <Sample />
  }
}`,...(m=(u=a.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var d,v,f;l.parameters={...l.parameters,docs:{...(d=l.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(f=(v=l.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};const H=["Playground","Flavor"];export{l as Flavor,a as Playground,H as __namedExportsOrder,G as default};
