import{j as e}from"./iframe-02w-K4cg.js";import{B as n,S as a,I as h}from"./index-DxbnJwX6.js";import"./preload-helper-Dp1pzeXC.js";const V={title:"Components/Actions/Button",component:n,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{appearance:{control:"select",options:["flat","outlined","transparent","white"]},color:{control:"select",options:["neutral","interactive","negative"]},size:{control:"select",options:["s","m","l"]},width:{control:"select",options:["auto","half","third","full"]},isDisabled:{control:"boolean"}}},t={args:{children:"Button",appearance:"flat",color:"neutral",size:"m",width:"auto",isDisabled:!1}},s={name:"appearance",render:()=>e.jsxs(a,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(n,{appearance:"flat",children:"flat"}),e.jsx(n,{appearance:"outlined",children:"outlined"}),e.jsx(n,{appearance:"transparent",children:"transparent"}),e.jsx("div",{style:{background:"#333",padding:"8px"},children:e.jsx(n,{appearance:"white",children:"white"})})]})},i={name:"color",render:()=>e.jsxs(a,{flexDirection:"row",gap:"s",children:[e.jsx(n,{color:"neutral",children:"neutral"}),e.jsx(n,{color:"interactive",children:"interactive"}),e.jsx(n,{color:"negative",children:"negative"})]})},o={name:"size",render:()=>e.jsxs(a,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(n,{size:"s",children:"s"}),e.jsx(n,{size:"m",children:"m"}),e.jsx(n,{size:"l",children:"l"})]})},u={name:"width",parameters:{layout:"padded"},render:()=>e.jsxs(a,{gap:"s",children:[e.jsx(n,{width:"auto",children:"auto"}),e.jsx(n,{width:"third",children:"third"}),e.jsx(n,{width:"half",children:"half"}),e.jsx(n,{width:"full",children:"full"})]})},c={name:"shape",render:()=>e.jsxs(a,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(n,{shape:"square",children:"square"}),e.jsx(n,{shape:"circle",children:"circle"}),e.jsx(n,{shape:"circle",appearance:"outlined",children:"circle"})]})},r={name:"brightness",render:()=>e.jsxs(a,{flexDirection:"row",gap:"m",children:[e.jsx("div",{style:{display:"flex",gap:"8px",background:"#ffffff",padding:"16px"},children:e.jsx(n,{appearance:"transparent",brightness:"light",children:'brightness="light"'})}),e.jsx("div",{style:{display:"flex",gap:"8px",background:"#333",padding:"16px"},children:e.jsx(n,{appearance:"transparent",brightness:"dark",children:'brightness="dark"'})})]})},l={name:"isDisabled",render:()=>e.jsx(n,{isDisabled:!0,children:"Disabled"})},d={name:"leading / trailing",render:()=>e.jsxs(a,{flexDirection:"row",gap:"s",children:[e.jsx(n,{leading:e.jsx(h,{name:"download","aria-hidden":"true"}),children:"leading"}),e.jsx(n,{trailing:e.jsx(h,{name:"arrow_right","aria-hidden":"true"}),children:"trailing"})]})},p={name:"iconOnly",render:()=>e.jsx(n,{iconOnly:!0,"aria-label":"検索",children:e.jsx(h,{name:"magnifying_glass","aria-hidden":"true"})})},X=["Playground","Appearance","Color","Size","Width","Shape","Brightness","IsDisabled","LeadingAndTrailing","IconOnly"];var g,m,B;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    appearance: 'flat',
    color: 'neutral',
    size: 'm',
    width: 'auto',
    isDisabled: false
  }
}`,...(B=(m=t.parameters)==null?void 0:m.docs)==null?void 0:B.source}}};var x,f,j;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(j=(f=s.parameters)==null?void 0:f.docs)==null?void 0:j.source}}};var w,b,D;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack flexDirection="row" gap="s">
      <Button color="neutral">neutral</Button>
      <Button color="interactive">interactive</Button>
      <Button color="negative">negative</Button>
    </Stack>
}`,...(D=(b=i.parameters)==null?void 0:b.docs)==null?void 0:D.source}}};var S,k,y;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Button size="s">s</Button>
      <Button size="m">m</Button>
      <Button size="l">l</Button>
    </Stack>
}`,...(y=(k=o.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};var v,E,A;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(A=(E=u.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};var I,F,z;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'shape',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Button shape="square">square</Button>
      <Button shape="circle">circle</Button>
      <Button shape="circle" appearance="outlined">
        circle
      </Button>
    </Stack>
}`,...(z=(F=c.parameters)==null?void 0:F.docs)==null?void 0:z.source}}};var C,O,_,q,T;r.parameters={...r.parameters,docs:{...(C=r.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(_=(O=r.parameters)==null?void 0:O.docs)==null?void 0:_.source},description:{story:`既定と違う明るさの面に置くときだけ指定します。指定しないときは、フレーバーの既定の明るさに従います。

ボタンの色は明るい面用と暗い面用に分かれていないため、暗い面の outlined は flavor によって読みにくくなります。`,...(T=(q=r.parameters)==null?void 0:q.docs)==null?void 0:T.description}}};var L,P,W;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Button isDisabled>Disabled</Button>
}`,...(W=(P=l.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var R,G,H;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'leading / trailing',
  render: () => <Stack flexDirection="row" gap="s">
      <Button leading={<Icon name="download" aria-hidden="true" />}>leading</Button>
      <Button trailing={<Icon name="arrow_right" aria-hidden="true" />}>trailing</Button>
    </Stack>
}`,...(H=(G=d.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};var J,K,M;p.parameters={...p.parameters,docs:{...(J=p.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'iconOnly',
  render: () => <Button iconOnly aria-label="検索">
      <Icon name="magnifying_glass" aria-hidden="true" />
    </Button>
}`,...(M=(K=p.parameters)==null?void 0:K.docs)==null?void 0:M.source}}};export{s as Appearance,r as Brightness,i as Color,p as IconOnly,l as IsDisabled,d as LeadingAndTrailing,t as Playground,c as Shape,o as Size,u as Width,X as __namedExportsOrder,V as default};
