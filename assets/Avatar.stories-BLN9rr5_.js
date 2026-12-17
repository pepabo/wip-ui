import{j as a}from"./iframe-DK2WiT8g.js";import{A as r}from"./index-BTcceDNg.js";import{S as u}from"./Stack-BDOARcmS.js";import"./preload-helper-Dp1pzeXC.js";import"./composeClassName-B5FnVyOf.js";import"./responsiveClasses-CaDhpJgV.js";const h={title:"Components/Data Display/Avatar",parameters:{layout:"centered"},tags:["autodocs"],argTypes:{size:{control:"select",options:["xs","s","m","l"]}}},t={render:m=>a.jsx(r,{...m}),args:{src:"https://i.pravatar.cc/150?img=1",alt:"山田 花子",size:"m"}},s={name:"size",render:()=>a.jsxs(u,{flexDirection:"row",gap:"s",alignItems:"center",children:[a.jsx(r,{src:"https://i.pravatar.cc/150?img=2",alt:"鈴木 太郎",size:"xs"}),a.jsx(r,{src:"https://i.pravatar.cc/150?img=3",alt:"佐藤 次郎",size:"s"}),a.jsx(r,{src:"https://i.pravatar.cc/150?img=1",alt:"山田 花子",size:"m"}),a.jsx(r,{src:"https://i.pravatar.cc/150?img=4",alt:"田中 由紀",size:"l"})]})},A=["Playground","Size"];var e,c,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  render: args => <Avatar {...args} />,
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: '山田 花子',
    size: 'm'
  }
}`,...(i=(c=t.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var o,p,n;s.parameters={...s.parameters,docs:{...(o=s.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Avatar src="https://i.pravatar.cc/150?img=2" alt="鈴木 太郎" size="xs" />
      <Avatar src="https://i.pravatar.cc/150?img=3" alt="佐藤 次郎" size="s" />
      <Avatar src="https://i.pravatar.cc/150?img=1" alt="山田 花子" size="m" />
      <Avatar src="https://i.pravatar.cc/150?img=4" alt="田中 由紀" size="l" />
    </Stack>
}`,...(n=(p=s.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as Playground,s as Size,A as __namedExportsOrder,h as default};
