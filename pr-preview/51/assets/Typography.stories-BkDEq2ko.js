import{m as e}from"./iframe-DWso5XTD.js";import"./preload-helper-Dp1pzeXC.js";function q(a){var s,n,r="";if(typeof a=="string"||typeof a=="number")r+=a;else if(typeof a=="object")if(Array.isArray(a)){var t=a.length;for(s=0;s<t;s++)a[s]&&(n=q(a[s]))&&(r&&(r+=" "),r+=n)}else for(n in a)a[n]&&(r&&(r+=" "),r+=n);return r}function w(){for(var a,s,n=0,r="",t=arguments.length;n<t;n++)(a=arguments[n])&&(s=q(a))&&(r&&(r+=" "),r+=s);return r}const I="xxs";function x(a,s,n){if(s==null)return[];if(typeof s!="object")return[`-${a}-${s}`];const r={...s};return r.xxs===void 0&&n!==void 0&&(r.xxs=n),Object.entries(r).filter(([,t])=>t!==void 0).map(([t,p])=>t===I?`-${a}-${p}`:`-${a}-${t}-${p}`)}const i=({children:a,flexDirection:s="column",gap:n="m",alignItems:r="normal",justifyContent:t="normal",className:p})=>{const h=w("wip-stack",x("direction",s,"column"),`-align-${r}`,`-justify-${t}`,x("gap",n,"m"),p);return e.jsx("div",{className:h,children:a})};try{i.displayName="Stack",i.__docgenInfo={description:"",displayName:"Stack",props:{flexDirection:{defaultValue:{value:"column"},description:"子要素の並び方向。レスポンシブ対応",name:"flexDirection",required:!1,type:{name:"Responsive<StackFlexDirection>"}},gap:{defaultValue:{value:"m"},description:"子要素間のスペース。レスポンシブ対応",name:"gap",required:!1,type:{name:"Responsive<StackGapSize>"}},alignItems:{defaultValue:{value:"normal"},description:"交差軸方向の配置",name:"alignItems",required:!1,type:{name:"enum",value:[{value:'"center"'},{value:'"flex-start"'},{value:'"flex-end"'},{value:'"stretch"'}]}},justifyContent:{defaultValue:{value:"normal"},description:"主軸方向の配置",name:"justifyContent",required:!1,type:{name:"enum",value:[{value:'"center"'},{value:'"flex-start"'},{value:'"flex-end"'},{value:'"space-between"'}]}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}}}catch{}const o=({children:a,size:s="m",density:n="normal",fontWeight:r="normal",color:t="high_emphasis",component:p="p",className:h})=>{const V=w("wip-typography",x("size",s,"m"),`-density-${n}`,`-font-weight-${r}`,`-color-${t}`,h);return e.jsx(p,{className:V,children:a})};try{o.displayName="Typography",o.__docgenInfo={description:"",displayName:"Typography",props:{size:{defaultValue:{value:"m"},description:"テキストのサイズ。レスポンシブ対応でブレークポイントごとに指定可能",name:"size",required:!1,type:{name:"Responsive<TypographySize>"}},density:{defaultValue:{value:"normal"},description:"行間の密度",name:"density",required:!1,type:{name:"enum",value:[{value:'"comfort"'},{value:'"normal"'},{value:'"dense"'}]}},fontWeight:{defaultValue:{value:"normal"},description:"フォントの太さ",name:"fontWeight",required:!1,type:{name:"enum",value:[{value:'"normal"'},{value:'"bold"'}]}},color:{defaultValue:{value:"high_emphasis"},description:"テキストのセマンティックカラー",name:"color",required:!1,type:{name:"enum",value:[{value:'"high_emphasis"'},{value:'"medium_emphasis"'},{value:'"low_emphasis"'},{value:'"informative"'},{value:'"positive"'},{value:'"notice"'},{value:'"negative"'}]}},component:{defaultValue:{value:"p"},description:"レンダリングするHTML要素",name:"component",required:!1,type:{name:"ElementType"}}}}}catch{}const P={title:"Components/Data Display/Typography",component:o,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{size:{control:"select",options:["xxs","xs","s","m","l","xl","xxl","xxxl"]},density:{control:"select",options:["comfort","normal","dense"]},fontWeight:{control:"select",options:["normal","bold"]},color:{control:"select",options:["high_emphasis","medium_emphasis","low_emphasis","informative","positive","notice","negative"]}},args:{children:"テキスト"}},g="ご利用中のサービスの料金プランは、管理画面からいつでも変更できます。変更後のプランは翌月1日から適用され、日割りでの精算は行いません。",u={args:{size:"m",density:"normal",fontWeight:"normal",color:"high_emphasis",component:"p"}},l={name:"size",render:()=>e.jsxs(i,{gap:"s",children:[e.jsx(o,{size:"xxs",children:"xxs"}),e.jsx(o,{size:"xs",children:"xs"}),e.jsx(o,{size:"s",children:"s"}),e.jsx(o,{size:"m",children:"m"}),e.jsx(o,{size:"l",children:"l"}),e.jsx(o,{size:"xl",children:"xl"}),e.jsx(o,{size:"xxl",children:"xxl"}),e.jsx(o,{size:"xxxl",children:"xxxl"})]})},c={name:"density",render:()=>e.jsxs(i,{gap:"s",children:[e.jsxs(o,{density:"comfort",children:["comfort: ",g]}),e.jsxs(o,{density:"normal",children:["normal: ",g]}),e.jsxs(o,{density:"dense",children:["dense: ",g]})]})},m={name:"fontWeight",render:()=>e.jsxs(i,{gap:"s",children:[e.jsx(o,{fontWeight:"normal",children:"normal"}),e.jsx(o,{fontWeight:"bold",children:"bold"})]})},y={name:"color",render:()=>e.jsxs(i,{gap:"s",children:[e.jsx(o,{color:"high_emphasis",children:"high_emphasis"}),e.jsx(o,{color:"medium_emphasis",children:"medium_emphasis"}),e.jsx(o,{color:"low_emphasis",children:"low_emphasis"}),e.jsx(o,{color:"informative",children:"informative"}),e.jsx(o,{color:"positive",children:"positive"}),e.jsx(o,{color:"notice",children:"notice"}),e.jsx(o,{color:"negative",children:"negative"})]})},d={name:"component",render:()=>e.jsxs(i,{gap:"s",children:[e.jsx(o,{component:"h2",size:"xl",fontWeight:"bold",children:"h2"}),e.jsx(o,{component:"p",children:"p"}),e.jsx(o,{component:"span",children:"span"})]})};var f,v,T;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    size: 'm',
    density: 'normal',
    fontWeight: 'normal',
    color: 'high_emphasis',
    component: 'p'
  }
}`,...(T=(v=u.parameters)==null?void 0:v.docs)==null?void 0:T.source}}};var _,j,E;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack gap="s">
      <Typography size="xxs">xxs</Typography>
      <Typography size="xs">xs</Typography>
      <Typography size="s">s</Typography>
      <Typography size="m">m</Typography>
      <Typography size="l">l</Typography>
      <Typography size="xl">xl</Typography>
      <Typography size="xxl">xxl</Typography>
      <Typography size="xxxl">xxxl</Typography>
    </Stack>
}`,...(E=(j=l.parameters)==null?void 0:j.docs)==null?void 0:E.source}}};var D,B,z;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'density',
  render: () => <Stack gap="s">
      <Typography density="comfort">comfort: {longText}</Typography>
      <Typography density="normal">normal: {longText}</Typography>
      <Typography density="dense">dense: {longText}</Typography>
    </Stack>
}`,...(z=(B=c.parameters)==null?void 0:B.docs)==null?void 0:z.source}}};var C,F,S;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'fontWeight',
  render: () => <Stack gap="s">
      <Typography fontWeight="normal">normal</Typography>
      <Typography fontWeight="bold">bold</Typography>
    </Stack>
}`,...(S=(F=m.parameters)==null?void 0:F.docs)==null?void 0:S.source}}};var A,k,W;y.parameters={...y.parameters,docs:{...(A=y.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack gap="s">
      <Typography color="high_emphasis">high_emphasis</Typography>
      <Typography color="medium_emphasis">medium_emphasis</Typography>
      <Typography color="low_emphasis">low_emphasis</Typography>
      <Typography color="informative">informative</Typography>
      <Typography color="positive">positive</Typography>
      <Typography color="notice">notice</Typography>
      <Typography color="negative">negative</Typography>
    </Stack>
}`,...(W=(k=y.parameters)==null?void 0:k.docs)==null?void 0:W.source}}};var b,$,N;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'component',
  render: () => <Stack gap="s">
      <Typography component="h2" size="xl" fontWeight="bold">
        h2
      </Typography>
      <Typography component="p">p</Typography>
      <Typography component="span">span</Typography>
    </Stack>
}`,...(N=($=d.parameters)==null?void 0:$.docs)==null?void 0:N.source}}};const G=["Playground","Size","Density","FontWeight","Color","Component"];export{y as Color,d as Component,c as Density,m as FontWeight,u as Playground,l as Size,G as __namedExportsOrder,P as default};
