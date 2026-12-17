import{j as e}from"./iframe-DK2WiT8g.js";import{C as r}from"./index-Cm9Ky8Ei.js";import{S as I}from"./Stack-BDOARcmS.js";import"./preload-helper-Dp1pzeXC.js";import"./Checkbox-BdDE7g2w.js";import"./RSPContexts-Y5JYKF3i.js";import"./utils-P62gOCOO.js";import"./mergeProps-C4RU29S7.js";import"./composeClassName-B5FnVyOf.js";import"./Form-DQHoyYGI.js";import"./useFocusRing-Dnjoc6zC.js";import"./useFocusWithin-axDjvyfP.js";import"./usePress-CC6iRcnX.js";import"./useToggle-MNU_TpGE.js";import"./useFormReset-DfOX5Snq.js";import"./useToggleState-B0UuWm1Y.js";import"./useControlledState-DH6GiB2t.js";import"./VisuallyHidden-BFW1K5x_.js";import"./index-Cn_OWNhq.js";import"./responsiveClasses-CaDhpJgV.js";const J={title:"Components/Forms/Checkbox",component:r,parameters:{layout:"padded"},tags:["autodocs"],args:{children:null},argTypes:{isDisabled:{control:"boolean"},isIndeterminate:{control:"boolean"},isSelected:{control:"boolean"}}},s={args:{children:"Checkbox",isIndeterminate:!1,isDisabled:!1}},a={name:"isSelected",render:()=>e.jsxs(I,{flexDirection:"row",gap:"s",children:[e.jsx(r,{children:"Unselected"}),e.jsx(r,{isSelected:!0,children:"Selected"})]})},o={name:"isIndeterminate",render:()=>e.jsx(r,{isIndeterminate:!0,children:"Select all"})},t={name:"isDisabled",render:()=>e.jsxs(I,{flexDirection:"row",gap:"s",children:[e.jsx(r,{isDisabled:!0,children:"Disabled"}),e.jsx(r,{isDisabled:!0,isSelected:!0,children:"Disabled"})]})},n={name:"aria-label",args:{children:null,"aria-label":"Select row"}},K=["Playground","IsSelected","IsIndeterminate","IsDisabled","AriaLabel"];var i,c,l;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    children: 'Checkbox',
    isIndeterminate: false,
    isDisabled: false
  }
}`,...(l=(c=s.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,m,p;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(k=(S=t.parameters)==null?void 0:S.docs)==null?void 0:k.source}}};var D,g,C;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'aria-label',
  args: {
    children: null,
    'aria-label': 'Select row'
  }
}`,...(C=(g=n.parameters)==null?void 0:g.docs)==null?void 0:C.source}}};export{n as AriaLabel,t as IsDisabled,o as IsIndeterminate,a as IsSelected,s as Playground,K as __namedExportsOrder,J as default};
