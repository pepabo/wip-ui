import{j as e}from"./iframe-BtB-8ugl.js";import{S as r}from"./index-CFZxRmtU.js";import{S as k}from"./Stack-TI8IPBNd.js";import"./preload-helper-Dp1pzeXC.js";const f={title:"Components/Data Display/Sticker",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{color:{control:"select",options:["neutral","informative","positive","negative","notice","attention"]},size:{control:"select",options:["s","m","l"]}},args:{children:"Sticker"}},o={args:{color:"neutral",size:"m"}},t={name:"color",render:()=>e.jsxs(k,{flexDirection:"row",gap:"s",children:[e.jsx(r,{color:"neutral",children:"neutral"}),e.jsx(r,{color:"informative",children:"informative"}),e.jsx(r,{color:"positive",children:"positive"}),e.jsx(r,{color:"negative",children:"negative"}),e.jsx(r,{color:"notice",children:"notice"}),e.jsx(r,{color:"attention",children:"attention"})]})},i={name:"size",render:()=>e.jsxs(k,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(r,{size:"s",children:"s"}),e.jsx(r,{size:"m",children:"m"}),e.jsx(r,{size:"l",children:"l"})]})};var c,s,n;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    color: 'neutral',
    size: 'm'
  }
}`,...(n=(s=o.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};var a,l,m;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack flexDirection="row" gap="s">
      <Sticker color="neutral">neutral</Sticker>
      <Sticker color="informative">informative</Sticker>
      <Sticker color="positive">positive</Sticker>
      <Sticker color="negative">negative</Sticker>
      <Sticker color="notice">notice</Sticker>
      <Sticker color="attention">attention</Sticker>
    </Stack>
}`,...(m=(l=t.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var p,S,d;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Sticker size="s">s</Sticker>
      <Sticker size="m">m</Sticker>
      <Sticker size="l">l</Sticker>
    </Stack>
}`,...(d=(S=i.parameters)==null?void 0:S.docs)==null?void 0:d.source}}};const j=["Playground","Color","Size"];export{t as Color,o as Playground,i as Size,j as __namedExportsOrder,f as default};
