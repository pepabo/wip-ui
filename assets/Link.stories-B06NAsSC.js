import{j as e}from"./iframe-DzoPAuin.js";import{$ as v}from"./Link-Ra_bHabR.js";import{I as j}from"./index-DM-ZHaiq.js";import{c as D}from"./composeClassName-B5FnVyOf.js";import{$ as I}from"./VisuallyHidden-C443te3N.js";import{S as i}from"./Stack-HL5ibA5a.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-C2niJIzY.js";import"./mergeProps-YV5rx5V0.js";import"./usePress-CgTsKqj-.js";import"./useFocusWithin-BtDVaTO4.js";import"./useFocusRing-Q89vMxNc.js";import"./responsiveClasses-CaDhpJgV.js";const n=({children:r,color:_="neutral",className:L,...l})=>{const S=D("wip-link",`-color-${_}`,L),N=l.target==="_blank";return e.jsx(v,{className:S,...l,children:P=>{const c=typeof r=="function"?r(P):r;return N?e.jsxs(e.Fragment,{children:[c,e.jsx(j,{name:"launch",className:"_new-tab-icon","aria-hidden":"true"}),e.jsx(I,{elementType:"span",children:"（新しいタブで開く）"})]}):c}})};try{n.displayName="Link",n.__docgenInfo={description:"",displayName:"Link",filePath:"/home/runner/work/wip-ui/wip-ui/src/Link/index.tsx",methods:[],props:{color:{defaultValue:{value:"neutral"},declarations:[{fileName:"wip-ui/src/Link/index.tsx",name:"Props"}],description:"リンクの色",name:"color",parent:{fileName:"wip-ui/src/Link/index.tsx",name:"Props"},required:!1,tags:{},type:{name:"enum",raw:"LinkColor",value:[{value:'"neutral"'},{value:'"white"'}]}},children:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"RenderProps"}],description:"The children of the component. A function may be provided to alter the children based on component state.",name:"children",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"RenderProps"},required:!1,tags:{},type:{name:"ChildrenOrFunction<LinkRenderProps>"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"ClassNameOrFunction<LinkRenderProps>"}},style:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"StyleOrFunction<LinkRenderProps>"}},slot:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"}],description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"},required:!1,tags:{},type:{name:"string | null"}}},tags:{}}}catch{}const H={title:"Components/Navigation/Link",component:n,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{color:{control:"select",options:["neutral","white"]},target:{control:"select",options:["_self","_blank"]},isDisabled:{control:"boolean"}},args:{children:"Link",href:"#"}},a={args:{color:"neutral",isDisabled:!1}},t={name:"color",render:()=>e.jsxs(i,{flexDirection:"row",gap:"m",alignItems:"center",children:[e.jsx(n,{href:"#",color:"neutral",children:"neutral"}),e.jsx("div",{style:{background:"#333",padding:"8px"},children:e.jsx(n,{href:"#",color:"white",children:"white"})})]})},o={name:"target",render:()=>e.jsxs(i,{flexDirection:"row",gap:"m",children:[e.jsx(n,{href:"#",children:"_self"}),e.jsx(n,{href:"https://example.com",target:"_blank",children:"_blank"})]})},s={name:"isDisabled",render:()=>e.jsxs(i,{flexDirection:"row",gap:"m",children:[e.jsx(n,{href:"#",children:"false"}),e.jsx(n,{href:"#",isDisabled:!0,children:"true"})]})},M=["Playground","Color","Target","IsDisabled"];var d,p,m;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    color: 'neutral',
    isDisabled: false
  }
}`,...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,f,h;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(h=(f=t.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var g,k,y;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'target',
  render: () => <Stack flexDirection="row" gap="m">
      <Link href="#">_self</Link>
      <Link href="https://example.com" target="_blank">
        _blank
      </Link>
    </Stack>
}`,...(y=(k=o.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};var x,w,b;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Stack flexDirection="row" gap="m">
      <Link href="#">false</Link>
      <Link href="#" isDisabled>
        true
      </Link>
    </Stack>
}`,...(b=(w=s.parameters)==null?void 0:w.docs)==null?void 0:b.source}}};export{t as Color,s as IsDisabled,a as Playground,o as Target,M as __namedExportsOrder,H as default};
