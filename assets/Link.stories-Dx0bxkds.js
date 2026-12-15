import{j as e}from"./iframe-S4S8uXh4.js";import{$ as D}from"./Link-DIgmlWnC.js";import{I as N}from"./index-W6BJuhC7.js";import{c as I}from"./composeClassName-B5FnVyOf.js";import{$ as A}from"./VisuallyHidden-DeAH_0H1.js";import{S as l}from"./Stack-DcF7xfPq.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-Ba0Bb9W4.js";import"./usePress-DFhXGOYk.js";import"./useFocusRing-fyALPIG6.js";const r=({children:a,color:_="neutral",className:S,...i})=>{const v=I("wip-link",`-color-${_}`,S),j=i.target==="_blank";return e.jsx(D,{className:v,...i,children:w=>{const c=typeof a=="function"?a(w):a;return j?e.jsxs(e.Fragment,{children:[c,e.jsx(N,{name:"launch",className:"_new-tab-icon","aria-hidden":"true"}),e.jsx(A,{elementType:"span",children:"（新しいタブで開く）"})]}):c}})};try{r.displayName="Link",r.__docgenInfo={description:"",displayName:"Link",props:{color:{defaultValue:{value:"neutral"},description:"リンクの色",name:"color",required:!1,type:{name:"enum",value:[{value:'"neutral"'},{value:'"white"'}]}},children:{defaultValue:null,description:"The children of the component. A function may be provided to alter the children based on component state.",name:"children",required:!1,type:{name:"ChildrenOrFunction<LinkRenderProps>"}},className:{defaultValue:null,description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",required:!1,type:{name:"ClassNameOrFunction<LinkRenderProps>"}},style:{defaultValue:null,description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",required:!1,type:{name:"StyleOrFunction<LinkRenderProps>"}},slot:{defaultValue:null,description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",required:!1,type:{name:"string | null"}}}}}catch{}const z={title:"Components/Navigation/Link",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{color:{control:"select",options:["neutral","white"]},target:{control:"select",options:["_self","_blank"]},isDisabled:{control:"boolean"}},args:{children:"Link",href:"#"}},t={args:{color:"neutral",isDisabled:!1}},n={name:"color",render:()=>e.jsxs(l,{flexDirection:"row",gap:"m",alignItems:"center",children:[e.jsx(r,{href:"#",color:"neutral",children:"neutral"}),e.jsx("div",{style:{background:"#333",padding:"8px"},children:e.jsx(r,{href:"#",color:"white",children:"white"})})]})},o={name:"target",render:()=>e.jsxs(l,{flexDirection:"row",gap:"m",children:[e.jsx(r,{href:"#",children:"_self"}),e.jsx(r,{href:"https://example.com",target:"_blank",children:"_blank"})]})},s={name:"isDisabled",render:()=>e.jsxs(l,{flexDirection:"row",gap:"m",children:[e.jsx(r,{href:"#",children:"false"}),e.jsx(r,{href:"#",isDisabled:!0,children:"true"})]})};var d,m,p;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    color: 'neutral',
    isDisabled: false
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var u,f,h;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(h=(f=n.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var g,k,x;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'target',
  render: () => <Stack flexDirection="row" gap="m">
      <Link href="#">_self</Link>
      <Link href="https://example.com" target="_blank">
        _blank
      </Link>
    </Stack>
}`,...(x=(k=o.parameters)==null?void 0:k.docs)==null?void 0:x.source}}};var b,y,L;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Stack flexDirection="row" gap="m">
      <Link href="#">false</Link>
      <Link href="#" isDisabled>
        true
      </Link>
    </Stack>
}`,...(L=(y=s.parameters)==null?void 0:y.docs)==null?void 0:L.source}}};const U=["Playground","Color","Target","IsDisabled"];export{n as Color,s as IsDisabled,t as Playground,o as Target,U as __namedExportsOrder,z as default};
