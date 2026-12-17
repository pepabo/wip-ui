import{j as e,r as p}from"./iframe-DK2WiT8g.js";import{I as s}from"./index-DWCTwBTn.js";import{T as U}from"./index-Cn_OWNhq.js";import{c as z}from"./composeClassName-B5FnVyOf.js";import{S as H}from"./Stack-BDOARcmS.js";import{$ as M}from"./Link-C8eVzC5J.js";import{$ as G}from"./VisuallyHidden-BFW1K5x_.js";import{d as J}from"./usePress-CC6iRcnX.js";import"./preload-helper-Dp1pzeXC.js";import"./responsiveClasses-CaDhpJgV.js";import"./utils-P62gOCOO.js";import"./mergeProps-C4RU29S7.js";import"./useFocusRing-Dnjoc6zC.js";import"./useFocusWithin-axDjvyfP.js";const t=({children:i,className:a,...r})=>e.jsx("nav",{className:z("wip-side-navigation",a),...r,children:e.jsx("ul",{className:"_list",children:i})});try{t.displayName="SideNavigation",t.__docgenInfo={description:"",displayName:"SideNavigation",filePath:"/home/runner/work/wip-ui/wip-ui/src/SideNavigation/SideNavigation.tsx",methods:[],props:{"aria-label":{defaultValue:null,declarations:[{fileName:"wip-ui/src/SideNavigation/SideNavigation.tsx",name:"SideNavigationProps"}],description:"ナビゲーションの名前。読み上げで、ほかのナビゲーションと区別するために使う",name:"aria-label",parent:{fileName:"wip-ui/src/SideNavigation/SideNavigation.tsx",name:"SideNavigationProps"},required:!0,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"wip-ui/src/SideNavigation/SideNavigation.tsx",name:"SideNavigationProps"}],description:"SideNavigationItem と SideNavigationSection",name:"children",parent:{fileName:"wip-ui/src/SideNavigation/SideNavigation.tsx",name:"SideNavigationProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const n=({isCurrent:i=!1,leading:a,trailing:r,className:N,children:W,...f})=>{const S=f.target==="_blank";return e.jsx("li",{className:"wip-side-navigation-item",children:e.jsxs(M,{className:z("_link",N),"aria-current":i===!0?"page":i||void 0,...f,children:[a&&e.jsx("span",{className:"_leading","aria-hidden":"true",children:a}),e.jsxs("span",{className:"_label",children:[W,S&&e.jsx(G,{elementType:"span",children:"（新しいタブで開く）"})]}),(r||S)&&e.jsxs("span",{className:"_trailing","aria-hidden":"true",children:[r,S&&e.jsx(s,{name:"launch"})]})]})})};try{n.displayName="SideNavigationItem",n.__docgenInfo={description:"",displayName:"SideNavigationItem",filePath:"/home/runner/work/wip-ui/wip-ui/src/SideNavigation/SideNavigationItem.tsx",methods:[],props:{isCurrent:{defaultValue:{value:"false"},declarations:[{fileName:"wip-ui/src/SideNavigation/SideNavigationItem.tsx",name:"SideNavigationItemProps"}],description:"現在地。true（= 'page'）は今表示しているページの項目、'true' は下の階層のページを表示しているときの親の項目",name:"isCurrent",parent:{fileName:"wip-ui/src/SideNavigation/SideNavigationItem.tsx",name:"SideNavigationItemProps"},required:!1,tags:{},type:{name:'boolean | "true" | "page"'}},leading:{defaultValue:null,declarations:[{fileName:"wip-ui/src/SideNavigation/SideNavigationItem.tsx",name:"SideNavigationItemProps"}],description:"項目の先頭に表示するアイコン",name:"leading",parent:{fileName:"wip-ui/src/SideNavigation/SideNavigationItem.tsx",name:"SideNavigationItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},trailing:{defaultValue:null,declarations:[{fileName:"wip-ui/src/SideNavigation/SideNavigationItem.tsx",name:"SideNavigationItemProps"}],description:"項目の末尾に表示するアイコン",name:"trailing",parent:{fileName:"wip-ui/src/SideNavigation/SideNavigationItem.tsx",name:"SideNavigationItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"ClassNameOrFunction<LinkRenderProps>"}},style:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"StyleOrFunction<LinkRenderProps>"}},slot:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"}],description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"},required:!1,tags:{},type:{name:"string | null"}}},tags:{}}}catch{}const v=({title:i,children:a})=>{const r=p.useId();return e.jsxs("li",{className:"wip-side-navigation-section",children:[e.jsx("span",{id:r,className:"_title",children:i}),e.jsx("ul",{className:"_list","aria-labelledby":r,children:a})]})};try{v.displayName="SideNavigationSection",v.__docgenInfo={description:"",displayName:"SideNavigationSection",filePath:"/home/runner/work/wip-ui/wip-ui/src/SideNavigation/SideNavigationSection.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"wip-ui/src/SideNavigation/SideNavigationSection.tsx",name:"SideNavigationSectionProps"}],description:"まとまりの見出し",name:"title",parent:{fileName:"wip-ui/src/SideNavigation/SideNavigationSection.tsx",name:"SideNavigationSectionProps"},required:!0,tags:{},type:{name:"string"}},children:{defaultValue:null,declarations:[{fileName:"wip-ui/src/SideNavigation/SideNavigationSection.tsx",name:"SideNavigationSectionProps"}],description:"SideNavigationItem",name:"children",parent:{fileName:"wip-ui/src/SideNavigation/SideNavigationSection.tsx",name:"SideNavigationSectionProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const K={"#servers":"サーバー","#backups":"バックアップ","#billing":"支払い","#members":"メンバー","#tokens":"アクセストークン","#settings":"設定"},O=p.createContext("#servers"),h=()=>p.useContext(O),Q=({children:i})=>{const[a,r]=p.useState("#servers");return e.jsx(J,{navigate:N=>r(N),children:e.jsx(O.Provider,{value:a,children:e.jsxs("div",{style:{display:"flex",height:480,background:"#ffffff"},children:[e.jsx("aside",{style:{width:264,flexShrink:0,padding:8,boxSizing:"border-box",borderRight:"1px solid #e3e5e8"},children:i}),e.jsx("main",{style:{flex:1,padding:24},children:e.jsx(U,{component:"h1",size:"l",fontWeight:"bold",children:K[a]})})]})})})},ce={title:"Components/Navigation/SideNavigation",component:t,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[i=>e.jsx(Q,{children:e.jsx(i,{})})],args:{"aria-label":"メインナビゲーション",children:null}},o={render:i=>{const a=h();return e.jsxs(t,{...i,children:[e.jsx(n,{href:"#servers",isCurrent:a==="#servers",children:"サーバー"}),e.jsx(n,{href:"#backups",isCurrent:a==="#backups",children:"バックアップ"}),e.jsx(n,{href:"#billing",isCurrent:a==="#billing",children:"支払い"})]})}},d={name:"SideNavigationItem isCurrent",render:i=>e.jsxs(H,{gap:"l",children:[e.jsxs(t,{...i,"aria-label":"今表示しているページ（isCurrent）",children:[e.jsx(n,{href:"#servers",isCurrent:!0,children:"サーバー"}),e.jsx(n,{href:"#backups",children:"バックアップ"})]}),e.jsxs(t,{...i,"aria-label":'下の階層のページを表示中（isCurrent="true"）',children:[e.jsx(n,{href:"#servers",isCurrent:"true",children:"サーバー"}),e.jsx(n,{href:"#backups",children:"バックアップ"})]})]})},l={name:"SideNavigationItem leading",render:i=>{const a=h();return e.jsxs(t,{...i,children:[e.jsx(n,{href:"#servers",leading:e.jsx(s,{name:"folder"}),isCurrent:a==="#servers",children:"サーバー"}),e.jsx(n,{href:"#members",leading:e.jsx(s,{name:"people"}),isCurrent:a==="#members",children:"メンバー"})]})}},u={name:"SideNavigationItem trailing",render:i=>e.jsxs(t,{...i,children:[e.jsx(n,{href:"#servers",trailing:e.jsx(s,{name:"info_on_circle"}),children:"サーバー"}),e.jsx(n,{href:"#backups",children:"バックアップ"})]})},c={name:"SideNavigationItem target",render:i=>e.jsxs(t,{...i,children:[e.jsx(n,{href:"#servers",children:"サーバー"}),e.jsx(n,{href:"https://example.com",target:"_blank",children:"ヘルプ"})]})},m={name:"SideNavigationItem isDisabled",render:i=>e.jsxs(t,{...i,children:[e.jsx(n,{href:"#servers",children:"サーバー"}),e.jsx(n,{href:"#billing",isDisabled:!0,children:"請求"})]})},g={name:"SideNavigationSection",render:i=>{const a=h();return e.jsxs(t,{...i,children:[e.jsx(n,{href:"#servers",leading:e.jsx(s,{name:"folder"}),isCurrent:a==="#servers",children:"サーバー"}),e.jsx(n,{href:"#billing",leading:e.jsx(s,{name:"bill"}),isCurrent:a==="#billing",children:"支払い"}),e.jsxs(v,{title:"管理",children:[e.jsx(n,{href:"#members",leading:e.jsx(s,{name:"people"}),isCurrent:a==="#members",children:"メンバー"}),e.jsx(n,{href:"#tokens",leading:e.jsx(s,{name:"lock"}),isCurrent:a==="#tokens",children:"アクセストークン"}),e.jsx(n,{href:"#settings",leading:e.jsx(s,{name:"gear"}),isCurrent:a==="#settings",children:"設定"})]})]})}},me=["Playground","ItemIsCurrent","ItemLeading","ItemTrailing","ItemTarget","ItemIsDisabled","Section"];var I,x,C;o.parameters={...o.parameters,docs:{...(I=o.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: args => {
    const currentPage = useCurrentPage();
    return <SideNavigation {...args}>
        <SideNavigationItem href="#servers" isCurrent={currentPage === '#servers'}>
          サーバー
        </SideNavigationItem>
        <SideNavigationItem href="#backups" isCurrent={currentPage === '#backups'}>
          バックアップ
        </SideNavigationItem>
        <SideNavigationItem href="#billing" isCurrent={currentPage === '#billing'}>
          支払い
        </SideNavigationItem>
      </SideNavigation>;
  }
}`,...(C=(x=o.parameters)==null?void 0:x.docs)==null?void 0:C.source}}};var b,j,y;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'SideNavigationItem isCurrent',
  render: args => <Stack gap="l">
      <SideNavigation {...args} aria-label="今表示しているページ（isCurrent）">
        <SideNavigationItem href="#servers" isCurrent>
          サーバー
        </SideNavigationItem>
        <SideNavigationItem href="#backups">バックアップ</SideNavigationItem>
      </SideNavigation>
      <SideNavigation {...args} aria-label="下の階層のページを表示中（isCurrent=&quot;true&quot;）">
        <SideNavigationItem href="#servers" isCurrent="true">
          サーバー
        </SideNavigationItem>
        <SideNavigationItem href="#backups">バックアップ</SideNavigationItem>
      </SideNavigation>
    </Stack>
}`,...(y=(j=d.parameters)==null?void 0:j.docs)==null?void 0:y.source}}};var P,_,F;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'SideNavigationItem leading',
  render: args => {
    const currentPage = useCurrentPage();
    return <SideNavigation {...args}>
        <SideNavigationItem href="#servers" leading={<Icon name="folder" />} isCurrent={currentPage === '#servers'}>
          サーバー
        </SideNavigationItem>
        <SideNavigationItem href="#members" leading={<Icon name="people" />} isCurrent={currentPage === '#members'}>
          メンバー
        </SideNavigationItem>
      </SideNavigation>;
  }
}`,...(F=(_=l.parameters)==null?void 0:_.docs)==null?void 0:F.source}}};var w,k,D;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'SideNavigationItem trailing',
  render: args => <SideNavigation {...args}>
      <SideNavigationItem href="#servers" trailing={<Icon name="info_on_circle" />}>
        サーバー
      </SideNavigationItem>
      <SideNavigationItem href="#backups">バックアップ</SideNavigationItem>
    </SideNavigation>
}`,...(D=(k=u.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var A,B,E;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'SideNavigationItem target',
  render: args => <SideNavigation {...args}>
      <SideNavigationItem href="#servers">サーバー</SideNavigationItem>
      <SideNavigationItem href="https://example.com" target="_blank">
        ヘルプ
      </SideNavigationItem>
    </SideNavigation>
}`,...(E=(B=c.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var q,R,T;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'SideNavigationItem isDisabled',
  render: args => <SideNavigation {...args}>
      <SideNavigationItem href="#servers">サーバー</SideNavigationItem>
      <SideNavigationItem href="#billing" isDisabled>
        請求
      </SideNavigationItem>
    </SideNavigation>
}`,...(T=(R=m.parameters)==null?void 0:R.docs)==null?void 0:T.source}}};var $,V,L;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'SideNavigationSection',
  render: args => {
    const currentPage = useCurrentPage();
    return <SideNavigation {...args}>
        <SideNavigationItem href="#servers" leading={<Icon name="folder" />} isCurrent={currentPage === '#servers'}>
          サーバー
        </SideNavigationItem>
        <SideNavigationItem href="#billing" leading={<Icon name="bill" />} isCurrent={currentPage === '#billing'}>
          支払い
        </SideNavigationItem>
        <SideNavigationSection title="管理">
          <SideNavigationItem href="#members" leading={<Icon name="people" />} isCurrent={currentPage === '#members'}>
            メンバー
          </SideNavigationItem>
          <SideNavigationItem href="#tokens" leading={<Icon name="lock" />} isCurrent={currentPage === '#tokens'}>
            アクセストークン
          </SideNavigationItem>
          <SideNavigationItem href="#settings" leading={<Icon name="gear" />} isCurrent={currentPage === '#settings'}>
            設定
          </SideNavigationItem>
        </SideNavigationSection>
      </SideNavigation>;
  }
}`,...(L=(V=g.parameters)==null?void 0:V.docs)==null?void 0:L.source}}};export{d as ItemIsCurrent,m as ItemIsDisabled,l as ItemLeading,c as ItemTarget,u as ItemTrailing,o as Playground,g as Section,me as __namedExportsOrder,ce as default};
