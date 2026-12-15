import{R as P,r as h,j as e}from"./iframe-KbiKogdY.js";import{$ as F,a as N,c as I,b as T,I as A,S as f}from"./Link-DfcyDcmI.js";import"./preload-helper-Dp1pzeXC.js";const b={border:0,clip:"rect(0 0 0 0)",clipPath:"inset(50%)",height:"1px",margin:"-1px",overflow:"hidden",padding:0,position:"absolute",width:"1px",whiteSpace:"nowrap"};function E(r={}){let{style:a,isFocusable:s}=r,[n,i]=h.useState(!1),{focusWithinProps:o}=N({isDisabled:!s,onFocusWithinChange:c=>i(c)}),l=h.useMemo(()=>n?a:a?{...b,...a}:b,[n]);return{visuallyHiddenProps:{...o,style:l}}}function C(r){let{children:a,elementType:s="div",isFocusable:n,style:i,...o}=r,{visuallyHiddenProps:l}=E(r);return P.createElement(s,F(o,l),a)}const t=({children:r,color:a="neutral",className:s,...n})=>{const i=I("wip-link",`-color-${a}`,s),o=n.target==="_blank";return e.jsx(T,{className:i,...n,children:l=>{const c=typeof r=="function"?r(l):r;return o?e.jsxs(e.Fragment,{children:[c,e.jsx(A,{name:"launch",className:"_new-tab-icon","aria-hidden":"true"}),e.jsx(C,{elementType:"span",children:"（新しいタブで開く）"})]}):c}})};try{t.displayName="Link",t.__docgenInfo={description:"",displayName:"Link",props:{color:{defaultValue:{value:"neutral"},description:"リンクの色",name:"color",required:!1,type:{name:"enum",value:[{value:'"neutral"'},{value:'"white"'}]}},children:{defaultValue:null,description:"The children of the component. A function may be provided to alter the children based on component state.",name:"children",required:!1,type:{name:"ChildrenOrFunction<LinkRenderProps>"}},className:{defaultValue:null,description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",required:!1,type:{name:"ClassNameOrFunction<LinkRenderProps>"}},style:{defaultValue:null,description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",required:!1,type:{name:"StyleOrFunction<LinkRenderProps>"}},slot:{defaultValue:null,description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",required:!1,type:{name:"string | null"}}}}}catch{}const W={title:"Components/Navigation/Link",component:t,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{color:{control:"select",options:["neutral","white"]},target:{control:"select",options:["_self","_blank"]},isDisabled:{control:"boolean"}},args:{children:"Link",href:"#"}},d={args:{color:"neutral",isDisabled:!1}},p={name:"color",render:()=>e.jsxs(f,{flexDirection:"row",gap:"m",alignItems:"center",children:[e.jsx(t,{href:"#",color:"neutral",children:"neutral"}),e.jsx("div",{style:{background:"#333",padding:"8px"},children:e.jsx(t,{href:"#",color:"white",children:"white"})})]})},u={name:"target",render:()=>e.jsxs(f,{flexDirection:"row",gap:"m",children:[e.jsx(t,{href:"#",children:"_self"}),e.jsx(t,{href:"https://example.com",target:"_blank",children:"_blank"})]})},m={name:"isDisabled",render:()=>e.jsxs(f,{flexDirection:"row",gap:"m",children:[e.jsx(t,{href:"#",children:"false"}),e.jsx(t,{href:"#",isDisabled:!0,children:"true"})]})};var g,x,y;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    color: 'neutral',
    isDisabled: false
  }
}`,...(y=(x=d.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var k,v,L;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack flexDirection="row" gap="m" alignItems="center">
      <Link href="#" color="neutral">
        neutral
      </Link>
      <div style={{
      background: '#333',
      padding: '8px'
    }}>
        <Link href="#" color="white">
          white
        </Link>
      </div>
    </Stack>
}`,...(L=(v=p.parameters)==null?void 0:v.docs)==null?void 0:L.source}}};var S,w,_;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'target',
  render: () => <Stack flexDirection="row" gap="m">
      <Link href="#">_self</Link>
      <Link href="https://example.com" target="_blank">
        _blank
      </Link>
    </Stack>
}`,...(_=(w=u.parameters)==null?void 0:w.docs)==null?void 0:_.source}}};var $,j,D;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Stack flexDirection="row" gap="m">
      <Link href="#">false</Link>
      <Link href="#" isDisabled>
        true
      </Link>
    </Stack>
}`,...(D=(j=m.parameters)==null?void 0:j.docs)==null?void 0:D.source}}};const H=["Playground","Color","Target","IsDisabled"];export{p as Color,m as IsDisabled,d as Playground,u as Target,H as __namedExportsOrder,W as default};
