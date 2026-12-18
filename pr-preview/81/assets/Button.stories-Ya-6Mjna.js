import{j as e}from"./iframe-CW24lk20.js";import{B as n,S as a,I as p}from"./index-CofNxfu5.js";import"./preload-helper-Dp1pzeXC.js";const M={title:"Components/Actions/Button",component:n,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{appearance:{control:"select",options:["flat","outlined","transparent","white"]},color:{control:"select",options:["neutral","interactive","negative"]},size:{control:"select",options:["s","m","l"]},width:{control:"select",options:["auto","half","third","full"]},isDisabled:{control:"boolean"}}},t={args:{children:"Button",appearance:"flat",color:"neutral",size:"m",width:"auto",isDisabled:!1}},s={name:"appearance",render:()=>e.jsxs(a,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(n,{appearance:"flat",children:"flat"}),e.jsx(n,{appearance:"outlined",children:"outlined"}),e.jsx(n,{appearance:"transparent",children:"transparent"}),e.jsx("div",{style:{background:"#333",padding:"8px"},children:e.jsx(n,{appearance:"white",children:"white"})})]})},i={name:"color",render:()=>e.jsxs(a,{flexDirection:"row",gap:"s",children:[e.jsx(n,{color:"neutral",children:"neutral"}),e.jsx(n,{color:"interactive",children:"interactive"}),e.jsx(n,{color:"negative",children:"negative"})]})},o={name:"size",render:()=>e.jsxs(a,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(n,{size:"s",children:"s"}),e.jsx(n,{size:"m",children:"m"}),e.jsx(n,{size:"l",children:"l"})]})},u={name:"width",parameters:{layout:"padded"},render:()=>e.jsxs(a,{gap:"s",children:[e.jsx(n,{width:"auto",children:"auto"}),e.jsx(n,{width:"third",children:"third"}),e.jsx(n,{width:"half",children:"half"}),e.jsx(n,{width:"full",children:"full"})]})},r={name:"brightness",render:()=>e.jsxs(a,{flexDirection:"row",gap:"m",children:[e.jsx("div",{style:{display:"flex",gap:"8px",background:"#ffffff",padding:"16px"},children:e.jsx(n,{appearance:"transparent",brightness:"light",children:'brightness="light"'})}),e.jsx("div",{style:{display:"flex",gap:"8px",background:"#333",padding:"16px"},children:e.jsx(n,{appearance:"transparent",brightness:"dark",children:'brightness="dark"'})})]})},c={name:"isDisabled",render:()=>e.jsx(n,{isDisabled:!0,children:"Disabled"})},d={name:"leading / trailing",render:()=>e.jsxs(a,{flexDirection:"row",gap:"s",children:[e.jsx(n,{leading:e.jsx(p,{name:"download","aria-hidden":"true"}),children:"leading"}),e.jsx(n,{trailing:e.jsx(p,{name:"arrow_right","aria-hidden":"true"}),children:"trailing"})]})},l={name:"iconOnly",render:()=>e.jsx(n,{iconOnly:!0,"aria-label":"検索",children:e.jsx(p,{name:"magnifying_glass","aria-hidden":"true"})})},N=["Playground","Appearance","Color","Size","Width","Brightness","IsDisabled","LeadingAndTrailing","IconOnly"];var g,m,h;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    appearance: 'flat',
    color: 'neutral',
    size: 'm',
    width: 'auto',
    isDisabled: false
  }
}`,...(h=(m=t.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var B,x,f;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(f=(x=s.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var j,w,b;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack flexDirection="row" gap="s">
      <Button color="neutral">neutral</Button>
      <Button color="interactive">interactive</Button>
      <Button color="negative">negative</Button>
    </Stack>
}`,...(b=(w=i.parameters)==null?void 0:w.docs)==null?void 0:b.source}}};var D,y,S;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Button size="s">s</Button>
      <Button size="m">m</Button>
      <Button size="l">l</Button>
    </Stack>
}`,...(S=(y=o.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var k,v,E;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(E=(v=u.parameters)==null?void 0:v.docs)==null?void 0:E.source}}};var A,F,z,I,C;r.parameters={...r.parameters,docs:{...(A=r.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'brightness',
  render: () => <Stack flexDirection="row" gap="m">
      <div style={{
      display: 'flex',
      gap: '8px',
      background: '#ffffff',
      padding: '16px'
    }}>
        <Button appearance="transparent" brightness="light">
          brightness="light"
        </Button>
      </div>
      <div style={{
      display: 'flex',
      gap: '8px',
      background: '#333',
      padding: '16px'
    }}>
        <Button appearance="transparent" brightness="dark">
          brightness="dark"
        </Button>
      </div>
    </Stack>
}`,...(z=(F=r.parameters)==null?void 0:F.docs)==null?void 0:z.source},description:{story:`既定と違う明るさの面に置くときだけ指定します。指定しないときは、フレーバーの既定の明るさに従います。

ボタンの色は明るい面用と暗い面用に分かれていないため、暗い面の outlined は flavor によって読みにくくなります。`,...(C=(I=r.parameters)==null?void 0:I.docs)==null?void 0:C.description}}};var O,_,T;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Button isDisabled>Disabled</Button>
}`,...(T=(_=c.parameters)==null?void 0:_.docs)==null?void 0:T.source}}};var L,P,W;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'leading / trailing',
  render: () => <Stack flexDirection="row" gap="s">
      <Button leading={<Icon name="download" aria-hidden="true" />}>leading</Button>
      <Button trailing={<Icon name="arrow_right" aria-hidden="true" />}>trailing</Button>
    </Stack>
}`,...(W=(P=d.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var R,q,G;l.parameters={...l.parameters,docs:{...(R=l.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'iconOnly',
  render: () => <Button iconOnly aria-label="検索">
      <Icon name="magnifying_glass" aria-hidden="true" />
    </Button>
}`,...(G=(q=l.parameters)==null?void 0:q.docs)==null?void 0:G.source}}};export{s as Appearance,r as Brightness,i as Color,l as IconOnly,c as IsDisabled,d as LeadingAndTrailing,t as Playground,o as Size,u as Width,N as __namedExportsOrder,M as default};
