import{j as e}from"./iframe-C1GUgcaM.js";import{c as C}from"./composeClassName-B5FnVyOf.js";import{S as f}from"./Stack-C3WgrxYH.js";import"./preload-helper-Dp1pzeXC.js";const s=({size:t="m",message:l,className:x,..._})=>e.jsxs("div",{className:C("wip-loader",`-size-${t}`,x),..._,children:[e.jsx("div",{className:"wip-loader__spinner"}),l&&e.jsx("div",{className:"wip-loader__message",children:l})]});try{s.displayName="Loader",s.__docgenInfo={description:"",displayName:"Loader",props:{size:{defaultValue:{value:"m"},description:"ローダーのサイズ",name:"size",required:!1,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},message:{defaultValue:null,description:"ローダーの下に表示するメッセージテキスト",name:"message",required:!1,type:{name:"string"}}}}}catch{}const v={title:"Components/Feedback/Loader",component:s,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{size:{control:"select",options:["s","m","l"]},message:{control:"text"}}},a={args:{size:"m",message:"読み込み中...",role:"status"}},r={name:"size",render:()=>e.jsxs(f,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(s,{size:"s",role:"status","aria-label":"読み込み中"}),e.jsx(s,{size:"m",role:"status","aria-label":"読み込み中"}),e.jsx(s,{size:"l",role:"status","aria-label":"読み込み中"})]})},o={name:"message",render:()=>e.jsx(s,{message:"読み込み中...",role:"status"})};var u,i,m;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    size: 'm',
    message: '読み込み中...',
    role: 'status'
  }
}`,...(m=(i=a.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var n,c,d;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Loader size="s" role="status" aria-label="読み込み中" />
      <Loader size="m" role="status" aria-label="読み込み中" />
      <Loader size="l" role="status" aria-label="読み込み中" />
    </Stack>
}`,...(d=(c=r.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var p,g,z;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'message',
  render: () => <Loader message="読み込み中..." role="status" />
}`,...(z=(g=o.parameters)==null?void 0:g.docs)==null?void 0:z.source}}};const E=["Playground","Size","Message"];export{o as Message,a as Playground,r as Size,E as __namedExportsOrder,v as default};
