import{j as e}from"./iframe-C0zGq5jK.js";import"./index-BeRhJO2D.js";import{I as N}from"./index-9kPUWS4G.js";import{c as m}from"./composeClassName-B5FnVyOf.js";import{S as y}from"./Stack-qI0BHF-d.js";import{B as P}from"./Button-Bf1_dM-v.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-Qh7Lo5c-.js";import"./utils-BnghVX2u.js";import"./mergeProps-CYUUzslJ.js";import"./usePress-Civ4GJ1R.js";import"./useFocusWithin-BOZ2yFTM.js";import"./useFocusRing-wdyzTZfe.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-DGsiKw1W.js";import"./Hidden-DFlEJ-Px.js";import"./useButton-DQFKSbhB.js";const r=({appearance:a="white",position:n="relative",className:i,children:t,..._})=>{const j=m("wip-app-bar",`-appearance-${a}`,`-position-${n}`,i);return e.jsx("header",{className:j,..._,children:e.jsx("div",{className:"_content",children:t})})};try{r.displayName="AppBar",r.__docgenInfo={description:"",displayName:"AppBar",filePath:"/home/runner/work/wip-ui/wip-ui/src/AppBar/AppBar.tsx",methods:[],props:{appearance:{defaultValue:{value:"white"},declarations:[{fileName:"wip-ui/src/AppBar/AppBar.tsx",name:"Props"}],description:"AppBarの外観スタイル",name:"appearance",parent:{fileName:"wip-ui/src/AppBar/AppBar.tsx",name:"Props"},required:!1,tags:{},type:{name:"enum",raw:'"transparent" | "white" | "filled"',value:[{value:'"transparent"'},{value:'"white"'},{value:'"filled"'}]}},position:{defaultValue:{value:"relative"},declarations:[{fileName:"wip-ui/src/AppBar/AppBar.tsx",name:"Props"}],description:"AppBarの配置方法",name:"position",parent:{fileName:"wip-ui/src/AppBar/AppBar.tsx",name:"Props"},required:!1,tags:{},type:{name:"enum",raw:'"fixed" | "relative"',value:[{value:'"fixed"'},{value:'"relative"'}]}}},tags:{}}}catch{}const l=({children:a,className:n,...i})=>{const t=m("wip-app-bar-leading",n);return e.jsx("div",{className:t,...i,children:a})};try{l.displayName="AppBarLeading",l.__docgenInfo={description:"",displayName:"AppBarLeading",filePath:"/home/runner/work/wip-ui/wip-ui/src/AppBar/AppBarLeading.tsx",methods:[],props:{},tags:{}}}catch{}const d=({children:a,className:n,...i})=>{const t=m("wip-app-bar-trailing",n);return e.jsx("div",{className:t,...i,children:a})};try{d.displayName="AppBarTrailing",d.__docgenInfo={description:"",displayName:"AppBarTrailing",filePath:"/home/runner/work/wip-ui/wip-ui/src/AppBar/AppBarTrailing.tsx",methods:[],props:{},tags:{}}}catch{}const G={title:"Components/Navigation/AppBar",component:r,parameters:{layout:"fullscreen"},tags:["autodocs"],argTypes:{appearance:{control:"select",options:["filled","white","transparent"]},position:{control:"select",options:["relative","fixed"]},children:{control:!1}}},k=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="32"><rect width="120" height="32" rx="4" fill="#888"/></svg>')}`,p=e.jsxs(e.Fragment,{children:[e.jsx(l,{children:e.jsx("a",{href:"/",children:e.jsx("img",{src:k,alt:"サービス名"})})}),e.jsx(d,{children:e.jsx(P,{iconOnly:!0,appearance:"transparent","aria-label":"メニュー",children:e.jsx(N,{name:"menu","aria-hidden":"true"})})})]}),s={args:{appearance:"white",position:"relative",children:p}},o={name:"appearance",render:()=>e.jsxs(y,{gap:"s",children:[e.jsx(r,{appearance:"filled",children:p}),e.jsx(r,{appearance:"white",children:p}),e.jsx("div",{style:{background:"#333"},children:e.jsx(r,{appearance:"transparent",children:p})})]})},c={name:"position",render:()=>e.jsxs(y,{gap:"s",children:[e.jsxs("div",{style:{transform:"translateZ(0)",height:"160px",overflow:"auto"},children:[e.jsx(r,{position:"relative",children:p}),e.jsx("div",{style:{height:"400px",padding:"16px"},children:"relative"})]}),e.jsxs("div",{style:{transform:"translateZ(0)",height:"160px",overflow:"auto"},children:[e.jsx(r,{position:"fixed",children:p}),e.jsx("div",{style:{height:"400px",padding:"16px",paddingTop:"80px"},children:"fixed"})]})]})},H=["Playground","Appearance","Position"];var h,g,u;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    appearance: 'white',
    position: 'relative',
    children
  }
}`,...(u=(g=s.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var x,v,f;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'appearance',
  render: () => <Stack gap="s">
      <AppBar appearance="filled">{children}</AppBar>
      <AppBar appearance="white">{children}</AppBar>
      <div style={{
      background: '#333'
    }}>
        <AppBar appearance="transparent">{children}</AppBar>
      </div>
    </Stack>
}`,...(f=(v=o.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var A,B,w;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(w=(B=c.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};export{o as Appearance,s as Playground,c as Position,H as __namedExportsOrder,G as default};
