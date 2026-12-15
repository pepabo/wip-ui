import{j as e}from"./iframe-KbiKogdY.js";import{S as r,I as u}from"./Link-DfcyDcmI.js";import{B as a}from"./index-2abcUjUC.js";import"./preload-helper-Dp1pzeXC.js";const F={title:"Components/Actions/Button",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{appearance:{control:"select",options:["flat","outlined","transparent","white"]},color:{control:"select",options:["neutral","interactive","negative"]},size:{control:"select",options:["s","m","l"]},width:{control:"select",options:["auto","half","third","full"]},isDisabled:{control:"boolean"}}},t={args:{children:"Button",appearance:"flat",color:"neutral",size:"m",width:"auto",isDisabled:!1}},n={name:"appearance",render:()=>e.jsxs(r,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(a,{appearance:"flat",children:"flat"}),e.jsx(a,{appearance:"outlined",children:"outlined"}),e.jsx(a,{appearance:"transparent",children:"transparent"}),e.jsx("div",{style:{background:"#333",padding:"8px"},children:e.jsx(a,{appearance:"white",children:"white"})})]})},o={name:"color",render:()=>e.jsxs(r,{flexDirection:"row",gap:"s",children:[e.jsx(a,{color:"neutral",children:"neutral"}),e.jsx(a,{color:"interactive",children:"interactive"}),e.jsx(a,{color:"negative",children:"negative"})]})},s={name:"size",render:()=>e.jsxs(r,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(a,{size:"s",children:"s"}),e.jsx(a,{size:"m",children:"m"}),e.jsx(a,{size:"l",children:"l"})]})},i={name:"width",parameters:{layout:"padded"},render:()=>e.jsxs(r,{gap:"s",children:[e.jsx(a,{width:"auto",children:"auto"}),e.jsx(a,{width:"third",children:"third"}),e.jsx(a,{width:"half",children:"half"}),e.jsx(a,{width:"full",children:"full"})]})},c={name:"isDisabled",render:()=>e.jsx(a,{isDisabled:!0,children:"Disabled"})},l={name:"leading / trailing",render:()=>e.jsxs(r,{flexDirection:"row",gap:"s",children:[e.jsx(a,{leading:e.jsx(u,{name:"download","aria-hidden":"true"}),children:"leading"}),e.jsx(a,{trailing:e.jsx(u,{name:"arrow_right","aria-hidden":"true"}),children:"trailing"})]})},d={name:"iconOnly",render:()=>e.jsx(a,{iconOnly:!0,"aria-label":"検索",children:e.jsx(u,{name:"magnifying_glass","aria-hidden":"true"})})};var p,m,h;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    appearance: 'flat',
    color: 'neutral',
    size: 'm',
    width: 'auto',
    isDisabled: false
  }
}`,...(h=(m=t.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var g,x,B;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'appearance',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Button appearance="flat">flat</Button>
      <Button appearance="outlined">outlined</Button>
      <Button appearance="transparent">transparent</Button>
      <div style={{
      background: '#333',
      padding: '8px'
    }}>
        <Button appearance="white">white</Button>
      </div>
    </Stack>
}`,...(B=(x=n.parameters)==null?void 0:x.docs)==null?void 0:B.source}}};var f,w,j;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack flexDirection="row" gap="s">
      <Button color="neutral">neutral</Button>
      <Button color="interactive">interactive</Button>
      <Button color="negative">negative</Button>
    </Stack>
}`,...(j=(w=o.parameters)==null?void 0:w.docs)==null?void 0:j.source}}};var S,D,b;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Button size="s">s</Button>
      <Button size="m">m</Button>
      <Button size="l">l</Button>
    </Stack>
}`,...(b=(D=s.parameters)==null?void 0:D.docs)==null?void 0:b.source}}};var y,k,v;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'width',
  parameters: {
    layout: 'padded'
  },
  render: () => <Stack gap="s">
      <Button width="auto">auto</Button>
      <Button width="third">third</Button>
      <Button width="half">half</Button>
      <Button width="full">full</Button>
    </Stack>
}`,...(v=(k=i.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var z,I,O;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Button isDisabled>Disabled</Button>
}`,...(O=(I=c.parameters)==null?void 0:I.docs)==null?void 0:O.source}}};var _,A,C;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'leading / trailing',
  render: () => <Stack flexDirection="row" gap="s">
      <Button leading={<Icon name="download" aria-hidden="true" />}>leading</Button>
      <Button trailing={<Icon name="arrow_right" aria-hidden="true" />}>trailing</Button>
    </Stack>
}`,...(C=(A=l.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};var T,E,L;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'iconOnly',
  render: () => <Button iconOnly aria-label="検索">
      <Icon name="magnifying_glass" aria-hidden="true" />
    </Button>
}`,...(L=(E=d.parameters)==null?void 0:E.docs)==null?void 0:L.source}}};const G=["Playground","Appearance","Color","Size","Width","IsDisabled","LeadingAndTrailing","IconOnly"];export{n as Appearance,o as Color,d as IconOnly,c as IsDisabled,l as LeadingAndTrailing,t as Playground,s as Size,i as Width,G as __namedExportsOrder,F as default};
