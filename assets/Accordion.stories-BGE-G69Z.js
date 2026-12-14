import{r as u,m as le,R as y,j as e}from"./iframe-BXCUL1gZ.js";import{T as p}from"./index-e6wC8Emc.js";import{a as Y,$ as ue}from"./Button-C58GJmG0.js";import{d as D,x as pe,j as me,v as P,f as _,c as fe,u as Z,G as ee,H as he,b as re,A as xe}from"./useFocusRing-DEVwSRSH.js";import{$ as ne}from"./useControlledState-iZrQLErj.js";import{$ as ge}from"./useEvent-l0iVNyK7.js";import{c as b}from"./composeClassName-B5FnVyOf.js";import{S as de}from"./Stack-gsGii6fD.js";import{$ as ye}from"./Heading-CDfE393w.js";import{I as S}from"./index-DPNmbHfx.js";import"./preload-helper-Dp1pzeXC.js";import"./responsiveClasses-CaDhpJgV.js";import"./Hidden-BVRucOs3.js";import"./usePress-BxwrTGED.js";import"./RSPContexts-DhoKRE8e.js";function Ae(n,r,i){let{isDisabled:d}=n,a=D(),t=D(),m=pe(),f=u.useRef(null),x=u.useCallback(()=>{f.current=requestAnimationFrame(()=>{i.current&&i.current.setAttribute("hidden","until-found")}),le.flushSync(()=>{r.toggle()})},[i,r]);ge(i,"beforematch",x);let g=u.useRef(null);return me(()=>{if(f.current&&cancelAnimationFrame(f.current),i.current&&!d&&!m){let o=i.current;g.current==null||typeof o.getAnimations!="function"?r.isExpanded?(o.removeAttribute("hidden"),o.style.setProperty("--disclosure-panel-width","auto"),o.style.setProperty("--disclosure-panel-height","auto")):(o.setAttribute("hidden","until-found"),o.style.setProperty("--disclosure-panel-width","0px"),o.style.setProperty("--disclosure-panel-height","0px")):r.isExpanded!==g.current&&(r.isExpanded?(o.removeAttribute("hidden"),o.style.setProperty("--disclosure-panel-width",o.scrollWidth+"px"),o.style.setProperty("--disclosure-panel-height",o.scrollHeight+"px"),Promise.all(o.getAnimations().map(A=>A.finished)).then(()=>{o.style.setProperty("--disclosure-panel-width","auto"),o.style.setProperty("--disclosure-panel-height","auto")}).catch(()=>{})):(o.style.setProperty("--disclosure-panel-width",o.scrollWidth+"px"),o.style.setProperty("--disclosure-panel-height",o.scrollHeight+"px"),window.getComputedStyle(o).height,o.style.setProperty("--disclosure-panel-width","0px"),o.style.setProperty("--disclosure-panel-height","0px"),Promise.all(o.getAnimations().map(A=>A.finished)).then(()=>o.setAttribute("hidden","until-found")).catch(()=>{}))),g.current=r.isExpanded}},[d,i,r.isExpanded,m]),u.useEffect(()=>()=>{f.current&&cancelAnimationFrame(f.current)},[]),{buttonProps:{id:a,"aria-expanded":r.isExpanded,"aria-controls":t,onPress:o=>{!d&&o.pointerType!=="keyboard"&&r.toggle()},isDisabled:d,onPressStart(o){o.pointerType==="keyboard"&&!d&&r.toggle()}},panelProps:{id:t,role:"group","aria-labelledby":a,"aria-hidden":!r.isExpanded,hidden:m||d?d||!r.isExpanded:void 0}}}function be(n){let[r,i]=ne(n.isExpanded,n.defaultExpanded||!1,n.onExpandedChange);const d=u.useCallback(()=>{i(!0)},[i]),a=u.useCallback(()=>{i(!1)},[i]),t=u.useCallback(()=>{i(!r)},[i,r]);return{isExpanded:r,setExpanded:i,expand:d,collapse:a,toggle:t}}function je(n){let{allowsMultipleExpanded:r=!1,isDisabled:i=!1}=n,[d,a]=ne(u.useMemo(()=>n.expandedKeys?new Set(n.expandedKeys):void 0,[n.expandedKeys]),u.useMemo(()=>n.defaultExpandedKeys?new Set(n.defaultExpandedKeys):new Set,[n.defaultExpandedKeys]),n.onExpandedChange);return u.useEffect(()=>{if(!r&&d.size>1){let t=d.values().next().value;t!=null&&a(new Set([t]))}}),{allowsMultipleExpanded:r,isDisabled:i,expandedKeys:d,setExpandedKeys:a,toggleKey(t){let m;r?(m=new Set(d),m.has(t)?m.delete(t):m.add(t)):m=new Set(d.has(t)?[]:[t]),a(m)}}}const oe=u.createContext(null),Ee=u.forwardRef(function(r,i){let d=je(r),a=P({...r,defaultClassName:"react-aria-DisclosureGroup",values:{isDisabled:d.isDisabled,state:d}}),t=_(r,{global:!0});return y.createElement("div",{...t,...a,ref:i,"data-disabled":r.isDisabled||void 0},y.createElement(oe.Provider,{value:d},a.children))}),$e=u.createContext(null),Te=u.createContext(null),ie=u.createContext(null),ve=u.forwardRef(function(r,i){[r,i]=fe(r,i,$e);let d=u.useContext(oe),{id:a,...t}=r,m=D();a||(a=m);let f=d?d.expandedKeys.has(a):r.isExpanded,x=be({...r,isExpanded:f,onExpandedChange(ce){var I;d&&d.toggleKey(a),(I=r.onExpandedChange)===null||I===void 0||I.call(r,ce)}}),g=y.useRef(null),o=r.isDisabled||(d==null?void 0:d.isDisabled)||!1,{buttonProps:A,panelProps:te}=Ae({...r,isExpanded:f,isDisabled:o},x,g),{isFocusVisible:w,focusProps:ae}=Z({within:!0}),N=P({...r,id:void 0,defaultClassName:"react-aria-Disclosure",values:{isExpanded:x.isExpanded,isDisabled:o,isFocusVisibleWithin:w,state:x}}),se=_(t,{global:!0});return y.createElement(ee,{values:[[Y,{slots:{[he]:{},trigger:A}}],[ie,{panelProps:te,panelRef:g}],[Te,x]]},y.createElement("div",{...re(se,N,ae),ref:i,"data-expanded":x.isExpanded||void 0,"data-disabled":o||void 0,"data-focus-visible-within":w||void 0},N.children))}),Ce=u.forwardRef(function(r,i){let{role:d="group"}=r,{panelProps:a,panelRef:t}=u.useContext(ie),{isFocusVisible:m,focusProps:f}=Z({within:!0}),x=P({...r,defaultClassName:"react-aria-DisclosurePanel",values:{isFocusVisibleWithin:m}}),g=_(r,{global:!0});return y.createElement("div",{...re(g,x,a,f),ref:xe(i,t),role:d,"data-focus-visible-within":m||void 0},y.createElement(ee,{values:[[Y,null]]},r.children))}),h=({allowsMultipleExpanded:n=!0,divided:r=!1,className:i,...d})=>e.jsx(Ee,{className:b("wip-accordion",r&&"-divided",i),allowsMultipleExpanded:n,...d});try{h.displayName="Accordion",h.__docgenInfo={description:"",displayName:"Accordion",props:{divided:{defaultValue:{value:"false"},description:"セクションの間に区切り線を入れるか",name:"divided",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"The children of the component. A function may be provided to alter the children based on component state.",name:"children",required:!1,type:{name:"ChildrenOrFunction<DisclosureGroupRenderProps>"}},className:{defaultValue:null,description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",required:!1,type:{name:"ClassNameOrFunction<DisclosureGroupRenderProps>"}},style:{defaultValue:null,description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",required:!1,type:{name:"StyleOrFunction<DisclosureGroupRenderProps>"}}}}}catch{}const s=({children:n,className:r})=>e.jsx(Ce,{className:b("wip-accordion-content",r),children:e.jsx("div",{className:"_inner",children:n})});try{s.displayName="AccordionContent",s.__docgenInfo={description:"",displayName:"AccordionContent",props:{children:{defaultValue:null,description:"開いたときに表示する内容",name:"children",required:!0,type:{name:"ReactNode"}},className:{defaultValue:null,description:"追加するクラス",name:"className",required:!1,type:{name:"string"}}}}}catch{}const c=({className:n,...r})=>e.jsx(ve,{className:b("wip-accordion-item",n),...r});try{c.displayName="AccordionItem",c.__docgenInfo={description:"",displayName:"AccordionItem",props:{children:{defaultValue:null,description:"The children of the component. A function may be provided to alter the children based on component state.",name:"children",required:!1,type:{name:"ChildrenOrFunction<DisclosureRenderProps>"}},className:{defaultValue:null,description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",required:!1,type:{name:"ClassNameOrFunction<DisclosureRenderProps>"}},style:{defaultValue:null,description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",required:!1,type:{name:"StyleOrFunction<DisclosureRenderProps>"}},id:{defaultValue:null,description:"An id for the disclosure when used within a DisclosureGroup, matching the id used in `expandedKeys`.",name:"id",required:!1,type:{name:"Key"}},slot:{defaultValue:null,description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",required:!1,type:{name:"string | null"}}}}}catch{}const l=({headingLevel:n=3,indicator:r="end",children:i,className:d})=>{const a=e.jsxs(ue,{slot:"trigger",className:b("_button",`-indicator-${r}`),children:[r==="start"&&e.jsx(S,{name:"chevron_right",size:"m",className:"_indicator","aria-hidden":"true"}),e.jsx("span",{className:"_label",children:i}),r==="end"&&e.jsx(S,{name:"chevron_down",size:"m",className:"_indicator","aria-hidden":"true"})]}),t=b("wip-accordion-trigger",d);return n==="none"?e.jsx("div",{className:t,children:a}):e.jsx(ye,{level:n,className:t,children:a})};try{l.displayName="AccordionTrigger",l.__docgenInfo={description:"",displayName:"AccordionTrigger",props:{headingLevel:{defaultValue:{value:"3"},description:"トリガーを包む見出しのレベル。none のときは見出しにしない",name:"headingLevel",required:!1,type:{name:"enum",value:[{value:'"none"'},{value:"1"},{value:"2"},{value:"3"},{value:"4"},{value:"5"},{value:"6"}]}},indicator:{defaultValue:{value:"end"},description:"開閉の矢印を置く位置",name:"indicator",required:!1,type:{name:"enum",value:[{value:'"none"'},{value:'"start"'},{value:'"end"'}]}},children:{defaultValue:null,description:"トリガーに表示する内容",name:"children",required:!0,type:{name:"ReactNode"}},className:{defaultValue:null,description:"追加するクラス",name:"className",required:!1,type:{name:"string"}}}}}catch{}const ke={title:"Components/Surfaces/Accordion",component:h,parameters:{layout:"padded"},tags:["autodocs"],decorators:[n=>e.jsx("div",{style:{maxWidth:560},children:e.jsx(n,{})})],args:{allowsMultipleExpanded:!0,divided:!1,isDisabled:!1,children:e.jsxs(e.Fragment,{children:[e.jsxs(c,{id:"users",children:[e.jsx(l,{children:"追加済みのユーザー"}),e.jsx(s,{children:e.jsx(p,{children:"ユーザーの一覧"})})]}),e.jsxs(c,{id:"ports",children:[e.jsx(l,{children:"開放済みのポート"}),e.jsx(s,{children:e.jsx(p,{children:"ポートの一覧"})})]}),e.jsxs(c,{id:"backups",children:[e.jsx(l,{children:"バックアップ"}),e.jsx(s,{children:e.jsx(p,{children:"バックアップの設定"})})]})]})}},j={},E={name:"allowsMultipleExpanded",render:n=>e.jsxs(de,{gap:"m",children:[e.jsxs(h,{...n,allowsMultipleExpanded:!0,defaultExpandedKeys:["true-1","true-2"],children:[e.jsxs(c,{id:"true-1",children:[e.jsx(l,{children:"true（初期値）：1つめ"}),e.jsx(s,{children:e.jsx(p,{children:"ほかのセクションを開いても閉じない"})})]}),e.jsxs(c,{id:"true-2",children:[e.jsx(l,{children:"true（初期値）：2つめ"}),e.jsx(s,{children:e.jsx(p,{children:"ほかのセクションを開いても閉じない"})})]})]}),e.jsxs(h,{...n,allowsMultipleExpanded:!1,defaultExpandedKeys:["false-1"],children:[e.jsxs(c,{id:"false-1",children:[e.jsx(l,{children:"false：1つめ"}),e.jsx(s,{children:e.jsx(p,{children:"ほかのセクションを開くと閉じる"})})]}),e.jsxs(c,{id:"false-2",children:[e.jsx(l,{children:"false：2つめ"}),e.jsx(s,{children:e.jsx(p,{children:"ほかのセクションを開くと閉じる"})})]})]})]})},$={name:"defaultExpandedKeys",render:n=>e.jsxs(h,{...n,defaultExpandedKeys:["users"],children:[e.jsxs(c,{id:"users",children:[e.jsx(l,{children:"defaultExpandedKeys に含める"}),e.jsx(s,{children:e.jsx(p,{children:"開いた状態で表示する"})})]}),e.jsxs(c,{id:"ports",children:[e.jsx(l,{children:"含めない"}),e.jsx(s,{children:e.jsx(p,{children:"閉じた状態で表示する"})})]})]})},T={name:"divided",render:n=>e.jsxs(de,{gap:"m",children:[e.jsxs(h,{...n,divided:!0,children:[e.jsxs(c,{children:[e.jsx(l,{children:"true：1つめ"}),e.jsx(s,{children:e.jsx(p,{children:"セクションの間に区切り線を入れる"})})]}),e.jsxs(c,{children:[e.jsx(l,{children:"true：2つめ"}),e.jsx(s,{children:e.jsx(p,{children:"セクションの間に区切り線を入れる"})})]})]}),e.jsxs(h,{...n,divided:!1,children:[e.jsxs(c,{children:[e.jsx(l,{children:"false（初期値）：1つめ"}),e.jsx(s,{children:e.jsx(p,{children:"区切り線を入れない"})})]}),e.jsxs(c,{children:[e.jsx(l,{children:"false（初期値）：2つめ"}),e.jsx(s,{children:e.jsx(p,{children:"区切り線を入れない"})})]})]})]})},v={name:"AccordionItem isDisabled",render:n=>e.jsxs(h,{...n,children:[e.jsxs(c,{isDisabled:!0,children:[e.jsx(l,{children:"isDisabled"}),e.jsx(s,{children:e.jsx(p,{children:"開けない"})})]}),e.jsxs(c,{children:[e.jsx(l,{children:"なし"}),e.jsx(s,{children:e.jsx(p,{children:"開ける"})})]})]})},C={name:"AccordionTrigger indicator",render:n=>e.jsxs(h,{...n,children:[e.jsxs(c,{children:[e.jsx(l,{indicator:"end",children:"end（初期値）"}),e.jsx(s,{children:e.jsx(p,{children:"末尾に矢印を置く"})})]}),e.jsxs(c,{children:[e.jsx(l,{indicator:"start",children:"start"}),e.jsx(s,{children:e.jsx(p,{children:"先頭に矢印を置く"})})]}),e.jsxs(c,{children:[e.jsx(l,{indicator:"none",children:"none"}),e.jsx(s,{children:e.jsx(p,{children:"矢印を置かない"})})]})]})};var F,K,B;j.parameters={...j.parameters,docs:{...(F=j.parameters)==null?void 0:F.docs,source:{originalSource:"{}",...(B=(K=j.parameters)==null?void 0:K.docs)==null?void 0:B.source}}};var R,V,M;E.parameters={...E.parameters,docs:{...(R=E.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(M=(V=E.parameters)==null?void 0:V.docs)==null?void 0:M.source}}};var q,W,k;$.parameters={...$.parameters,docs:{...(q=$.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
}`,...(k=(W=$.parameters)==null?void 0:W.docs)==null?void 0:k.source}}};var O,z,G;T.parameters={...T.parameters,docs:{...(O=T.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
}`,...(G=(z=T.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var H,U,L;v.parameters={...v.parameters,docs:{...(H=v.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(L=(U=v.parameters)==null?void 0:U.docs)==null?void 0:L.source}}};var J,Q,X;C.parameters={...C.parameters,docs:{...(J=C.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
}`,...(X=(Q=C.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};const Oe=["Playground","AllowsMultipleExpanded","DefaultExpandedKeys","Divided","ItemIsDisabled","TriggerIndicator"];export{E as AllowsMultipleExpanded,$ as DefaultExpandedKeys,T as Divided,v as ItemIsDisabled,j as Playground,C as TriggerIndicator,Oe as __namedExportsOrder,ke as default};
