import{j as n}from"./iframe-CLYUek00.js";import{I as d}from"./index-DG7OTWKo.js";import{L as e}from"./index-DxWbdTM8.js";import{S as r}from"./Stack-AJ7_P2ge.js";import"./preload-helper-Dp1pzeXC.js";import"./composeClassName-B5FnVyOf.js";import"./Button-BG2NdyhA.js";import"./Button-6VE6_Av2.js";import"./utils-BxavAjYh.js";import"./mergeProps-D9y2mJGe.js";import"./Hidden-CzeIUNwD.js";import"./useButton-DlMeLMyT.js";import"./usePress-BOITKCBh.js";import"./useFocusWithin-iVJRaAaG.js";import"./useFocusRing-Ct5AxVco.js";import"./Link-7Co0hODb.js";import"./responsiveClasses-CaDhpJgV.js";const V={title:"Components/Actions/LinkButton",component:e,parameters:{layout:"centered"},tags:["autodocs"]},a={args:{href:"#",children:"LinkButton",appearance:"flat",color:"neutral",size:"m",width:"auto",isDisabled:!1}},t={name:"appearance",render:()=>n.jsxs(r,{flexDirection:"row",gap:"s",alignItems:"center",children:[n.jsx(e,{href:"#",appearance:"flat",children:"flat"}),n.jsx(e,{href:"#",appearance:"outlined",children:"outlined"}),n.jsx(e,{href:"#",appearance:"transparent",children:"transparent"}),n.jsx("div",{style:{background:"#333",padding:"8px"},children:n.jsx(e,{href:"#",appearance:"white",children:"white"})})]})},i={name:"color",render:()=>n.jsxs(r,{flexDirection:"row",gap:"s",children:[n.jsx(e,{href:"#",color:"neutral",children:"neutral"}),n.jsx(e,{href:"#",color:"interactive",children:"interactive"}),n.jsx(e,{href:"#",color:"negative",children:"negative"})]})},o={name:"size",render:()=>n.jsxs(r,{flexDirection:"row",gap:"s",alignItems:"center",children:[n.jsx(e,{href:"#",size:"s",children:"s"}),n.jsx(e,{href:"#",size:"m",children:"m"}),n.jsx(e,{href:"#",size:"l",children:"l"})]})},s={name:"width",parameters:{layout:"padded"},render:()=>n.jsxs(r,{gap:"s",children:[n.jsx(e,{href:"#",width:"auto",children:"auto"}),n.jsx(e,{href:"#",width:"third",children:"third"}),n.jsx(e,{href:"#",width:"half",children:"half"}),n.jsx(e,{href:"#",width:"full",children:"full"})]})},c={name:"leading / trailing",render:()=>n.jsxs(r,{flexDirection:"row",gap:"s",children:[n.jsx(e,{href:"#",leading:n.jsx(d,{name:"download","aria-hidden":"true"}),children:"leading"}),n.jsx(e,{href:"#",target:"_blank",trailing:n.jsx(d,{name:"arrow_cross","aria-hidden":"true"}),children:"trailing"})]})},l={name:"iconOnly",render:()=>n.jsx(e,{href:"#",iconOnly:!0,"aria-label":"検索",children:n.jsx(d,{name:"magnifying_glass","aria-hidden":"true"})})},X=["Playground","Appearance","Color","Size","Width","LeadingAndTrailing","IconOnly"];var p,u,h;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    href: '#',
    children: 'LinkButton',
    appearance: 'flat',
    color: 'neutral',
    size: 'm',
    width: 'auto',
    isDisabled: false
  }
}`,...(h=(u=a.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var m,f,g;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'appearance',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <LinkButton href="#" appearance="flat">
        flat
      </LinkButton>
      <LinkButton href="#" appearance="outlined">
        outlined
      </LinkButton>
      <LinkButton href="#" appearance="transparent">
        transparent
      </LinkButton>
      <div style={{
      background: '#333',
      padding: '8px'
    }}>
        <LinkButton href="#" appearance="white">
          white
        </LinkButton>
      </div>
    </Stack>
}`,...(g=(f=t.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var k,L,x;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack flexDirection="row" gap="s">
      <LinkButton href="#" color="neutral">
        neutral
      </LinkButton>
      <LinkButton href="#" color="interactive">
        interactive
      </LinkButton>
      <LinkButton href="#" color="negative">
        negative
      </LinkButton>
    </Stack>
}`,...(x=(L=i.parameters)==null?void 0:L.docs)==null?void 0:x.source}}};var B,j,w;o.parameters={...o.parameters,docs:{...(B=o.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <LinkButton href="#" size="s">
        s
      </LinkButton>
      <LinkButton href="#" size="m">
        m
      </LinkButton>
      <LinkButton href="#" size="l">
        l
      </LinkButton>
    </Stack>
}`,...(w=(j=o.parameters)==null?void 0:j.docs)==null?void 0:w.source}}};var S,y,z;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'width',
  parameters: {
    layout: 'padded'
  },
  render: () => <Stack gap="s">
      <LinkButton href="#" width="auto">
        auto
      </LinkButton>
      <LinkButton href="#" width="third">
        third
      </LinkButton>
      <LinkButton href="#" width="half">
        half
      </LinkButton>
      <LinkButton href="#" width="full">
        full
      </LinkButton>
    </Stack>
}`,...(z=(y=s.parameters)==null?void 0:y.docs)==null?void 0:z.source}}};var v,D,I;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'leading / trailing',
  render: () => <Stack flexDirection="row" gap="s">
      <LinkButton href="#" leading={<Icon name="download" aria-hidden="true" />}>
        leading
      </LinkButton>
      <LinkButton href="#" target="_blank" trailing={<Icon name="arrow_cross" aria-hidden="true" />}>
        trailing
      </LinkButton>
    </Stack>
}`,...(I=(D=c.parameters)==null?void 0:D.docs)==null?void 0:I.source}}};var b,_,O;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'iconOnly',
  render: () => <LinkButton href="#" iconOnly aria-label="検索">
      <Icon name="magnifying_glass" aria-hidden="true" />
    </LinkButton>
}`,...(O=(_=l.parameters)==null?void 0:_.docs)==null?void 0:O.source}}};export{t as Appearance,i as Color,l as IconOnly,c as LeadingAndTrailing,a as Playground,o as Size,s as Width,X as __namedExportsOrder,V as default};
