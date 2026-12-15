import{j as a}from"./iframe-BUzJsN-g.js";import{A as r}from"./index-DAL_4IAh.js";import{S as l}from"./Stack-GL21pbGq.js";import"./preload-helper-Dp1pzeXC.js";import"./composeClassName-B5FnVyOf.js";const u={title:"Components/Data Display/Avatar",parameters:{layout:"centered"},tags:["autodocs"],argTypes:{size:{control:"select",options:["xs","s","m","l"]}}},s={render:n=>a.jsx(r,{...n}),args:{src:"https://i.pravatar.cc/150?img=1",alt:"山田 花子",size:"m"}},t={name:"size",render:()=>a.jsxs(l,{flexDirection:"row",gap:"s",alignItems:"center",children:[a.jsx(r,{src:"https://i.pravatar.cc/150?img=2",alt:"鈴木 太郎",size:"xs"}),a.jsx(r,{src:"https://i.pravatar.cc/150?img=3",alt:"佐藤 次郎",size:"s"}),a.jsx(r,{src:"https://i.pravatar.cc/150?img=1",alt:"山田 花子",size:"m"}),a.jsx(r,{src:"https://i.pravatar.cc/150?img=4",alt:"田中 由紀",size:"l"})]})};var e,c,i;s.parameters={...s.parameters,docs:{...(e=s.parameters)==null?void 0:e.docs,source:{originalSource:`{
  render: args => <Avatar {...args} />,
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: '山田 花子',
    size: 'm'
  }
}`,...(i=(c=s.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var o,p,m;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Avatar src="https://i.pravatar.cc/150?img=2" alt="鈴木 太郎" size="xs" />
      <Avatar src="https://i.pravatar.cc/150?img=3" alt="佐藤 次郎" size="s" />
      <Avatar src="https://i.pravatar.cc/150?img=1" alt="山田 花子" size="m" />
      <Avatar src="https://i.pravatar.cc/150?img=4" alt="田中 由紀" size="l" />
    </Stack>
}`,...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};const h=["Playground","Size"];export{s as Playground,t as Size,h as __namedExportsOrder,u as default};
