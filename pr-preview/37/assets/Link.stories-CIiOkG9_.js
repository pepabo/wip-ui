import{R as j,r as h,j as e}from"./iframe-D9n1i8rF.js";import{$ as P,a as N,c as E,b as A,I as C,S as f}from"./Link-dYdrJQqX.js";import"./preload-helper-Dp1pzeXC.js";const b={border:0,clip:"rect(0 0 0 0)",clipPath:"inset(50%)",height:"1px",margin:"-1px",overflow:"hidden",padding:0,position:"absolute",width:"1px",whiteSpace:"nowrap"};function I(r={}){let{style:a,isFocusable:s}=r,[n,i]=h.useState(!1),{focusWithinProps:o}=N({isDisabled:!s,onFocusWithinChange:c=>i(c)}),l=h.useMemo(()=>n?a:a?{...b,...a}:b,[n]);return{visuallyHiddenProps:{...o,style:l}}}function T(r){let{children:a,elementType:s="div",isFocusable:n,style:i,...o}=r,{visuallyHiddenProps:l}=I(r);return j.createElement(s,P(o,l),a)}const t=({children:r,color:a="neutral",className:s,...n})=>{const i=E("wip-link",`-color-${a}`,s),o=n.target==="_blank";return e.jsx(A,{className:i,...n,children:l=>{const c=typeof r=="function"?r(l):r;return o?e.jsxs(e.Fragment,{children:[c,e.jsx(C,{name:"launch",className:"_new-tab-icon","aria-hidden":"true"}),e.jsx(T,{elementType:"span",children:"（新しいタブで開く）"})]}):c}})};try{t.displayName="Link",t.__docgenInfo={description:"",displayName:"Link",props:{color:{defaultValue:{value:"neutral"},description:"リンクの色。white は暗い背景の上に置くときに使う",name:"color",required:!1,type:{name:"enum",value:[{value:'"white"'},{value:'"neutral"'}]}},children:{defaultValue:null,description:"The children of the component. A function may be provided to alter the children based on component state.",name:"children",required:!1,type:{name:"ChildrenOrFunction<LinkRenderProps>"}},className:{defaultValue:null,description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",required:!1,type:{name:"ClassNameOrFunction<LinkRenderProps>"}},style:{defaultValue:null,description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",required:!1,type:{name:"StyleOrFunction<LinkRenderProps>"}},slot:{defaultValue:null,description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",required:!1,type:{name:"string | null"}}}}}catch{}const W={title:"Components/Navigation/Link",component:t,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{color:{control:"select",options:["neutral","white"]},target:{control:"select",options:["_self","_blank"]},isDisabled:{control:"boolean"}},args:{children:"Link",href:"#"}},d={args:{color:"neutral",isDisabled:!1}},u={name:"color",render:()=>e.jsxs(f,{flexDirection:"row",gap:"m",alignItems:"center",children:[e.jsx(t,{href:"#",color:"neutral",children:"neutral"}),e.jsx("div",{style:{background:"#333",padding:"8px"},children:e.jsx(t,{href:"#",color:"white",children:"white"})})]})},p={name:"target",render:()=>e.jsxs(f,{flexDirection:"row",gap:"m",children:[e.jsx(t,{href:"#",children:"_self"}),e.jsx(t,{href:"https://example.com",target:"_blank",children:"_blank"})]})},m={name:"isDisabled",render:()=>e.jsxs(f,{flexDirection:"row",gap:"m",children:[e.jsx(t,{href:"#",children:"false"}),e.jsx(t,{href:"#",isDisabled:!0,children:"true"})]})};var g,x,y;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    color: 'neutral',
    isDisabled: false
  }
}`,...(y=(x=d.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var k,v,w;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(w=(v=u.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var L,S,_;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'target',
  render: () => <Stack flexDirection="row" gap="m">
      <Link href="#">_self</Link>
      <Link href="https://example.com" target="_blank">
        _blank
      </Link>
    </Stack>
}`,...(_=(S=p.parameters)==null?void 0:S.docs)==null?void 0:_.source}}};var $,F,D;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Stack flexDirection="row" gap="m">
      <Link href="#">false</Link>
      <Link href="#" isDisabled>
        true
      </Link>
    </Stack>
}`,...(D=(F=m.parameters)==null?void 0:F.docs)==null?void 0:D.source}}};const H=["Playground","Color","Target","IsDisabled"];export{u as Color,m as IsDisabled,d as Playground,p as Target,H as __namedExportsOrder,W as default};
