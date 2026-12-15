import{j as e}from"./iframe-C0zGq5jK.js";import{C as n}from"./Container-TR-5KdQl.js";import{S as z}from"./Stack-qI0BHF-d.js";import"./preload-helper-Dp1pzeXC.js";import"./composeClassName-B5FnVyOf.js";import"./responsiveClasses-CaDhpJgV.js";const b={title:"Components/Layout/Container",component:n,parameters:{layout:"fullscreen"},tags:["autodocs"],argTypes:{size:{control:"select",options:["xs","s","m","l","xl"]},isGapless:{control:"boolean"}}},s=({children:g})=>e.jsx("div",{style:{background:"#e0e0e0",padding:"20px"},children:g}),r={args:{size:"l",isGapless:!1,children:e.jsx(s,{children:"Container"})}},o={name:"size",render:()=>e.jsxs(z,{gap:"s",children:[e.jsx(n,{size:"xs",children:e.jsx(s,{children:"xs"})}),e.jsx(n,{size:"s",children:e.jsx(s,{children:"s"})}),e.jsx(n,{size:"m",children:e.jsx(s,{children:"m"})}),e.jsx(n,{size:"l",children:e.jsx(s,{children:"l"})}),e.jsx(n,{size:"xl",children:e.jsx(s,{children:"xl"})})]})},a={name:"isGapless",render:()=>e.jsxs(z,{gap:"s",children:[e.jsx(n,{children:e.jsx(s,{children:"false"})}),e.jsx(n,{isGapless:!0,children:e.jsx(s,{children:"true"})})]})},i={name:"component",render:()=>e.jsx(n,{component:"main",children:e.jsx(s,{children:"main"})})},E=["Playground","Size","IsGapless","ComponentProp"];var t,c,l;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    size: 'l',
    isGapless: false,
    children: <Box>Container</Box>
  }
}`,...(l=(c=r.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var x,p,m;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack gap="s">
      <Container size="xs">
        <Box>xs</Box>
      </Container>
      <Container size="s">
        <Box>s</Box>
      </Container>
      <Container size="m">
        <Box>m</Box>
      </Container>
      <Container size="l">
        <Box>l</Box>
      </Container>
      <Container size="xl">
        <Box>xl</Box>
      </Container>
    </Stack>
}`,...(m=(p=o.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var d,u,C;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'isGapless',
  render: () => <Stack gap="s">
      <Container>
        <Box>false</Box>
      </Container>
      <Container isGapless>
        <Box>true</Box>
      </Container>
    </Stack>
}`,...(C=(u=a.parameters)==null?void 0:u.docs)==null?void 0:C.source}}};var j,h,B;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'component',
  render: () => <Container component="main">
      <Box>main</Box>
    </Container>
}`,...(B=(h=i.parameters)==null?void 0:h.docs)==null?void 0:B.source}}};export{i as ComponentProp,a as IsGapless,r as Playground,o as Size,E as __namedExportsOrder,b as default};
