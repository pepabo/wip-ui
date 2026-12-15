import{R as k,j as e}from"./iframe-ExIw2W7V.js";import"./index-BF0X_SSI.js";import{I as _}from"./index-CNSDkrDp.js";import{c as A}from"./composeClassName-B5FnVyOf.js";import{S as u}from"./Stack-CGjZ8lnI.js";import{B as c}from"./Button-DFQ0-w1s.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-vooXx2K1.js";import"./utils-BQmM1rqY.js";import"./mergeProps-DXyfCc4R.js";import"./usePress-DJbyiHbd.js";import"./useFocusWithin-BW0eUltC.js";import"./useFocusRing-BL-rhNx9.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-yhnXhMwn.js";import"./Hidden-Jh1PD5Yi.js";import"./useButton-BxI64p5_.js";const P=o=>{switch(o){case"negative":case"notice":return"exclamation_on_triangle";case"positive":return"check_on_circle";default:return"info_on_circle"}},a=({color:o="informative",appearance:w="flat",children:N,action:i,className:y,...F})=>{const S=A("wip-callout",`-color-${o}`,`-appearance-${w}`,i&&"-has-action",y),E=i?k.cloneElement(i):null;return e.jsxs("div",{className:S,...F,children:[e.jsx(_,{name:P(o),className:"wip-callout-icon"}),e.jsx("div",{className:"wip-callout-content",children:N}),E]})};try{a.displayName="Callout",a.__docgenInfo={description:"",displayName:"Callout",filePath:"/home/runner/work/wip-ui/wip-ui/src/Callout/index.tsx",methods:[],props:{color:{defaultValue:{value:"informative"},declarations:[{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"}],description:"コールアウトのセマンティックカラー",name:"color",parent:{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"},required:!1,tags:{},type:{name:"enum",raw:"CalloutColor",value:[{value:'"neutral"'},{value:'"notice"'},{value:'"negative"'},{value:'"informative"'},{value:'"positive"'}]}},appearance:{defaultValue:{value:"flat"},declarations:[{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"}],description:"コールアウトの外観スタイル",name:"appearance",parent:{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"},required:!1,tags:{},type:{name:"enum",raw:"CalloutAppearance",value:[{value:'"flat"'},{value:'"outline"'}]}},action:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"}],description:"右側に表示するアクション要素（ボタンやアイコン）",name:"action",parent:{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const U={title:"Components/Feedback/Callout",component:a,parameters:{layout:"padded"},tags:["autodocs"],args:{children:null},argTypes:{color:{control:"select",options:["informative","neutral","negative","notice","positive"]},appearance:{control:"select",options:["flat","outline"]}}},t={args:{children:"メンテナンスのため、10月30日 2:00〜4:00 はサービスを利用できません。",color:"informative",appearance:"flat"}},r={name:"color",render:()=>e.jsxs(u,{gap:"s",children:[e.jsx(a,{color:"informative",children:"informative"}),e.jsx(a,{color:"positive",children:"positive"}),e.jsx(a,{color:"negative",children:"negative"}),e.jsx(a,{color:"notice",children:"notice"}),e.jsx(a,{color:"neutral",children:"neutral"})]})},n={name:"appearance",render:()=>e.jsxs(u,{gap:"s",children:[e.jsx(a,{appearance:"flat",children:"flat"}),e.jsx(a,{appearance:"outline",children:"outline"})]})},l={name:"action",render:()=>e.jsxs(u,{gap:"s",children:[e.jsx(a,{color:"negative",action:e.jsx(c,{appearance:"outlined",color:"negative",children:"再試行"}),children:"データを読み込めませんでした。"}),e.jsx(a,{color:"notice",action:e.jsx(c,{appearance:"transparent",size:"s",iconOnly:!0,"aria-label":"閉じる",children:e.jsx(_,{name:"cross","aria-hidden":"true"})}),children:"10月30日 2:00〜4:00 は、管理画面を利用できません。"})]})},W=["Playground","Color","Appearance","Action"];var s,p,m;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    children: 'メンテナンスのため、10月30日 2:00〜4:00 はサービスを利用できません。',
    color: 'informative',
    appearance: 'flat'
  }
}`,...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var d,C,f;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack gap="s">
      <Callout color="informative">informative</Callout>
      <Callout color="positive">positive</Callout>
      <Callout color="negative">negative</Callout>
      <Callout color="notice">notice</Callout>
      <Callout color="neutral">neutral</Callout>
    </Stack>
}`,...(f=(C=r.parameters)==null?void 0:C.docs)==null?void 0:f.source}}};var v,x,g;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'appearance',
  render: () => <Stack gap="s">
      <Callout appearance="flat">flat</Callout>
      <Callout appearance="outline">outline</Callout>
    </Stack>
}`,...(g=(x=n.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var h,j,B;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'action',
  render: () => <Stack gap="s">
      <Callout color="negative" action={<Button appearance="outlined" color="negative">
            再試行
          </Button>}>
        データを読み込めませんでした。
      </Callout>
      <Callout color="notice" action={<Button appearance="transparent" size="s" iconOnly aria-label="閉じる">
            <Icon name="cross" aria-hidden="true" />
          </Button>}>
        10月30日 2:00〜4:00 は、管理画面を利用できません。
      </Callout>
    </Stack>
}`,...(B=(j=l.parameters)==null?void 0:j.docs)==null?void 0:B.source}}};export{l as Action,n as Appearance,r as Color,t as Playground,W as __namedExportsOrder,U as default};
