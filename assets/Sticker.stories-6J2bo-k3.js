import{j as e}from"./iframe-DHw5bzTB.js";import{S as r}from"./index-Bi6v74ro.js";import{S as k}from"./Stack-thE4o24K.js";import"./preload-helper-Dp1pzeXC.js";import"./composeClassName-B5FnVyOf.js";const j={title:"Components/Data Display/Sticker",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{color:{control:"select",options:["neutral","informative","positive","negative","notice","attention"]},size:{control:"select",options:["s","m"]}},args:{children:"Sticker"}},o={args:{color:"neutral",size:"m"}},t={name:"color",render:()=>e.jsxs(k,{flexDirection:"row",gap:"s",children:[e.jsx(r,{color:"neutral",children:"neutral"}),e.jsx(r,{color:"informative",children:"informative"}),e.jsx(r,{color:"positive",children:"positive"}),e.jsx(r,{color:"negative",children:"negative"}),e.jsx(r,{color:"notice",children:"notice"}),e.jsx(r,{color:"attention",children:"attention"})]})},i={name:"size",render:()=>e.jsxs(k,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(r,{size:"s",children:"s"}),e.jsx(r,{size:"m",children:"m"})]})},h=["Playground","Color","Size"];var n,c,s;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    color: 'neutral',
    size: 'm'
  }
}`,...(s=(c=o.parameters)==null?void 0:c.docs)==null?void 0:s.source}}};var a,l,m;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack flexDirection="row" gap="s">
      <Sticker color="neutral">neutral</Sticker>
      <Sticker color="informative">informative</Sticker>
      <Sticker color="positive">positive</Sticker>
      <Sticker color="negative">negative</Sticker>
      <Sticker color="notice">notice</Sticker>
      <Sticker color="attention">attention</Sticker>
    </Stack>
}`,...(m=(l=t.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var p,d,S;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Sticker size="s">s</Sticker>
      <Sticker size="m">m</Sticker>
    </Stack>
}`,...(S=(d=i.parameters)==null?void 0:d.docs)==null?void 0:S.source}}};export{t as Color,o as Playground,i as Size,h as __namedExportsOrder,j as default};
