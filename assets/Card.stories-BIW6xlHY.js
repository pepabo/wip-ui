import{j as e}from"./iframe-BcGYFU0x.js";import{T as c}from"./index-D9OSRl2v.js";import{$ as V}from"./Link-CDHVVDQv.js";import{P as I}from"./Paper-NchJYaEr.js";import{c as $}from"./composeClassName-B5FnVyOf.js";import{S as s}from"./Stack-DHAquIqg.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-BiMpZlgm.js";import"./usePress-DoQUN6Ez.js";import"./useFocusRing-D62y0OnM.js";const r=({outlined:a=!0,elevation:A,padding:B="l",className:N,children:P,...q})=>e.jsx(I,{outlined:a,elevation:A,className:$("wip-card",`-padding-${B}`,N),children:e.jsx(V,{className:"_action-area",...q,children:P})});try{r.displayName="Card",r.__docgenInfo={description:"",displayName:"Card",props:{href:{defaultValue:null,description:"遷移先の URL",name:"href",required:!0,type:{name:"string"}},outlined:{defaultValue:{value:"true"},description:"true で枠線、false で影（elevation）で面を区切る",name:"outlined",required:!1,type:{name:"boolean"}},elevation:{defaultValue:null,description:"影の強さ（0-6）。outlined が false のときだけ効く",name:"elevation",required:!1,type:{name:"enum",value:[{value:"0"},{value:"1"},{value:"2"},{value:"3"},{value:"4"},{value:"5"},{value:"6"}]}},padding:{defaultValue:{value:"l"},description:"面の余白。Paper の padding と同じ段",name:"padding",required:!1,type:{name:"enum",value:[{value:'"none"'},{value:'"s"'},{value:'"xxs"'},{value:'"xs"'},{value:'"m"'},{value:'"l"'},{value:'"xl"'},{value:'"xxl"'}]}},className:{defaultValue:null,description:"追加するクラス",name:"className",required:!1,type:{name:"string"}},slot:{defaultValue:null,description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",required:!1,type:{name:"string | null"}}}}}catch{}const o=a=>e.jsxs(s,{gap:"s",children:[e.jsx(c,{component:"span",size:"l",fontWeight:"bold",children:a}),e.jsx(c,{component:"span",size:"s",color:"medium_emphasis",children:"メンバー 1 ・ キー 2"})]}),K={title:"Components/Surfaces/Card",component:r,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{outlined:{control:"boolean"},elevation:{control:"select",options:[0,1,2,3,4,5,6]},padding:{control:"select",options:["none","xxs","xs","s","m","l","xl","xxl"]},href:{control:"text"},isDisabled:{control:"boolean"}},args:{href:"#",children:o("prod-gateway")}},n={args:{outlined:!0,elevation:1,padding:"l",isDisabled:!1}},t={name:"outlined",render:()=>e.jsxs(s,{flexDirection:"row",gap:"m",children:[e.jsx(r,{href:"#",outlined:!0,children:o("outlined")}),e.jsx(r,{href:"#",outlined:!1,children:o("outlined={false}")})]})},l={name:"elevation",render:()=>e.jsx(s,{flexDirection:"row",gap:"m",children:[0,1,2,3,4,5,6].map(a=>e.jsx(r,{href:"#",outlined:!1,elevation:a,children:o(String(a))},a))})},d={name:"padding",render:()=>e.jsx(s,{flexDirection:"row",alignItems:"flex-start",gap:"m",children:["m","l","xl"].map(a=>e.jsx(r,{href:"#",padding:a,children:o(a)},a))})},i={name:"href",render:()=>e.jsx(s,{flexDirection:"row",gap:"m",children:e.jsx(r,{href:"#",children:o('href="#"')})})},u={name:"isDisabled",render:()=>e.jsx(r,{href:"#",isDisabled:!0,children:o("isDisabled")})};var p,m,f;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    outlined: true,
    elevation: 1,
    padding: 'l',
    isDisabled: false
  }
}`,...(f=(m=n.parameters)==null?void 0:m.docs)==null?void 0:f.source}}};var g,x,h;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'outlined',
  render: () => <Stack flexDirection="row" gap="m">
      <Card href="#" outlined>
        {body('outlined')}
      </Card>
      <Card href="#" outlined={false}>
        {body('outlined={false}')}
      </Card>
    </Stack>
}`,...(h=(x=t.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var v,y,D;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'elevation',
  render: () => <Stack flexDirection="row" gap="m">
      {([0, 1, 2, 3, 4, 5, 6] as const).map(elevation => <Card key={elevation} href="#" outlined={false} elevation={elevation}>
          {body(String(elevation))}
        </Card>)}
    </Stack>
}`,...(D=(y=l.parameters)==null?void 0:y.docs)==null?void 0:D.source}}};var b,C,S;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'padding',
  render: () => <Stack flexDirection="row" alignItems="flex-start" gap="m">
      {(['m', 'l', 'xl'] as const).map(padding => <Card key={padding} href="#" padding={padding}>
          {body(padding)}
        </Card>)}
    </Stack>
}`,...(S=(C=d.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};var j,F,_;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'href',
  render: () => <Stack flexDirection="row" gap="m">
      <Card href="#">{body('href="#"')}</Card>
    </Stack>
}`,...(_=(F=i.parameters)==null?void 0:F.docs)==null?void 0:_.source}}};var k,w,E;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Card href="#" isDisabled>
      {body('isDisabled')}
    </Card>
}`,...(E=(w=u.parameters)==null?void 0:w.docs)==null?void 0:E.source}}};const M=["Playground","Outlined","Elevation","Padding","Href","IsDisabled"];export{l as Elevation,i as Href,u as IsDisabled,t as Outlined,d as Padding,n as Playground,M as __namedExportsOrder,K as default};
