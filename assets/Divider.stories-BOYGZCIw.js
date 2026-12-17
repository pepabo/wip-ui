import{j as i}from"./iframe-DDOjezqY.js";import{D as n}from"./index-DA06b6M2.js";import{S as r}from"./Stack-CD-aUrfW.js";import"./preload-helper-Dp1pzeXC.js";import"./composeClassName-B5FnVyOf.js";import"./responsiveClasses-CaDhpJgV.js";const D={title:"Components/Data Display/Divider",component:n,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{orientation:{control:"select",options:["horizontal","vertical"]},variant:{control:"select",options:["fullWidth","inset","middle"]},absolute:{control:"boolean"},flexItem:{control:"boolean"}}},e={args:{orientation:"horizontal",variant:"fullWidth",absolute:!1,flexItem:!1}},a={name:"orientation",render:()=>i.jsxs(r,{gap:"s",children:[i.jsxs("div",{children:[i.jsx("div",{style:{padding:"10px"},children:"上のコンテンツ"}),i.jsx(n,{orientation:"horizontal"}),i.jsx("div",{style:{padding:"10px"},children:"下のコンテンツ"})]}),i.jsxs(r,{flexDirection:"row",gap:"s",children:[i.jsx("div",{style:{padding:"10px"},children:"左のコンテンツ"}),i.jsx(n,{orientation:"vertical",flexItem:!0,"aria-orientation":"vertical"}),i.jsx("div",{style:{padding:"10px"},children:"右のコンテンツ"})]})]})},t={name:"variant",render:()=>i.jsxs(r,{gap:"s",children:[i.jsxs("div",{children:[i.jsx("div",{style:{padding:"10px"},children:"fullWidth"}),i.jsx(n,{variant:"fullWidth"})]}),i.jsxs("div",{children:[i.jsx("div",{style:{padding:"10px"},children:"inset"}),i.jsx(n,{variant:"inset"})]}),i.jsxs("div",{children:[i.jsx("div",{style:{padding:"10px"},children:"middle"}),i.jsx(n,{variant:"middle"})]})]})},S=["Playground","Orientation","Variant"];var d,s,o;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal',
    variant: 'fullWidth',
    absolute: false,
    flexItem: false
  }
}`,...(o=(s=e.parameters)==null?void 0:s.docs)==null?void 0:o.source}}};var l,p,c;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(c=(p=a.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var v,u,x;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(x=(u=t.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};export{a as Orientation,e as Playground,t as Variant,S as __namedExportsOrder,D as default};
