import{j as e}from"./iframe-CLYUek00.js";import"./index-DxWbdTM8.js";import{I as P}from"./index-DG7OTWKo.js";import{c as m}from"./composeClassName-B5FnVyOf.js";import{S as y}from"./Stack-AJ7_P2ge.js";import{B as k}from"./Button-BG2NdyhA.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-7Co0hODb.js";import"./utils-BxavAjYh.js";import"./mergeProps-D9y2mJGe.js";import"./usePress-BOITKCBh.js";import"./useFocusWithin-iVJRaAaG.js";import"./useFocusRing-Ct5AxVco.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-6VE6_Av2.js";import"./Hidden-CzeIUNwD.js";import"./useButton-DlMeLMyT.js";const r=({appearance:a="white",position:p="relative",className:n,children:t,...j})=>{const N=m("wip-app-bar",`-appearance-${a}`,`-position-${p}`,n);return e.jsx("header",{className:N,...j,children:e.jsx("div",{className:"_content",children:t})})};try{r.displayName="AppBar",r.__docgenInfo={description:"",displayName:"AppBar",filePath:"/home/runner/work/wip-ui/wip-ui/src/AppBar/AppBar.tsx",methods:[],props:{appearance:{defaultValue:{value:"white"},declarations:[{fileName:"wip-ui/src/AppBar/AppBar.tsx",name:"Props"}],description:"AppBarの外観スタイル",name:"appearance",parent:{fileName:"wip-ui/src/AppBar/AppBar.tsx",name:"Props"},required:!1,tags:{},type:{name:"enum",raw:'"transparent" | "white"',value:[{value:'"transparent"'},{value:'"white"'}]}},position:{defaultValue:{value:"relative"},declarations:[{fileName:"wip-ui/src/AppBar/AppBar.tsx",name:"Props"}],description:"AppBarの配置方法",name:"position",parent:{fileName:"wip-ui/src/AppBar/AppBar.tsx",name:"Props"},required:!1,tags:{},type:{name:"enum",raw:'"fixed" | "relative"',value:[{value:'"fixed"'},{value:'"relative"'}]}}},tags:{}}}catch{}const l=({children:a,className:p,...n})=>{const t=m("wip-app-bar-leading",p);return e.jsx("div",{className:t,...n,children:a})};try{l.displayName="AppBarLeading",l.__docgenInfo={description:"",displayName:"AppBarLeading",filePath:"/home/runner/work/wip-ui/wip-ui/src/AppBar/AppBarLeading.tsx",methods:[],props:{},tags:{}}}catch{}const d=({children:a,className:p,...n})=>{const t=m("wip-app-bar-trailing",p);return e.jsx("div",{className:t,...n,children:a})};try{d.displayName="AppBarTrailing",d.__docgenInfo={description:"",displayName:"AppBarTrailing",filePath:"/home/runner/work/wip-ui/wip-ui/src/AppBar/AppBarTrailing.tsx",methods:[],props:{},tags:{}}}catch{}const H={title:"Components/Navigation/AppBar",component:r,parameters:{layout:"fullscreen"},tags:["autodocs"],argTypes:{appearance:{control:"select",options:["white","transparent"]},position:{control:"select",options:["relative","fixed"]},children:{control:!1}}},S=a=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="32"><text x="0" y="23" font-family="sans-serif" font-size="20" font-weight="bold" fill="${a}">LOGO</text></svg>`)}`,_=a=>e.jsxs(e.Fragment,{children:[e.jsx(l,{children:e.jsx("a",{href:"/",children:e.jsx("img",{src:S(a),alt:"サービス名"})})}),e.jsx(d,{children:e.jsx(k,{iconOnly:!0,appearance:"transparent","aria-label":"メニュー",children:e.jsx(P,{name:"menu","aria-hidden":"true"})})})]}),c=_("#141414"),i={args:{appearance:"white",position:"relative",children:c}},s={name:"appearance",render:()=>e.jsxs(y,{gap:"s",children:[e.jsx(r,{appearance:"white",children:c}),e.jsx("div",{style:{background:"#333"},children:e.jsx(r,{appearance:"transparent",children:_("#fff")})})]})},o={name:"position",render:()=>e.jsxs(y,{gap:"s",children:[e.jsxs("div",{style:{transform:"translateZ(0)",height:"160px",overflow:"auto"},children:[e.jsx(r,{position:"relative",children:c}),e.jsx("div",{style:{height:"400px",padding:"16px"},children:"relative"})]}),e.jsxs("div",{style:{transform:"translateZ(0)",height:"160px",overflow:"auto"},children:[e.jsx(r,{position:"fixed",children:c}),e.jsx("div",{style:{height:"400px",padding:"16px",paddingTop:"80px"},children:"fixed"})]})]})},J=["Playground","Appearance","Position"];var h,g,x;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    appearance: 'white',
    position: 'relative',
    children
  }
}`,...(x=(g=i.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var u,f,v;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'appearance',
  render: () => <Stack gap="s">
      <AppBar appearance="white">{children}</AppBar>
      <div style={{
      background: '#333'
    }}>
        <AppBar appearance="transparent">{childrenOf('#fff')}</AppBar>
      </div>
    </Stack>
}`,...(v=(f=s.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var w,A,B;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'position',
  render: () => <Stack gap="s">
      <div style={{
      transform: 'translateZ(0)',
      height: '160px',
      overflow: 'auto'
    }}>
        <AppBar position="relative">{children}</AppBar>
        <div style={{
        height: '400px',
        padding: '16px'
      }}>relative</div>
      </div>
      <div style={{
      transform: 'translateZ(0)',
      height: '160px',
      overflow: 'auto'
    }}>
        <AppBar position="fixed">{children}</AppBar>
        <div style={{
        height: '400px',
        padding: '16px',
        paddingTop: '80px'
      }}>fixed</div>
      </div>
    </Stack>
}`,...(B=(A=o.parameters)==null?void 0:A.docs)==null?void 0:B.source}}};export{s as Appearance,i as Playground,o as Position,J as __namedExportsOrder,H as default};
