import{j as e}from"./iframe-BOnjdgF4.js";import{I as p}from"./index-Dk4IQoRm.js";import"./index-C7MVgnj3.js";import{B as n}from"./Button-wgk7gvow.js";import{S as r}from"./Stack-BBMpkJd4.js";import"./preload-helper-Dp1pzeXC.js";import"./composeClassName-B5FnVyOf.js";import"./Link-Cv7eMags.js";import"./utils-CkZyKogi.js";import"./mergeProps-19NHFnln.js";import"./usePress-DNABcwBx.js";import"./useFocusWithin-Dmr0wN-d.js";import"./useFocusRing-Cuagv65D.js";import"./Button-DbDhDcGm.js";import"./Hidden-Bd4XxIrm.js";import"./useButton-DUTvcL-g.js";import"./responsiveClasses-CaDhpJgV.js";const $={title:"Components/Actions/Button",component:n,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{appearance:{control:"select",options:["flat","outlined","transparent","white"]},color:{control:"select",options:["neutral","interactive","negative"]},size:{control:"select",options:["s","m","l"]},width:{control:"select",options:["auto","half","third","full"]},isDisabled:{control:"boolean"}}},t={args:{children:"Button",appearance:"flat",color:"neutral",size:"m",width:"auto",isDisabled:!1}},a={name:"appearance",render:()=>e.jsxs(r,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(n,{appearance:"flat",children:"flat"}),e.jsx(n,{appearance:"outlined",children:"outlined"}),e.jsx(n,{appearance:"transparent",children:"transparent"}),e.jsx(n,{appearance:"white",children:"white"})]})},o={name:"color",render:()=>e.jsxs(r,{flexDirection:"row",gap:"s",children:[e.jsx(n,{color:"neutral",children:"neutral"}),e.jsx(n,{color:"interactive",children:"interactive"}),e.jsx(n,{color:"negative",children:"negative"})]})},i={name:"size",render:()=>e.jsxs(r,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(n,{size:"s",children:"s"}),e.jsx(n,{size:"m",children:"m"}),e.jsx(n,{size:"l",children:"l"})]})},s={name:"width",parameters:{layout:"padded"},render:()=>e.jsxs(r,{gap:"s",children:[e.jsx(n,{width:"auto",children:"auto"}),e.jsx(n,{width:"third",children:"third"}),e.jsx(n,{width:"half",children:"half"}),e.jsx(n,{width:"full",children:"full"})]})},c={name:"isDisabled",render:()=>e.jsx(n,{isDisabled:!0,children:"Disabled"})},l={name:"leading / trailing",render:()=>e.jsxs(r,{flexDirection:"row",gap:"s",children:[e.jsx(n,{leading:e.jsx(p,{name:"download","aria-hidden":"true"}),children:"leading"}),e.jsx(n,{trailing:e.jsx(p,{name:"arrow_right","aria-hidden":"true"}),children:"trailing"})]})},d={name:"iconOnly",render:()=>e.jsx(n,{iconOnly:!0,"aria-label":"検索",children:e.jsx(p,{name:"magnifying_glass","aria-hidden":"true"})})},ee=["Playground","Appearance","Color","Size","Width","IsDisabled","LeadingAndTrailing","IconOnly"];var u,m,h;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    appearance: 'flat',
    color: 'neutral',
    size: 'm',
    width: 'auto',
    isDisabled: false
  }
}`,...(h=(m=t.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var g,B,x;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'appearance',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Button appearance="flat">flat</Button>
      <Button appearance="outlined">outlined</Button>
      <Button appearance="transparent">transparent</Button>
      <Button appearance="white">white</Button>
    </Stack>
}`,...(x=(B=a.parameters)==null?void 0:B.docs)==null?void 0:x.source}}};var f,w,j;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack flexDirection="row" gap="s">
      <Button color="neutral">neutral</Button>
      <Button color="interactive">interactive</Button>
      <Button color="negative">negative</Button>
    </Stack>
}`,...(j=(w=o.parameters)==null?void 0:w.docs)==null?void 0:j.source}}};var S,D,b;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Button size="s">s</Button>
      <Button size="m">m</Button>
      <Button size="l">l</Button>
    </Stack>
}`,...(b=(D=i.parameters)==null?void 0:D.docs)==null?void 0:b.source}}};var y,z,I;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(I=(z=s.parameters)==null?void 0:z.docs)==null?void 0:I.source}}};var k,v,O;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Button isDisabled>Disabled</Button>
}`,...(O=(v=c.parameters)==null?void 0:v.docs)==null?void 0:O.source}}};var _,A,C;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
}`,...(L=(E=d.parameters)==null?void 0:E.docs)==null?void 0:L.source}}};export{a as Appearance,o as Color,d as IconOnly,c as IsDisabled,l as LeadingAndTrailing,t as Playground,i as Size,s as Width,ee as __namedExportsOrder,$ as default};
