import{m as t}from"./iframe-BZD2jzYh.js";import"./preload-helper-Dp1pzeXC.js";function k(e){var u,r,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var n=e.length;for(u=0;u<n;u++)e[u]&&(r=k(e[u]))&&(a&&(a+=" "),a+=r)}else for(r in e)e[r]&&(a&&(a+=" "),a+=r);return a}function w(){for(var e,u,r=0,a="",n=arguments.length;r<n;r++)(e=arguments[r])&&(u=k(e))&&(a&&(a+=" "),a+=u);return a}const I="xxs";function f(e,u,r){if(u==null)return[];if(typeof u!="object")return[`-${e}-${u}`];const a={...u};return a.xxs===void 0&&r!==void 0&&(a.xxs=r),Object.entries(a).filter(([,n])=>n!==void 0).map(([n,o])=>n===I?`-${e}-${o}`:`-${e}-${n}-${o}`)}const l=({children:e,flexDirection:u="column",gap:r="m",alignItems:a="normal",justifyContent:n="normal",className:o})=>{const v=w("wip-stack",f("direction",u,"column"),`-align-${a}`,`-justify-${n}`,f("gap",r,"m"),o);return t.jsx("div",{className:v,children:e})};try{l.displayName="Stack",l.__docgenInfo={description:"",displayName:"Stack",props:{flexDirection:{defaultValue:{value:"column"},description:"子要素の並び方向。レスポンシブ対応",name:"flexDirection",required:!1,type:{name:"Responsive<StackFlexDirection>"}},gap:{defaultValue:{value:"m"},description:"子要素間のスペース。レスポンシブ対応",name:"gap",required:!1,type:{name:"Responsive<StackGapSize>"}},alignItems:{defaultValue:{value:"normal"},description:"交差軸方向の配置",name:"alignItems",required:!1,type:{name:"enum",value:[{value:'"center"'},{value:'"flex-start"'},{value:'"flex-end"'},{value:'"stretch"'}]}},justifyContent:{defaultValue:{value:"normal"},description:"主軸方向の配置",name:"justifyContent",required:!1,type:{name:"enum",value:[{value:'"center"'},{value:'"flex-start"'},{value:'"flex-end"'},{value:'"space-between"'}]}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}}}catch{}const V={xxs:"m",m:"l"};function s({elevation:e=0,outlined:u=e===0,square:r=!1,padding:a=V,className:n,...o}){const b=w("wip-paper",`wip-paper--elevation-${u?0:e}`,u&&"wip-paper--outlined",r&&"wip-paper--square",f("padding",a,"m"),n);return t.jsx("div",{className:b,...o})}try{s.displayName="Paper",s.__docgenInfo={description:"",displayName:"Paper",props:{elevation:{defaultValue:{value:"0"},description:"影の強さ（0-6）。値が大きいほど浮き上がって見える",name:"elevation",required:!1,type:{name:"enum",value:[{value:"0"},{value:"1"},{value:"2"},{value:"3"},{value:"4"},{value:"5"},{value:"6"}]}},outlined:{defaultValue:{value:"elevation === 0"},description:"trueにするとボーダー表示になり影が無効化される。elevation が 0 のときの既定は true",name:"outlined",required:!1,type:{name:"boolean"}},square:{defaultValue:{value:"false"},description:"trueにすると角丸を無効化する",name:"square",required:!1,type:{name:"boolean"}},padding:{defaultValue:{value:"{ xxs: 'm', m: 'l' }"},description:"面の内側の余白。レスポンシブ対応。既定は 900px 未満で m、それ以上で l",name:"padding",required:!1,type:{name:"Responsive<PaperPadding>"}}}}}catch{}const N=[0,1,2,3,4,5,6],$=["none","xxs","xs","s","m","l","xl","xxl"],T={title:"Components/Surfaces/Paper",component:s,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{elevation:{control:"select",options:N},outlined:{control:"boolean"},square:{control:"boolean"},padding:{control:"select",options:$}}},i={args:{children:"Paper",elevation:0,outlined:!0,square:!1}},d={name:"elevation",render:()=>t.jsx(l,{flexDirection:"row",gap:"s",children:N.map(e=>t.jsx(s,{elevation:e,children:e},e))})},c={name:"outlined",render:()=>t.jsxs(l,{flexDirection:"row",gap:"s",children:[t.jsx(s,{outlined:!0,children:"outlined"}),t.jsx(s,{outlined:!1,children:"outlined=false"})]})},p={name:"square",render:()=>t.jsx(s,{square:!0,children:"square"})},m={name:"padding",render:()=>t.jsx(l,{flexDirection:"row",gap:"s",alignItems:"flex-start",children:$.map(e=>t.jsx(s,{outlined:!0,padding:e,children:e},e))})};var g,x,E;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    children: 'Paper',
    elevation: 0,
    outlined: true,
    square: false
  }
}`,...(E=(x=i.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};var D,B,y;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'elevation',
  render: () => <Stack flexDirection="row" gap="s">
      {elevations.map(elevation => <Paper key={elevation} elevation={elevation}>
          {elevation}
        </Paper>)}
    </Stack>
}`,...(y=(B=d.parameters)==null?void 0:B.docs)==null?void 0:y.source}}};var F,P,q;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'outlined',
  render: () => <Stack flexDirection="row" gap="s">
      <Paper outlined>outlined</Paper>
      <Paper outlined={false}>outlined=false</Paper>
    </Stack>
}`,...(q=(P=c.parameters)==null?void 0:P.docs)==null?void 0:q.source}}};var C,S,_;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'square',
  render: () => <Paper square>square</Paper>
}`,...(_=(S=p.parameters)==null?void 0:S.docs)==null?void 0:_.source}}};var j,A,h;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'padding',
  render: () => <Stack flexDirection="row" gap="s" alignItems="flex-start">
      {paddings.map(padding => <Paper key={padding} outlined padding={padding}>
          {padding}
        </Paper>)}
    </Stack>
}`,...(h=(A=m.parameters)==null?void 0:A.docs)==null?void 0:h.source}}};const G=["Playground","Elevation","Outlined","Square","Padding"];export{d as Elevation,c as Outlined,m as Padding,i as Playground,p as Square,G as __namedExportsOrder,T as default};
