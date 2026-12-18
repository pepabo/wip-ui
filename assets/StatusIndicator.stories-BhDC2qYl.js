import{j as e}from"./iframe-BOnjdgF4.js";import{c as N}from"./composeClassName-B5FnVyOf.js";import{$ as h}from"./VisuallyHidden-CnjzP_k9.js";import{S as n}from"./Stack-BBMpkJd4.js";import"./preload-helper-Dp1pzeXC.js";import"./mergeProps-19NHFnln.js";import"./useFocusWithin-Dmr0wN-d.js";import"./responsiveClasses-CaDhpJgV.js";const a=({color:i="neutral",isPending:j=!1,label:l,className:y,"aria-label":c,..._})=>e.jsxs("span",{className:N("wip-status-indicator",`-color-${i}`,y),..._,children:[e.jsx("span",{className:j?"_spinner":"_dot","aria-hidden":"true"}),l?e.jsx("span",{className:"_label",children:l}):c&&e.jsx(h,{elementType:"span",children:c})]});try{a.displayName="StatusIndicator",a.__docgenInfo={description:"",displayName:"StatusIndicator",filePath:"/home/runner/work/wip-ui/wip-ui/src/StatusIndicator/index.tsx",methods:[],props:{color:{defaultValue:{value:"neutral"},declarations:[{fileName:"wip-ui/src/StatusIndicator/index.tsx",name:"Props"}],description:"状態を表す色",name:"color",parent:{fileName:"wip-ui/src/StatusIndicator/index.tsx",name:"Props"},required:!1,tags:{},type:{name:"enum",raw:"StatusIndicatorColor",value:[{value:'"informative"'},{value:'"positive"'},{value:'"notice"'},{value:'"negative"'},{value:'"neutral"'}]}},isPending:{defaultValue:{value:"false"},declarations:[{fileName:"wip-ui/src/StatusIndicator/index.tsx",name:"Props"}],description:"処理中であることを、丸の代わりに回る印で示す",name:"isPending",parent:{fileName:"wip-ui/src/StatusIndicator/index.tsx",name:"Props"},required:!1,tags:{},type:{name:"boolean"}},label:{defaultValue:null,declarations:[{fileName:"wip-ui/src/StatusIndicator/index.tsx",name:"Props"}],description:"状態の文言。指定しない場合は丸だけを表示する",name:"label",parent:{fileName:"wip-ui/src/StatusIndicator/index.tsx",name:"Props"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const A={title:"Components/Data Display/StatusIndicator",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{color:{control:"select",options:["neutral","informative","positive","negative","notice"]}},args:{label:"稼働中"}},r={args:{color:"positive",isPending:!1}},t={name:"color",render:()=>e.jsxs(n,{gap:"s",children:[e.jsx(a,{color:"neutral",label:"neutral"}),e.jsx(a,{color:"informative",label:"informative"}),e.jsx(a,{color:"positive",label:"positive"}),e.jsx(a,{color:"negative",label:"negative"}),e.jsx(a,{color:"notice",label:"notice"})]})},o={name:"isPending",render:()=>e.jsxs(n,{gap:"s",children:[e.jsx(a,{color:"informative",label:"false"}),e.jsx(a,{color:"informative",isPending:!0,label:"true"})]})},s={name:"label",render:()=>e.jsxs(n,{gap:"s",children:[e.jsx(a,{color:"positive",label:"稼働中"}),e.jsx(a,{color:"positive","aria-label":"稼働中"})]})},T=["Playground","Color","IsPending","Label"];var d,p,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    color: 'positive',
    isPending: false
  }
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var m,g,f;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack gap="s">
      <StatusIndicator color="neutral" label="neutral" />
      <StatusIndicator color="informative" label="informative" />
      <StatusIndicator color="positive" label="positive" />
      <StatusIndicator color="negative" label="negative" />
      <StatusIndicator color="notice" label="notice" />
    </Stack>
}`,...(f=(g=t.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var v,x,S;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'isPending',
  render: () => <Stack gap="s">
      <StatusIndicator color="informative" label="false" />
      <StatusIndicator color="informative" isPending label="true" />
    </Stack>
}`,...(S=(x=o.parameters)==null?void 0:x.docs)==null?void 0:S.source}}};var b,I,P;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'label',
  render: () => <Stack gap="s">
      <StatusIndicator color="positive" label="稼働中" />
      <StatusIndicator color="positive" aria-label="稼働中" />
    </Stack>
}`,...(P=(I=s.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};export{t as Color,o as IsPending,s as Label,r as Playground,T as __namedExportsOrder,A as default};
