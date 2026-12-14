import{r as G,R as $,j as e}from"./iframe-C5slMvqt.js";import{d as X,A as Y,B as Z,C as ee,v as ae,u as te,w as se,g as le,c as R}from"./useFocusRing-DXl4YgA4.js";import{$ as re,a as ie}from"./useToggleState-iV9JHNSQ.js";import{$ as oe}from"./VisuallyHidden-B-IASGEw.js";import{c as ne}from"./clsx-B-dksMZM.js";import{T as ce}from"./index-DE66qjlL.js";import{c as de}from"./composeClassName-szFYzNG4.js";import{S as n}from"./Stack-NY8j-k4G.js";import"./preload-helper-Dp1pzeXC.js";import"./useFormReset-DADU9GuU.js";import"./usePress-Cs9f5KjK.js";import"./useControlledState-Dm4HfmIe.js";import"./responsiveClasses-CaDhpJgV.js";function ue(l,a,s){let{labelProps:r,inputProps:i,isSelected:o,isPressed:c,isDisabled:S,isReadOnly:h}=re(l,a,s);return{labelProps:r,inputProps:{...i,role:"switch",checked:o},isSelected:o,isPressed:c,isDisabled:S,isReadOnly:h}}const me=G.createContext(null),pe=G.forwardRef(function(a,s){let{inputRef:r=null,...i}=a;[a,s]=X(i,s,me);let o=Y(Z(r,a.inputRef!==void 0?a.inputRef:null)),c=ie(a),{labelProps:S,inputProps:h,isSelected:v,isDisabled:g,isReadOnly:w,isPressed:y}=ue({...ee(a),children:typeof a.children=="function"?!0:a.children},c,o),{isFocused:D,isFocusVisible:P,focusProps:J}=ae(),K=a.isDisabled||a.isReadOnly,{hoverProps:Q,isHovered:j}=te({...a,isDisabled:K}),E=se({...a,defaultClassName:"react-aria-Switch",values:{isSelected:v,isPressed:y,isHovered:j,isFocused:D,isFocusVisible:P,isDisabled:g,isReadOnly:w,state:c}}),x=le(a,{global:!0});return delete x.id,delete x.onClick,$.createElement("label",{...R(x,S,Q,E),ref:s,slot:a.slot||void 0,"data-selected":v||void 0,"data-pressed":y||void 0,"data-hovered":j||void 0,"data-focused":D||void 0,"data-focus-visible":P||void 0,"data-disabled":g||void 0,"data-readonly":w||void 0},$.createElement(oe,{elementType:"span"},$.createElement("input",{...R(h,J),ref:o})),E.children)}),t=({label:l,size:a="m",color:s="neutral",className:r,...i})=>e.jsxs(pe,{...i,className:de(r,"aria-switch"),children:[e.jsx("div",{className:ne("wip-switch",`-size-${a}`,`-color-${s}`),children:e.jsx("div",{className:"_thumb"})}),l&&e.jsx(ce,{component:"span",className:"-label",children:l})]});try{t.displayName="Switch",t.__docgenInfo={description:"",displayName:"Switch",props:{label:{defaultValue:null,description:"スイッチのラベルテキスト",name:"label",required:!1,type:{name:"ReactNode"}},size:{defaultValue:{value:"m"},description:"スイッチのサイズ",name:"size",required:!1,type:{name:"enum",value:[{value:'"s"'},{value:'"m"'},{value:'"l"'}]}},color:{defaultValue:{value:"neutral"},description:"スイッチの色テーマ",name:"color",required:!1,type:{name:"enum",value:[{value:'"negative"'},{value:'"neutral"'},{value:'"interactive"'}]}},inputRef:{defaultValue:null,description:"A ref for the HTML input element.",name:"inputRef",required:!1,type:{name:"RefObject<HTMLInputElement | null>"}},children:{defaultValue:null,description:"The children of the component. A function may be provided to alter the children based on component state.",name:"children",required:!1,type:{name:"ChildrenOrFunction<SwitchRenderProps>"}},className:{defaultValue:null,description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",required:!1,type:{name:"ClassNameOrFunction<SwitchRenderProps>"}},style:{defaultValue:null,description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",required:!1,type:{name:"StyleOrFunction<SwitchRenderProps>"}},slot:{defaultValue:null,description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",required:!1,type:{name:"string | null"}}}}}catch{}const Ee={title:"Components/Forms/Switch",component:t,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{size:{control:"select",options:["s","m","l"]},color:{control:"select",options:["neutral","interactive","negative"]},isDisabled:{control:"boolean"},isSelected:{control:"boolean"},label:{control:"text"}}},d={args:{label:"Switch",size:"m",color:"neutral",isDisabled:!1}},u={name:"label",render:()=>e.jsxs(n,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(t,{label:"Email notifications"}),e.jsx(t,{"aria-label":"Email notifications"})]})},m={name:"size",render:()=>e.jsxs(n,{flexDirection:"row",gap:"s",alignItems:"center",children:[e.jsx(t,{size:"s",label:"s"}),e.jsx(t,{size:"m",label:"m"}),e.jsx(t,{size:"l",label:"l"})]})},p={name:"color",render:()=>e.jsxs(n,{flexDirection:"row",gap:"s",children:[e.jsx(t,{color:"neutral",defaultSelected:!0,label:"neutral"}),e.jsx(t,{color:"interactive",defaultSelected:!0,label:"interactive"}),e.jsx(t,{color:"negative",defaultSelected:!0,label:"negative"})]})},f={name:"isSelected",render:()=>e.jsxs(n,{flexDirection:"row",gap:"s",children:[e.jsx(t,{label:"Email notifications"}),e.jsx(t,{label:"Email notifications",isSelected:!0})]})},b={name:"isDisabled",render:()=>e.jsxs(n,{flexDirection:"row",gap:"s",children:[e.jsx(t,{label:"Disabled",isDisabled:!0}),e.jsx(t,{label:"Disabled",isDisabled:!0,isSelected:!0})]})};var C,z,A;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    label: 'Switch',
    size: 'm',
    color: 'neutral',
    isDisabled: false
  }
}`,...(A=(z=d.parameters)==null?void 0:z.docs)==null?void 0:A.source}}};var I,N,k;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'label',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Switch label="Email notifications" />
      <Switch aria-label="Email notifications" />
    </Stack>
}`,...(k=(N=u.parameters)==null?void 0:N.docs)==null?void 0:k.source}}};var O,F,V;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack flexDirection="row" gap="s" alignItems="center">
      <Switch size="s" label="s" />
      <Switch size="m" label="m" />
      <Switch size="l" label="l" />
    </Stack>
}`,...(V=(F=m.parameters)==null?void 0:F.docs)==null?void 0:V.source}}};var _,T,q;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack flexDirection="row" gap="s">
      <Switch color="neutral" defaultSelected label="neutral" />
      <Switch color="interactive" defaultSelected label="interactive" />
      <Switch color="negative" defaultSelected label="negative" />
    </Stack>
}`,...(q=(T=p.parameters)==null?void 0:T.docs)==null?void 0:q.source}}};var B,H,L;f.parameters={...f.parameters,docs:{...(B=f.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'isSelected',
  render: () => <Stack flexDirection="row" gap="s">
      <Switch label="Email notifications" />
      <Switch label="Email notifications" isSelected />
    </Stack>
}`,...(L=(H=f.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};var M,U,W;b.parameters={...b.parameters,docs:{...(M=b.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Stack flexDirection="row" gap="s">
      <Switch label="Disabled" isDisabled />
      <Switch label="Disabled" isDisabled isSelected />
    </Stack>
}`,...(W=(U=b.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};const Re=["Playground","Label","Size","Color","IsSelected","IsDisabled"];export{p as Color,b as IsDisabled,f as IsSelected,u as Label,d as Playground,m as Size,Re as __namedExportsOrder,Ee as default};
