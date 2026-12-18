import{j as e}from"./iframe-BOnjdgF4.js";import"./index-C7MVgnj3.js";import{I as B}from"./index-Dk4IQoRm.js";import{c as k}from"./composeClassName-B5FnVyOf.js";import{S as i}from"./Stack-BBMpkJd4.js";import{B as c}from"./Button-wgk7gvow.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-Cv7eMags.js";import"./utils-CkZyKogi.js";import"./mergeProps-19NHFnln.js";import"./usePress-DNABcwBx.js";import"./useFocusWithin-Dmr0wN-d.js";import"./useFocusRing-Cuagv65D.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-DbDhDcGm.js";import"./Hidden-Bd4XxIrm.js";import"./useButton-DUTvcL-g.js";const A=o=>{switch(o){case"negative":return"cross_on_circle";case"notice":return"exclamation_on_triangle";case"positive":return"check_on_circle";default:return"info_on_circle"}},a=({color:o="informative",appearance:w="flat",children:N,action:u,className:y,...F})=>{const S=k("wip-callout",`-color-${o}`,`-appearance-${w}`,y);return e.jsxs("div",{className:S,...F,children:[e.jsx(B,{name:A(o),className:"wip-callout-icon"}),e.jsx("div",{className:"wip-callout-content",children:N}),u&&e.jsx("div",{className:"wip-callout-action",children:u})]})};try{a.displayName="Callout",a.__docgenInfo={description:"",displayName:"Callout",filePath:"/home/runner/work/wip-ui/wip-ui/src/Callout/index.tsx",methods:[],props:{color:{defaultValue:{value:"informative"},declarations:[{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"}],description:"コールアウトのセマンティックカラー",name:"color",parent:{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"},required:!1,tags:{},type:{name:"enum",raw:"CalloutColor",value:[{value:'"informative"'},{value:'"positive"'},{value:'"notice"'},{value:'"negative"'},{value:'"neutral"'}]}},appearance:{defaultValue:{value:"flat"},declarations:[{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"}],description:"コールアウトの外観スタイル",name:"appearance",parent:{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"},required:!1,tags:{},type:{name:"enum",raw:"CalloutAppearance",value:[{value:'"flat"'},{value:'"outline"'}]}},action:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"}],description:"右側に表示するアクション要素（ボタンやアイコン）",name:"action",parent:{fileName:"wip-ui/src/Callout/index.tsx",name:"CalloutProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const M={title:"Components/Feedback/Callout",component:a,parameters:{layout:"padded"},tags:["autodocs"],args:{children:null},argTypes:{color:{control:"select",options:["informative","neutral","negative","notice","positive"]},appearance:{control:"select",options:["flat","outline"]}}},r={args:{children:"メンテナンスのため、10月30日 2:00〜4:00 はサービスを利用できません。",color:"informative",appearance:"flat"}},t={name:"color",render:()=>e.jsxs(i,{gap:"s",children:[e.jsx(a,{color:"informative",children:"informative"}),e.jsx(a,{color:"positive",children:"positive"}),e.jsx(a,{color:"negative",children:"negative"}),e.jsx(a,{color:"notice",children:"notice"}),e.jsx(a,{color:"neutral",children:"neutral"})]})},n={name:"appearance",render:()=>e.jsxs(i,{gap:"s",children:[e.jsx(a,{appearance:"flat",children:"flat"}),e.jsx(a,{appearance:"outline",children:"outline"})]})},l={name:"action",render:()=>e.jsxs(i,{gap:"s",children:[e.jsx(a,{color:"negative",action:e.jsx(c,{appearance:"transparent",color:"negative",size:"s",children:"再試行"}),children:"データを読み込めませんでした。"}),e.jsx(a,{color:"notice",action:e.jsx(c,{appearance:"transparent",size:"s",iconOnly:!0,"aria-label":"閉じる",children:e.jsx(B,{name:"cross","aria-hidden":"true"})}),children:"10月30日 2:00〜4:00 は、管理画面を利用できません。"})]})},Q=["Playground","Color","Appearance","Action"];var s,p,m;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    children: 'メンテナンスのため、10月30日 2:00〜4:00 はサービスを利用できません。',
    color: 'informative',
    appearance: 'flat'
  }
}`,...(m=(p=r.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var d,C,f;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack gap="s">
      <Callout color="informative">informative</Callout>
      <Callout color="positive">positive</Callout>
      <Callout color="negative">negative</Callout>
      <Callout color="notice">notice</Callout>
      <Callout color="neutral">neutral</Callout>
    </Stack>
}`,...(f=(C=t.parameters)==null?void 0:C.docs)==null?void 0:f.source}}};var v,x,g;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'appearance',
  render: () => <Stack gap="s">
      <Callout appearance="flat">flat</Callout>
      <Callout appearance="outline">outline</Callout>
    </Stack>
}`,...(g=(x=n.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var h,j,_;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'action',
  render: () => <Stack gap="s">
      <Callout color="negative" action={<Button appearance="transparent" color="negative" size="s">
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
}`,...(_=(j=l.parameters)==null?void 0:j.docs)==null?void 0:_.source}}};export{l as Action,n as Appearance,t as Color,r as Playground,Q as __namedExportsOrder,M as default};
