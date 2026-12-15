import{r as u,n as le,R as x,j as e}from"./iframe-DbAOm4NK.js";import{T as p}from"./index-LK9gisGz.js";import{a as Y,$ as ue}from"./Button-XkzZYXhr.js";import{c as C,h as pe,g as me,f as v,e as N,b as fe,n as Z,o as ge,$ as ee,j as he}from"./utils-AGcepwYr.js";import{$ as ne}from"./useControlledState-I9k3ut8u.js";import{$ as Ae}from"./useEvent-wC53Rl-w.js";import{o as re}from"./useFocusRing-DZeivkpA.js";import{c as b}from"./composeClassName-B5FnVyOf.js";import{S as oe}from"./Stack-BqOVXLJn.js";import{$ as xe}from"./Heading-DaDZ_l9v.js";import{I}from"./index-CG3XD9FK.js";import"./preload-helper-Dp1pzeXC.js";import"./Hidden-B3PXO8Ta.js";import"./usePress-CP3T9o6O.js";import"./RSPContexts-Dc1z8NX_.js";function ye(r,n,d){let{isDisabled:o}=r,s=C(),t=C(),m=pe(),f=u.useRef(null),h=u.useCallback(()=>{f.current=requestAnimationFrame(()=>{d.current&&d.current.setAttribute("hidden","until-found")}),le.flushSync(()=>{n.toggle()})},[d,n]);Ae(d,"beforematch",h);let A=u.useRef(null);return me(()=>{if(f.current&&cancelAnimationFrame(f.current),d.current&&!o&&!m){let i=d.current;A.current==null||typeof i.getAnimations!="function"?n.isExpanded?(i.removeAttribute("hidden"),i.style.setProperty("--disclosure-panel-width","auto"),i.style.setProperty("--disclosure-panel-height","auto")):(i.setAttribute("hidden","until-found"),i.style.setProperty("--disclosure-panel-width","0px"),i.style.setProperty("--disclosure-panel-height","0px")):n.isExpanded!==A.current&&(n.isExpanded?(i.removeAttribute("hidden"),i.style.setProperty("--disclosure-panel-width",i.scrollWidth+"px"),i.style.setProperty("--disclosure-panel-height",i.scrollHeight+"px"),Promise.all(i.getAnimations().map(y=>y.finished)).then(()=>{i.style.setProperty("--disclosure-panel-width","auto"),i.style.setProperty("--disclosure-panel-height","auto")}).catch(()=>{})):(i.style.setProperty("--disclosure-panel-width",i.scrollWidth+"px"),i.style.setProperty("--disclosure-panel-height",i.scrollHeight+"px"),window.getComputedStyle(i).height,i.style.setProperty("--disclosure-panel-width","0px"),i.style.setProperty("--disclosure-panel-height","0px"),Promise.all(i.getAnimations().map(y=>y.finished)).then(()=>i.setAttribute("hidden","until-found")).catch(()=>{}))),A.current=n.isExpanded}},[o,d,n.isExpanded,m]),u.useEffect(()=>()=>{f.current&&cancelAnimationFrame(f.current)},[]),{buttonProps:{id:s,"aria-expanded":n.isExpanded,"aria-controls":t,onPress:i=>{!o&&i.pointerType!=="keyboard"&&n.toggle()},isDisabled:o,onPressStart(i){i.pointerType==="keyboard"&&!o&&n.toggle()}},panelProps:{id:t,role:"group","aria-labelledby":s,"aria-hidden":!n.isExpanded,hidden:m||o?o||!n.isExpanded:void 0}}}function be(r){let[n,d]=ne(r.isExpanded,r.defaultExpanded||!1,r.onExpandedChange);const o=u.useCallback(()=>{d(!0)},[d]),s=u.useCallback(()=>{d(!1)},[d]),t=u.useCallback(()=>{d(!n)},[d,n]);return{isExpanded:n,setExpanded:d,expand:o,collapse:s,toggle:t}}function Te(r){let{allowsMultipleExpanded:n=!1,isDisabled:d=!1}=r,[o,s]=ne(u.useMemo(()=>r.expandedKeys?new Set(r.expandedKeys):void 0,[r.expandedKeys]),u.useMemo(()=>r.defaultExpandedKeys?new Set(r.defaultExpandedKeys):new Set,[r.defaultExpandedKeys]),r.onExpandedChange);return u.useEffect(()=>{if(!n&&o.size>1){let t=o.values().next().value;t!=null&&s(new Set([t]))}}),{allowsMultipleExpanded:n,isDisabled:d,expandedKeys:o,setExpandedKeys:s,toggleKey(t){let m;n?(m=new Set(o),m.has(t)?m.delete(t):m.add(t)):m=new Set(o.has(t)?[]:[t]),s(m)}}}const ie=u.createContext(null),je=u.forwardRef(function(n,d){let o=Te(n),s=v({...n,defaultClassName:"react-aria-DisclosureGroup",values:{isDisabled:o.isDisabled,state:o}}),t=N(n,{global:!0});return x.createElement("div",{...t,...s,ref:d,"data-disabled":n.isDisabled||void 0},x.createElement(ie.Provider,{value:o},s.children))}),Ee=u.createContext(null),we=u.createContext(null),de=u.createContext(null),Pe=u.forwardRef(function(n,d){[n,d]=fe(n,d,Ee);let o=u.useContext(ie),{id:s,...t}=n,m=C();s||(s=m);let f=o?o.expandedKeys.has(s):n.isExpanded,h=be({...n,isExpanded:f,onExpandedChange(ce){var F;o&&o.toggleKey(s),(F=n.onExpandedChange)===null||F===void 0||F.call(n,ce)}}),A=x.useRef(null),i=n.isDisabled||(o==null?void 0:o.isDisabled)||!1,{buttonProps:y,panelProps:te}=ye({...n,isExpanded:f,isDisabled:i},h,A),{isFocusVisible:D,focusProps:se}=re({within:!0}),_=v({...n,id:void 0,defaultClassName:"react-aria-Disclosure",values:{isExpanded:h.isExpanded,isDisabled:i,isFocusVisibleWithin:D,state:h}}),ae=N(t,{global:!0});return x.createElement(Z,{values:[[Y,{slots:{[ge]:{},trigger:y}}],[de,{panelProps:te,panelRef:A}],[we,h]]},x.createElement("div",{...ee(ae,_,se),ref:d,"data-expanded":h.isExpanded||void 0,"data-disabled":i||void 0,"data-focus-visible-within":D||void 0},_.children))}),$e=u.forwardRef(function(n,d){let{role:o="group"}=n,{panelProps:s,panelRef:t}=u.useContext(de),{isFocusVisible:m,focusProps:f}=re({within:!0}),h=v({...n,defaultClassName:"react-aria-DisclosurePanel",values:{isFocusVisibleWithin:m}}),A=N(n,{global:!0});return x.createElement("div",{...ee(A,h,s,f),ref:he(d,t),role:o,"data-focus-visible-within":m||void 0},x.createElement(Z,{values:[[Y,null]]},n.children))}),g=({allowsMultipleExpanded:r=!0,divided:n=!1,className:d,...o})=>e.jsx(je,{className:b("wip-accordion",n&&"-divided",d),allowsMultipleExpanded:r,...o});try{g.displayName="Accordion",g.__docgenInfo={description:"",displayName:"Accordion",filePath:"/home/runner/work/wip-ui/wip-ui/src/Accordion/Accordion.tsx",methods:[],props:{divided:{defaultValue:{value:"false"},declarations:[{fileName:"wip-ui/src/Accordion/Accordion.tsx",name:"AccordionProps"}],description:"セクションの間に区切り線を入れるか",name:"divided",parent:{fileName:"wip-ui/src/Accordion/Accordion.tsx",name:"AccordionProps"},required:!1,tags:{},type:{name:"boolean"}},children:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"RenderProps"}],description:"The children of the component. A function may be provided to alter the children based on component state.",name:"children",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"RenderProps"},required:!1,tags:{},type:{name:"ChildrenOrFunction<DisclosureGroupRenderProps>"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"ClassNameOrFunction<DisclosureGroupRenderProps>"}},style:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"StyleOrFunction<DisclosureGroupRenderProps>"}}},tags:{}}}catch{}const a=({children:r,className:n})=>e.jsx($e,{className:b("wip-accordion-content",n),children:e.jsx("div",{className:"_inner",children:r})});try{a.displayName="AccordionContent",a.__docgenInfo={description:"",displayName:"AccordionContent",filePath:"/home/runner/work/wip-ui/wip-ui/src/Accordion/AccordionContent.tsx",methods:[],props:{children:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Accordion/AccordionContent.tsx",name:"AccordionContentProps"}],description:"開いたときに表示する内容",name:"children",parent:{fileName:"wip-ui/src/Accordion/AccordionContent.tsx",name:"AccordionContentProps"},required:!0,tags:{},type:{name:"ReactNode"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Accordion/AccordionContent.tsx",name:"AccordionContentProps"}],description:"追加するクラス",name:"className",parent:{fileName:"wip-ui/src/Accordion/AccordionContent.tsx",name:"AccordionContentProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const c=({className:r,...n})=>e.jsx(Pe,{className:b("wip-accordion-item",r),...n});try{c.displayName="AccordionItem",c.__docgenInfo={description:"",displayName:"AccordionItem",filePath:"/home/runner/work/wip-ui/wip-ui/src/Accordion/AccordionItem.tsx",methods:[],props:{id:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"DisclosureProps"}],description:"An id for the disclosure when used within a DisclosureGroup, matching the id used in `expandedKeys`.",name:"id",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"DisclosureProps"},required:!1,tags:{},type:{name:"Key"}},children:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"RenderProps"}],description:"The children of the component. A function may be provided to alter the children based on component state.",name:"children",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"RenderProps"},required:!1,tags:{},type:{name:"ChildrenOrFunction<DisclosureRenderProps>"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"ClassNameOrFunction<DisclosureRenderProps>"}},style:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"StyleOrFunction<DisclosureRenderProps>"}},slot:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"}],description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"},required:!1,tags:{},type:{name:"string | null"}}},tags:{}}}catch{}const l=({headingLevel:r=3,indicator:n="end",children:d,className:o})=>{const s=e.jsxs(ue,{slot:"trigger",className:b("_button",`-indicator-${n}`),children:[n==="start"&&e.jsx(I,{name:"chevron_right",size:"m",className:"_indicator","aria-hidden":"true"}),e.jsx("span",{className:"_label",children:d}),n==="end"&&e.jsx(I,{name:"chevron_down",size:"m",className:"_indicator","aria-hidden":"true"})]}),t=b("wip-accordion-trigger",o);return r==="none"?e.jsx("div",{className:t,children:s}):e.jsx(xe,{level:r,className:t,children:s})};try{l.displayName="AccordionTrigger",l.__docgenInfo={description:"",displayName:"AccordionTrigger",filePath:"/home/runner/work/wip-ui/wip-ui/src/Accordion/AccordionTrigger.tsx",methods:[],props:{headingLevel:{defaultValue:{value:"3"},declarations:[{fileName:"wip-ui/src/Accordion/AccordionTrigger.tsx",name:"AccordionTriggerProps"}],description:"トリガーを包む見出しのレベル。none のときは見出しにしない",name:"headingLevel",parent:{fileName:"wip-ui/src/Accordion/AccordionTrigger.tsx",name:"AccordionTriggerProps"},required:!1,tags:{},type:{name:"enum",raw:"AccordionTriggerHeadingLevel",value:[{value:'"none"'},{value:"1"},{value:"2"},{value:"3"},{value:"4"},{value:"5"},{value:"6"}]}},indicator:{defaultValue:{value:"end"},declarations:[{fileName:"wip-ui/src/Accordion/AccordionTrigger.tsx",name:"AccordionTriggerProps"}],description:"開閉の矢印を置く位置",name:"indicator",parent:{fileName:"wip-ui/src/Accordion/AccordionTrigger.tsx",name:"AccordionTriggerProps"},required:!1,tags:{},type:{name:"enum",raw:"AccordionTriggerIndicator",value:[{value:'"start"'},{value:'"end"'},{value:'"none"'}]}},children:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Accordion/AccordionTrigger.tsx",name:"AccordionTriggerProps"}],description:"トリガーに表示する内容",name:"children",parent:{fileName:"wip-ui/src/Accordion/AccordionTrigger.tsx",name:"AccordionTriggerProps"},required:!0,tags:{},type:{name:"ReactNode"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Accordion/AccordionTrigger.tsx",name:"AccordionTriggerProps"}],description:"追加するクラス",name:"className",parent:{fileName:"wip-ui/src/Accordion/AccordionTrigger.tsx",name:"AccordionTriggerProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const We={title:"Components/Surfaces/Accordion",component:g,parameters:{layout:"padded"},tags:["autodocs"],decorators:[r=>e.jsx("div",{style:{maxWidth:560},children:e.jsx(r,{})})],args:{allowsMultipleExpanded:!0,divided:!1,isDisabled:!1,children:e.jsxs(e.Fragment,{children:[e.jsxs(c,{id:"users",children:[e.jsx(l,{children:"追加済みのユーザー"}),e.jsx(a,{children:e.jsx(p,{children:"ユーザーの一覧"})})]}),e.jsxs(c,{id:"ports",children:[e.jsx(l,{children:"開放済みのポート"}),e.jsx(a,{children:e.jsx(p,{children:"ポートの一覧"})})]}),e.jsxs(c,{id:"backups",children:[e.jsx(l,{children:"バックアップ"}),e.jsx(a,{children:e.jsx(p,{children:"バックアップの設定"})})]})]})}},T={},j={name:"allowsMultipleExpanded",render:r=>e.jsxs(oe,{gap:"m",children:[e.jsxs(g,{...r,allowsMultipleExpanded:!0,defaultExpandedKeys:["true-1","true-2"],children:[e.jsxs(c,{id:"true-1",children:[e.jsx(l,{children:"true（初期値）：1つめ"}),e.jsx(a,{children:e.jsx(p,{children:"ほかのセクションを開いても閉じない"})})]}),e.jsxs(c,{id:"true-2",children:[e.jsx(l,{children:"true（初期値）：2つめ"}),e.jsx(a,{children:e.jsx(p,{children:"ほかのセクションを開いても閉じない"})})]})]}),e.jsxs(g,{...r,allowsMultipleExpanded:!1,defaultExpandedKeys:["false-1"],children:[e.jsxs(c,{id:"false-1",children:[e.jsx(l,{children:"false：1つめ"}),e.jsx(a,{children:e.jsx(p,{children:"ほかのセクションを開くと閉じる"})})]}),e.jsxs(c,{id:"false-2",children:[e.jsx(l,{children:"false：2つめ"}),e.jsx(a,{children:e.jsx(p,{children:"ほかのセクションを開くと閉じる"})})]})]})]})},E={name:"defaultExpandedKeys",render:r=>e.jsxs(g,{...r,defaultExpandedKeys:["users"],children:[e.jsxs(c,{id:"users",children:[e.jsx(l,{children:"defaultExpandedKeys に含める"}),e.jsx(a,{children:e.jsx(p,{children:"開いた状態で表示する"})})]}),e.jsxs(c,{id:"ports",children:[e.jsx(l,{children:"含めない"}),e.jsx(a,{children:e.jsx(p,{children:"閉じた状態で表示する"})})]})]})},w={name:"divided",render:r=>e.jsxs(oe,{gap:"m",children:[e.jsxs(g,{...r,divided:!0,children:[e.jsxs(c,{children:[e.jsx(l,{children:"true：1つめ"}),e.jsx(a,{children:e.jsx(p,{children:"セクションの間に区切り線を入れる"})})]}),e.jsxs(c,{children:[e.jsx(l,{children:"true：2つめ"}),e.jsx(a,{children:e.jsx(p,{children:"セクションの間に区切り線を入れる"})})]})]}),e.jsxs(g,{...r,divided:!1,children:[e.jsxs(c,{children:[e.jsx(l,{children:"false（初期値）：1つめ"}),e.jsx(a,{children:e.jsx(p,{children:"区切り線を入れない"})})]}),e.jsxs(c,{children:[e.jsx(l,{children:"false（初期値）：2つめ"}),e.jsx(a,{children:e.jsx(p,{children:"区切り線を入れない"})})]})]})]})},P={name:"AccordionItem isDisabled",render:r=>e.jsxs(g,{...r,children:[e.jsxs(c,{isDisabled:!0,children:[e.jsx(l,{children:"isDisabled"}),e.jsx(a,{children:e.jsx(p,{children:"開けない"})})]}),e.jsxs(c,{children:[e.jsx(l,{children:"なし"}),e.jsx(a,{children:e.jsx(p,{children:"開ける"})})]})]})},$={name:"AccordionTrigger indicator",render:r=>e.jsxs(g,{...r,children:[e.jsxs(c,{children:[e.jsx(l,{indicator:"end",children:"end（初期値）"}),e.jsx(a,{children:e.jsx(p,{children:"末尾に矢印を置く"})})]}),e.jsxs(c,{children:[e.jsx(l,{indicator:"start",children:"start"}),e.jsx(a,{children:e.jsx(p,{children:"先頭に矢印を置く"})})]}),e.jsxs(c,{children:[e.jsx(l,{indicator:"none",children:"none"}),e.jsx(a,{children:e.jsx(p,{children:"矢印を置かない"})})]})]})},Oe=["Playground","AllowsMultipleExpanded","DefaultExpandedKeys","Divided","ItemIsDisabled","TriggerIndicator"];var B,S,R;T.parameters={...T.parameters,docs:{...(B=T.parameters)==null?void 0:B.docs,source:{originalSource:"{}",...(R=(S=T.parameters)==null?void 0:S.docs)==null?void 0:R.source}}};var K,V,M;j.parameters={...j.parameters,docs:{...(K=j.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'allowsMultipleExpanded',
  render: args => <Stack gap="m">
      <Accordion {...args} allowsMultipleExpanded defaultExpandedKeys={['true-1', 'true-2']}>
        <AccordionItem id="true-1">
          <AccordionTrigger>true（初期値）：1つめ</AccordionTrigger>
          <AccordionContent>
            <Typography>ほかのセクションを開いても閉じない</Typography>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem id="true-2">
          <AccordionTrigger>true（初期値）：2つめ</AccordionTrigger>
          <AccordionContent>
            <Typography>ほかのセクションを開いても閉じない</Typography>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion {...args} allowsMultipleExpanded={false} defaultExpandedKeys={['false-1']}>
        <AccordionItem id="false-1">
          <AccordionTrigger>false：1つめ</AccordionTrigger>
          <AccordionContent>
            <Typography>ほかのセクションを開くと閉じる</Typography>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem id="false-2">
          <AccordionTrigger>false：2つめ</AccordionTrigger>
          <AccordionContent>
            <Typography>ほかのセクションを開くと閉じる</Typography>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Stack>
}`,...(M=(V=j.parameters)==null?void 0:V.docs)==null?void 0:M.source}}};var q,k,W;E.parameters={...E.parameters,docs:{...(q=E.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'defaultExpandedKeys',
  render: args => <Accordion {...args} defaultExpandedKeys={['users']}>
      <AccordionItem id="users">
        <AccordionTrigger>defaultExpandedKeys に含める</AccordionTrigger>
        <AccordionContent>
          <Typography>開いた状態で表示する</Typography>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem id="ports">
        <AccordionTrigger>含めない</AccordionTrigger>
        <AccordionContent>
          <Typography>閉じた状態で表示する</Typography>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(W=(k=E.parameters)==null?void 0:k.docs)==null?void 0:W.source}}};var O,z,G;w.parameters={...w.parameters,docs:{...(O=w.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'divided',
  render: args => <Stack gap="m">
      <Accordion {...args} divided>
        <AccordionItem>
          <AccordionTrigger>true：1つめ</AccordionTrigger>
          <AccordionContent>
            <Typography>セクションの間に区切り線を入れる</Typography>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem>
          <AccordionTrigger>true：2つめ</AccordionTrigger>
          <AccordionContent>
            <Typography>セクションの間に区切り線を入れる</Typography>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion {...args} divided={false}>
        <AccordionItem>
          <AccordionTrigger>false（初期値）：1つめ</AccordionTrigger>
          <AccordionContent>
            <Typography>区切り線を入れない</Typography>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem>
          <AccordionTrigger>false（初期値）：2つめ</AccordionTrigger>
          <AccordionContent>
            <Typography>区切り線を入れない</Typography>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Stack>
}`,...(G=(z=w.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var H,L,U;P.parameters={...P.parameters,docs:{...(H=P.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'AccordionItem isDisabled',
  render: args => <Accordion {...args}>
      <AccordionItem isDisabled>
        <AccordionTrigger>isDisabled</AccordionTrigger>
        <AccordionContent>
          <Typography>開けない</Typography>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger>なし</AccordionTrigger>
        <AccordionContent>
          <Typography>開ける</Typography>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(U=(L=P.parameters)==null?void 0:L.docs)==null?void 0:U.source}}};var J,Q,X;$.parameters={...$.parameters,docs:{...(J=$.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'AccordionTrigger indicator',
  render: args => <Accordion {...args}>
      <AccordionItem>
        <AccordionTrigger indicator="end">end（初期値）</AccordionTrigger>
        <AccordionContent>
          <Typography>末尾に矢印を置く</Typography>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger indicator="start">start</AccordionTrigger>
        <AccordionContent>
          <Typography>先頭に矢印を置く</Typography>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger indicator="none">none</AccordionTrigger>
        <AccordionContent>
          <Typography>矢印を置かない</Typography>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(X=(Q=$.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};export{j as AllowsMultipleExpanded,E as DefaultExpandedKeys,w as Divided,P as ItemIsDisabled,T as Playground,$ as TriggerIndicator,Oe as __namedExportsOrder,We as default};
