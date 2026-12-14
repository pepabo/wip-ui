import{j as e}from"./iframe-C5slMvqt.js";import{C as r}from"./index-Dlc4KvNZ.js";import{S as I}from"./Stack-NY8j-k4G.js";import"./preload-helper-Dp1pzeXC.js";import"./RSPContexts-DagW6J8U.js";import"./useFocusRing-DXl4YgA4.js";import"./clsx-B-dksMZM.js";import"./Form-CeOq5SSv.js";import"./usePress-Cs9f5KjK.js";import"./useToggleState-iV9JHNSQ.js";import"./useFormReset-DADU9GuU.js";import"./useControlledState-Dm4HfmIe.js";import"./VisuallyHidden-B-IASGEw.js";import"./index-DE66qjlL.js";import"./responsiveClasses-CaDhpJgV.js";import"./composeClassName-szFYzNG4.js";const z={title:"Components/Forms/Checkbox",component:r,parameters:{layout:"padded"},tags:["autodocs"],args:{children:null},argTypes:{isDisabled:{control:"boolean"},isIndeterminate:{control:"boolean"},isSelected:{control:"boolean"}}},s={args:{children:"Checkbox",isIndeterminate:!1,isDisabled:!1}},a={name:"isSelected",render:()=>e.jsxs(I,{flexDirection:"row",gap:"s",children:[e.jsx(r,{children:"Unselected"}),e.jsx(r,{isSelected:!0,children:"Selected"})]})},o={name:"isIndeterminate",render:()=>e.jsx(r,{isIndeterminate:!0,children:"Select all"})},t={name:"isDisabled",render:()=>e.jsxs(I,{flexDirection:"row",gap:"s",children:[e.jsx(r,{isDisabled:!0,children:"Disabled"}),e.jsx(r,{isDisabled:!0,isSelected:!0,children:"Disabled"})]})},i={name:"aria-label",args:{children:null,"aria-label":"Select row"}};var c,n,l;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    children: 'Checkbox',
    isIndeterminate: false,
    isDisabled: false
  }
}`,...(l=(n=s.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var d,m,p;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'isSelected',
  render: () => <Stack flexDirection="row" gap="s">
      <Checkbox>Unselected</Checkbox>
      <Checkbox isSelected>Selected</Checkbox>
    </Stack>
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var b,u,x;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'isIndeterminate',
  render: () => <Checkbox isIndeterminate>Select all</Checkbox>
}`,...(x=(u=o.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var h,S,k;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <Stack flexDirection="row" gap="s">
      <Checkbox isDisabled>Disabled</Checkbox>
      <Checkbox isDisabled isSelected>
        Disabled
      </Checkbox>
    </Stack>
}`,...(k=(S=t.parameters)==null?void 0:S.docs)==null?void 0:k.source}}};var D,g,C;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'aria-label',
  args: {
    children: null,
    'aria-label': 'Select row'
  }
}`,...(C=(g=i.parameters)==null?void 0:g.docs)==null?void 0:C.source}}};const B=["Playground","IsSelected","IsIndeterminate","IsDisabled","AriaLabel"];export{i as AriaLabel,t as IsDisabled,o as IsIndeterminate,a as IsSelected,s as Playground,B as __namedExportsOrder,z as default};
