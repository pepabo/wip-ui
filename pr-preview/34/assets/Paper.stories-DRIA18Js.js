import{m as t}from"./iframe-DcXzXh8L.js";import"./preload-helper-Dp1pzeXC.js";function N(e){var a,r,u="";if(typeof e=="string"||typeof e=="number")u+=e;else if(typeof e=="object")if(Array.isArray(e)){var n=e.length;for(a=0;a<n;a++)e[a]&&(r=N(e[a]))&&(u&&(u+=" "),u+=r)}else for(r in e)e[r]&&(u&&(u+=" "),u+=r);return u}function g(){for(var e,a,r=0,u="",n=arguments.length;r<n;r++)(e=arguments[r])&&(a=N(e))&&(u&&(u+=" "),u+=a);return u}const x=e=>typeof e=="function";function $(...e){return e.some(x)?a=>g(e.map(r=>x(r)?r(a):r)):g(e)}const O="xxs";function f(e,a,r){if(a==null)return[];if(typeof a!="object")return[`-${e}-${a}`];const u={...a};return u.xxs===void 0&&r!==void 0&&(u.xxs=r),Object.entries(u).filter(([,n])=>n!==void 0).map(([n,o])=>n===O?`-${e}-${o}`:`-${e}-${n}-${o}`)}const i=({children:e,flexDirection:a="column",gap:r="m",alignItems:u="normal",justifyContent:n="normal",className:o})=>{const v=$("wip-stack",f("direction",a,"column"),`-align-${u}`,`-justify-${n}`,f("gap",r,"m"),o);return t.jsx("div",{className:v,children:e})};try{i.displayName="Stack",i.__docgenInfo={description:"",displayName:"Stack",props:{flexDirection:{defaultValue:{value:"column"},description:"子要素の並び方向。レスポンシブ対応",name:"flexDirection",required:!1,type:{name:"Responsive<StackFlexDirection>"}},gap:{defaultValue:{value:"m"},description:"子要素間のスペース。レスポンシブ対応",name:"gap",required:!1,type:{name:"Responsive<StackGapSize>"}},alignItems:{defaultValue:{value:"normal"},description:"交差軸方向の配置",name:"alignItems",required:!1,type:{name:"enum",value:[{value:'"center"'},{value:'"flex-start"'},{value:'"flex-end"'},{value:'"stretch"'}]}},justifyContent:{defaultValue:{value:"normal"},description:"主軸方向の配置",name:"justifyContent",required:!1,type:{name:"enum",value:[{value:'"center"'},{value:'"flex-start"'},{value:'"flex-end"'},{value:'"space-between"'}]}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}}}catch{}const R={xxs:"m",m:"l"};function s({elevation:e=0,outlined:a=e===0,square:r=!1,padding:u=R,className:n,...o}){const V=$("wip-paper",`wip-paper--elevation-${a?0:e}`,a&&"wip-paper--outlined",r&&"wip-paper--square",f("padding",u,"m"),n);return t.jsx("div",{className:V,...o})}try{s.displayName="Paper",s.__docgenInfo={description:"",displayName:"Paper",props:{elevation:{defaultValue:{value:"0"},description:"影の強さ（0-6）。値が大きいほど浮き上がって見える",name:"elevation",required:!1,type:{name:"enum",value:[{value:"0"},{value:"1"},{value:"2"},{value:"3"},{value:"4"},{value:"5"},{value:"6"}]}},outlined:{defaultValue:{value:"elevation === 0"},description:"trueにするとボーダー表示になり影が無効化される。elevation が 0 のときの既定は true",name:"outlined",required:!1,type:{name:"boolean"}},square:{defaultValue:{value:"false"},description:"trueにすると角丸を無効化する",name:"square",required:!1,type:{name:"boolean"}},padding:{defaultValue:{value:"{ xxs: 'm', m: 'l' }"},description:"面の内側の余白。レスポンシブ対応。既定は 900px 未満で m、それ以上で l",name:"padding",required:!1,type:{name:"Responsive<PaperPadding>"}}}}}catch{}const b=[0,1,2,3,4,5,6],I=["none","xxs","xs","s","m","l","xl","xxl"],z={title:"Components/Surfaces/Paper",component:s,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{elevation:{control:"select",options:b},outlined:{control:"boolean"},square:{control:"boolean"},padding:{control:"select",options:I}}},l={args:{children:"Paper",elevation:0,outlined:!0,square:!1}},c={name:"elevation",render:()=>t.jsx(i,{flexDirection:"row",gap:"s",children:b.map(e=>t.jsx(s,{elevation:e,children:e},e))})},d={name:"outlined",render:()=>t.jsxs(i,{flexDirection:"row",gap:"s",children:[t.jsx(s,{outlined:!0,children:"outlined"}),t.jsx(s,{outlined:!1,children:"outlined=false"})]})},p={name:"square",render:()=>t.jsx(s,{square:!0,children:"square"})},m={name:"padding",render:()=>t.jsx(i,{flexDirection:"row",gap:"s",alignItems:"flex-start",children:I.map(e=>t.jsx(s,{outlined:!0,padding:e,children:e},e))})};var E,D,y;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    children: 'Paper',
    elevation: 0,
    outlined: true,
    square: false
  }
}`,...(y=(D=l.parameters)==null?void 0:D.docs)==null?void 0:y.source}}};var B,F,P;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'elevation',
  render: () => <Stack flexDirection="row" gap="s">
      {elevations.map(elevation => <Paper key={elevation} elevation={elevation}>
          {elevation}
        </Paper>)}
    </Stack>
}`,...(P=(F=c.parameters)==null?void 0:F.docs)==null?void 0:P.source}}};var q,C,S;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'outlined',
  render: () => <Stack flexDirection="row" gap="s">
      <Paper outlined>outlined</Paper>
      <Paper outlined={false}>outlined=false</Paper>
    </Stack>
}`,...(S=(C=d.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};var _,j,A;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'square',
  render: () => <Paper square>square</Paper>
}`,...(A=(j=p.parameters)==null?void 0:j.docs)==null?void 0:A.source}}};var h,k,w;m.parameters={...m.parameters,docs:{...(h=m.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'padding',
  render: () => <Stack flexDirection="row" gap="s" alignItems="flex-start">
      {paddings.map(padding => <Paper key={padding} outlined padding={padding}>
          {padding}
        </Paper>)}
    </Stack>
}`,...(w=(k=m.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};const K=["Playground","Elevation","Outlined","Square","Padding"];export{c as Elevation,d as Outlined,m as Padding,l as Playground,p as Square,K as __namedExportsOrder,z as default};
