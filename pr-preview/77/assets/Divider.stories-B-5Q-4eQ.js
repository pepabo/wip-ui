import{r as S,j as e}from"./iframe-DJ38BBrs.js";import{c as b}from"./composeClassName-B5FnVyOf.js";import{S as d}from"./Stack-Bar1PZsf.js";import"./preload-helper-Dp1pzeXC.js";const i=S.forwardRef(function({absolute:h=!1,classes:t,flexItem:g=!1,orientation:D="horizontal",variant:y="fullWidth",className:j,...w},N){const P=b("wip-divider",`-orientation-${D}`,`-variant-${y}`,{"--absolute":h,"--flex-item":g},t==null?void 0:t.root,j);return e.jsx("hr",{...w,ref:N,className:P})});try{i.displayName="Divider",i.__docgenInfo={description:"",displayName:"Divider",filePath:"/home/runner/work/wip-ui/wip-ui/src/Divider/index.tsx",methods:[],props:{absolute:{defaultValue:{value:"false"},declarations:[{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"}],description:"要素を絶対配置にする",name:"absolute",parent:{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"},required:!1,tags:{default:"false"},type:{name:"boolean"}},classes:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"}],description:"コンポーネントに追加する CSS クラス",name:"classes",parent:{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"},required:!1,tags:{},type:{name:"Partial<{ root: string; }>"}},flexItem:{defaultValue:{value:"false"},declarations:[{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"}],description:"Flexbox の子要素として、親の高さに合わせて伸ばす",name:"flexItem",parent:{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"},required:!1,tags:{default:"false"},type:{name:"boolean"}},orientation:{defaultValue:{value:"horizontal"},declarations:[{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"}],description:"区切り線の向き",name:"orientation",parent:{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"},required:!1,tags:{default:"'horizontal'"},type:{name:"enum",raw:"DividerOrientation",value:[{value:'"horizontal"'},{value:'"vertical"'}]}},variant:{defaultValue:{value:"fullWidth"},declarations:[{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"}],description:"区切り線の表示範囲",name:"variant",parent:{fileName:"wip-ui/src/Divider/index.tsx",name:"DividerProps"},required:!1,tags:{default:"'fullWidth'"},type:{name:"enum",raw:"DividerVariant",value:[{value:'"fullWidth"'},{value:'"inset"'},{value:'"middle"'}]}}},tags:{}}}catch{}const _={title:"Components/Data Display/Divider",component:i,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{orientation:{control:"select",options:["horizontal","vertical"]},variant:{control:"select",options:["fullWidth","inset","middle"]},absolute:{control:"boolean"},flexItem:{control:"boolean"}}},a={args:{orientation:"horizontal",variant:"fullWidth",absolute:!1,flexItem:!1}},r={name:"orientation",render:()=>e.jsxs(d,{gap:"s",children:[e.jsxs("div",{children:[e.jsx("div",{style:{padding:"10px"},children:"上のコンテンツ"}),e.jsx(i,{orientation:"horizontal"}),e.jsx("div",{style:{padding:"10px"},children:"下のコンテンツ"})]}),e.jsxs(d,{flexDirection:"row",gap:"s",children:[e.jsx("div",{style:{padding:"10px"},children:"左のコンテンツ"}),e.jsx(i,{orientation:"vertical",flexItem:!0,"aria-orientation":"vertical"}),e.jsx("div",{style:{padding:"10px"},children:"右のコンテンツ"})]})]})},n={name:"variant",render:()=>e.jsxs(d,{gap:"s",children:[e.jsxs("div",{children:[e.jsx("div",{style:{padding:"10px"},children:"fullWidth"}),e.jsx(i,{variant:"fullWidth"})]}),e.jsxs("div",{children:[e.jsx("div",{style:{padding:"10px"},children:"inset"}),e.jsx(i,{variant:"inset"})]}),e.jsxs("div",{children:[e.jsx("div",{style:{padding:"10px"},children:"middle"}),e.jsx(i,{variant:"middle"})]})]})},z=["Playground","Orientation","Variant"];var s,l,o;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal',
    variant: 'fullWidth',
    absolute: false,
    flexItem: false
  }
}`,...(o=(l=a.parameters)==null?void 0:l.docs)==null?void 0:o.source}}};var u,p,v;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'orientation',
  render: () => <Stack gap="s">
      <div>
        <div style={{
        padding: '10px'
      }}>上のコンテンツ</div>
        <Divider orientation="horizontal" />
        <div style={{
        padding: '10px'
      }}>下のコンテンツ</div>
      </div>
      <Stack flexDirection="row" gap="s">
        <div style={{
        padding: '10px'
      }}>左のコンテンツ</div>
        <Divider orientation="vertical" flexItem aria-orientation="vertical" />
        <div style={{
        padding: '10px'
      }}>右のコンテンツ</div>
      </Stack>
    </Stack>
}`,...(v=(p=r.parameters)==null?void 0:p.docs)==null?void 0:v.source}}};var c,m,x;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'variant',
  render: () => <Stack gap="s">
      <div>
        <div style={{
        padding: '10px'
      }}>fullWidth</div>
        <Divider variant="fullWidth" />
      </div>
      <div>
        <div style={{
        padding: '10px'
      }}>inset</div>
        <Divider variant="inset" />
      </div>
      <div>
        <div style={{
        padding: '10px'
      }}>middle</div>
        <Divider variant="middle" />
      </div>
    </Stack>
}`,...(x=(m=n.parameters)==null?void 0:m.docs)==null?void 0:x.source}}};export{r as Orientation,a as Playground,n as Variant,z as __namedExportsOrder,_ as default};
