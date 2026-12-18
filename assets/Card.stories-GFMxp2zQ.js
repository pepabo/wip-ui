import{j as e}from"./iframe-BFqmpPnF.js";import{T as c}from"./index-DtEbRtp0.js";import{$ as O}from"./Link-BJ5ie3VD.js";import{c as T}from"./composeClassName-B5FnVyOf.js";import{S as s}from"./Stack-Bf8LdcQU.js";import"./preload-helper-Dp1pzeXC.js";import"./responsiveClasses-CaDhpJgV.js";import"./utils-D4b0SaOF.js";import"./mergeProps-CuVQWYws.js";import"./usePress-4cKSiuKL.js";import"./useFocusWithin-DRjhA6fX.js";import"./useFocusRing-DHBcBYLL.js";const r=({outlined:a=!0,elevation:q=0,padding:V="l",className:$,children:E,...I})=>e.jsx(O,{className:T("wip-card",a?"-outlined":`-elevation-${q}`,`-padding-${V}`,$),...I,children:E});try{r.displayName="Card",r.__docgenInfo={description:"",displayName:"Card",filePath:"/home/runner/work/wip-ui/wip-ui/src/Card/Card.tsx",methods:[],props:{href:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"}],description:"遷移先の URL",name:"href",parent:{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"},required:!0,tags:{},type:{name:"string"}},outlined:{defaultValue:{value:"true"},declarations:[{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"}],description:"true で枠線、false で影（elevation）で面を区切る",name:"outlined",parent:{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"},required:!1,tags:{},type:{name:"boolean"}},elevation:{defaultValue:{value:"0"},declarations:[{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"}],description:"影の強さ（0-6）。outlined が false のときだけ効く",name:"elevation",parent:{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"},required:!1,tags:{},type:{name:"enum",raw:"CardElevation",value:[{value:"0"},{value:"1"},{value:"2"},{value:"3"},{value:"4"},{value:"5"},{value:"6"}]}},padding:{defaultValue:{value:"l"},declarations:[{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"}],description:"面の余白",name:"padding",parent:{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"},required:!1,tags:{},type:{name:"enum",raw:"CardPadding",value:[{value:'"none"'},{value:'"s"'},{value:'"xxs"'},{value:'"xs"'},{value:'"m"'},{value:'"l"'},{value:'"xl"'},{value:'"xxl"'}]}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"}],description:"追加するクラス",name:"className",parent:{fileName:"wip-ui/src/Card/Card.tsx",name:"CardProps"},required:!1,tags:{},type:{name:"string"}},slot:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"}],description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"},required:!1,tags:{},type:{name:"string | null"}}},tags:{}}}catch{}const n=a=>e.jsxs(s,{gap:"s",children:[e.jsx(c,{component:"span",size:"l",fontWeight:"bold",children:a}),e.jsx(c,{component:"span",size:"s",color:"medium_emphasis",children:"メンバー 1 ・ キー 2"})]}),M={title:"Components/Surfaces/Card",component:r,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{outlined:{control:"boolean"},elevation:{control:"select",options:[0,1,2,3,4,5,6]},padding:{control:"select",options:["none","xxs","xs","s","m","l","xl","xxl"]},href:{control:"text"},isDisabled:{control:"boolean"}},args:{href:"#",children:n("prod-gateway")}},o={args:{outlined:!0,elevation:1,padding:"l",isDisabled:!1}},t={name:"outlined",render:()=>e.jsxs(s,{flexDirection:"row",gap:"m",children:[e.jsx(r,{href:"#",outlined:!0,children:n("outlined")}),e.jsx(r,{href:"#",outlined:!1,children:n("outlined={false}")})]})},i={name:"elevation",render:()=>e.jsx(s,{flexDirection:"row",gap:"m",children:[0,1,2,3,4,5,6].map(a=>e.jsx(r,{href:"#",outlined:!1,elevation:a,children:n(String(a))},a))})},d={name:"padding",render:()=>e.jsx(s,{flexDirection:"row",alignItems:"flex-start",gap:"m",children:["m","l","xl"].map(a=>e.jsx(r,{href:"#",padding:a,children:n(a)},a))})},l={name:"href",render:()=>e.jsx(s,{flexDirection:"row",gap:"m",children:e.jsx(r,{href:"#",children:n('href="#"')})})},p={name:"isDisabled",render:()=>e.jsx(r,{href:"#",isDisabled:!0,children:n("isDisabled")})},Q=["Playground","Outlined","Elevation","Padding","Href","IsDisabled"];var m,u,f;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    outlined: true,
    elevation: 1,
    padding: 'l',
    isDisabled: false
  }
}`,...(f=(u=o.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};var x,g,C;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'outlined',
  render: () => <Stack flexDirection="row" gap="m">
      <Card href="#" outlined>
        {body('outlined')}
      </Card>
      <Card href="#" outlined={false}>
        {body('outlined={false}')}
      </Card>
    </Stack>
}`,...(C=(g=t.parameters)==null?void 0:g.docs)==null?void 0:C.source}}};var h,v,y;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'elevation',
  render: () => <Stack flexDirection="row" gap="m">
      {([0, 1, 2, 3, 4, 5, 6] as const).map(elevation => <Card key={elevation} href="#" outlined={false} elevation={elevation}>
          {body(String(elevation))}
        </Card>)}
    </Stack>
}`,...(y=(v=i.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var w,b,S;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'padding',
  render: () => <Stack flexDirection="row" alignItems="flex-start" gap="m">
      {(['m', 'l', 'xl'] as const).map(padding => <Card key={padding} href="#" padding={padding}>
          {body(padding)}
        </Card>)}
    </Stack>
}`,...(S=(b=d.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};var D,N,P;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'href',
  render: () => <Stack flexDirection="row" gap="m">
      <Card href="#">{body('href="#"')}</Card>
    </Stack>
}`,...(P=(N=l.parameters)==null?void 0:N.docs)==null?void 0:P.source}}};var j,_,k;p.parameters={...p.parameters,docs:{...(j=p.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Card href="#" isDisabled>
      {body('isDisabled')}
    </Card>
}`,...(k=(_=p.parameters)==null?void 0:_.docs)==null?void 0:k.source}}};export{i as Elevation,l as Href,p as IsDisabled,t as Outlined,d as Padding,o as Playground,Q as __namedExportsOrder,M as default};
