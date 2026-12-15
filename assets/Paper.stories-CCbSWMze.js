import{j as e}from"./iframe-CSdn1p7X.js";import{P as a}from"./Paper-DV7R5YdU.js";import{S as d}from"./Stack-Bh2OLiI-.js";import"./preload-helper-Dp1pzeXC.js";import"./composeClassName-B5FnVyOf.js";const w=[0,1,2,3,4,5,6],y=["none","xxs","xs","s","m","l","xl","xxl"],_={title:"Components/Surfaces/Paper",component:a,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{elevation:{control:"select",options:w},outlined:{control:"boolean"},square:{control:"boolean"},padding:{control:"select",options:y}}},o={args:{children:"Paper",elevation:0,outlined:!0,square:!1}},n={name:"elevation",render:()=>e.jsx(d,{flexDirection:"row",gap:"s",children:w.map(r=>e.jsx(a,{elevation:r,children:r},r))})},s={name:"outlined",render:()=>e.jsxs(d,{flexDirection:"row",gap:"s",children:[e.jsx(a,{outlined:!0,children:"outlined"}),e.jsx(a,{outlined:!1,children:"outlined=false"})]})},t={name:"square",render:()=>e.jsx(a,{square:!0,children:"square"})},i={name:"padding",render:()=>e.jsx(d,{flexDirection:"row",gap:"s",alignItems:"flex-start",children:y.map(r=>e.jsx(a,{outlined:!0,padding:r,children:r},r))})};var l,c,p;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    children: 'Paper',
    elevation: 0,
    outlined: true,
    square: false
  }
}`,...(p=(c=o.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var u,m,g;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'elevation',
  render: () => <Stack flexDirection="row" gap="s">
      {elevations.map(elevation => <Paper key={elevation} elevation={elevation}>
          {elevation}
        </Paper>)}
    </Stack>
}`,...(g=(m=n.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var x,f,P;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'outlined',
  render: () => <Stack flexDirection="row" gap="s">
      <Paper outlined>outlined</Paper>
      <Paper outlined={false}>outlined=false</Paper>
    </Stack>
}`,...(P=(f=s.parameters)==null?void 0:f.docs)==null?void 0:P.source}}};var S,v,q;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'square',
  render: () => <Paper square>square</Paper>
}`,...(q=(v=t.parameters)==null?void 0:v.docs)==null?void 0:q.source}}};var h,j,k;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'padding',
  render: () => <Stack flexDirection="row" gap="s" alignItems="flex-start">
      {paddings.map(padding => <Paper key={padding} outlined padding={padding}>
          {padding}
        </Paper>)}
    </Stack>
}`,...(k=(j=i.parameters)==null?void 0:j.docs)==null?void 0:k.source}}};const C=["Playground","Elevation","Outlined","Square","Padding"];export{n as Elevation,s as Outlined,i as Padding,o as Playground,t as Square,C as __namedExportsOrder,_ as default};
