import{j as e}from"./iframe-DEnwl4Xl.js";import{c as f}from"./composeClassName-B5FnVyOf.js";import{S as F}from"./Stack-DvZ3olPu.js";import"./preload-helper-Dp1pzeXC.js";import"./responsiveClasses-CaDhpJgV.js";const a=({size:t="m",message:i,className:L,...z})=>e.jsxs("div",{className:f("wip-loader",`-size-${t}`,L),...z,children:[e.jsx("div",{className:"wip-loader__spinner"}),i&&e.jsx("div",{className:"wip-loader__message",children:i})]});try{a.displayName="Loader",a.__docgenInfo={description:"",displayName:"Loader",filePath:"/home/runner/work/wip-ui/wip-ui/src/Loader/index.tsx",methods:[],props:{size:{defaultValue:{value:"m"},declarations:[{fileName:"wip-ui/src/Loader/index.tsx",name:"LoaderProps"}],description:"ローダーのサイズ",name:"size",parent:{fileName:"wip-ui/src/Loader/index.tsx",name:"LoaderProps"},required:!1,tags:{},type:{name:"enum",raw:"LoaderSize",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},message:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Loader/index.tsx",name:"LoaderProps"}],description:"ローダーの下に表示するメッセージテキスト",name:"message",parent:{fileName:"wip-ui/src/Loader/index.tsx",name:"LoaderProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const A={title:"Components/Feedback/Loader",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{size:{control:"select",options:["s","m","l"]},message:{control:"text"}}},s={args:{size:"m",message:"読み込み中...",role:"status"}},r={name:"size",render:()=>e.jsxs(F,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(a,{size:"s",role:"status","aria-label":"読み込み中"}),e.jsx(a,{size:"m",role:"status","aria-label":"読み込み中"}),e.jsx(a,{size:"l",role:"status","aria-label":"読み込み中"})]})},o={name:"message",render:()=>e.jsx(a,{message:"読み込み中...",role:"status"})},N=["Playground","Size","Message"];var n,l,m;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    size: 'm',
    message: '読み込み中...',
    role: 'status'
  }
}`,...(m=(l=s.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var u,d,c;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Loader size="s" role="status" aria-label="読み込み中" />
      <Loader size="m" role="status" aria-label="読み込み中" />
      <Loader size="l" role="status" aria-label="読み込み中" />
    </Stack>
}`,...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var p,g,x;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'message',
  render: () => <Loader message="読み込み中..." role="status" />
}`,...(x=(g=o.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};export{o as Message,s as Playground,r as Size,N as __namedExportsOrder,A as default};
