import{j as e}from"./iframe-ChquLwXC.js";import{A as h}from"./index-DZe1aFO_.js";import"./index-oyFT25gI.js";import{I as j}from"./index-CmXHUVce.js";import{P as K}from"./Paper-CFj39XJt.js";import{S as M}from"./index-BxT8Wtfk.js";import{$ as Q}from"./Button-Dfb7IwkD.js";import{$ as U}from"./Link-BPAYkCGV.js";import{c as G}from"./composeClassName-B5FnVyOf.js";import{S as H}from"./Stack-BT-pJPGp.js";import{B as X}from"./Button-Bkb88td5.js";import"./preload-helper-Dp1pzeXC.js";import"./responsiveClasses-CaDhpJgV.js";import"./utils-C9S0NHvg.js";import"./mergeProps-C_Un5LHB.js";import"./Hidden-B0jvgx79.js";import"./useButton-mPS-IM4c.js";import"./usePress-C_g1HOiH.js";import"./useFocusWithin-VRyxVJN8.js";import"./useFocusRing-DpLkg3Wf.js";const t=({divider:r=!0,className:a,children:n,...x})=>e.jsx("ul",{className:G("wip-list",r&&"-divider",a),role:"list",...x,children:n});try{t.displayName="List",t.__docgenInfo={description:"",displayName:"List",filePath:"/home/runner/work/wip-ui/wip-ui/src/List/List.tsx",methods:[],props:{divider:{defaultValue:{value:"true"},declarations:[{fileName:"wip-ui/src/List/List.tsx",name:"ListProps"}],description:"行の間に区切り線を引く",name:"divider",parent:{fileName:"wip-ui/src/List/List.tsx",name:"ListProps"},required:!1,tags:{},type:{name:"boolean"}},children:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/List.tsx",name:"ListProps"}],description:"ListItem",name:"children",parent:{fileName:"wip-ui/src/List/List.tsx",name:"ListProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const s=({leading:r,description:a,trailing:n,className:x,children:T,href:g,...c})=>{const f=e.jsxs(e.Fragment,{children:[r&&e.jsx("span",{className:"_leading","aria-hidden":"true",children:r}),e.jsxs("span",{className:"_body",children:[e.jsx("span",{className:"_label",children:T}),a&&e.jsx("span",{className:"_description",children:a})]}),n&&e.jsx("span",{className:"_trailing",children:n}),g&&e.jsx(j,{name:"chevron_right",size:"s",className:"_chevron","aria-hidden":"true"})]}),W=Object.fromEntries(Object.entries(c).filter(([I])=>I==="id"||I.startsWith("aria-")||I.startsWith("data-"))),J=g?e.jsx(U,{className:"_row -interactive",href:g,...c,children:f}):c.onPress?e.jsx(Q,{className:"_row -interactive",...c,children:f}):e.jsx("div",{className:"_row",...W,children:f});return e.jsx("li",{className:G("wip-list-item",x),children:J})};try{s.displayName="ListItem",s.__docgenInfo={description:"",displayName:"ListItem",filePath:"/home/runner/work/wip-ui/wip-ui/src/List/ListItem.tsx",methods:[],props:{leading:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"}],description:"行の先頭に表示するアイコンや Avatar",name:"leading",parent:{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},description:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"}],description:"ラベルの下に表示する補足の文",name:"description",parent:{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},trailing:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"}],description:"行の右端に表示する要素",name:"trailing",parent:{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"}],description:"追加するクラス",name:"className",parent:{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"},required:!1,tags:{},type:{name:"string"}},slot:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"}],description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"},required:!1,tags:{},type:{name:"string | null"}}},tags:{}}}catch{}const i=({children:r})=>e.jsx(K,{outlined:!0,style:{width:400},children:r}),fe={title:"Components/Data Display/List",component:t,subcomponents:{ListItem:s},parameters:{layout:"centered"},tags:["autodocs"],args:{children:null}},o={args:{divider:!0},render:r=>e.jsx(i,{children:e.jsxs(t,{...r,children:[e.jsx(s,{href:"#",children:"プロフィール"}),e.jsx(s,{href:"#",children:"通知"}),e.jsx(s,{href:"#",children:"セキュリティ"})]})})},l={name:"divider",render:()=>e.jsxs(H,{gap:"m",children:[e.jsx(i,{children:e.jsxs(t,{divider:!0,children:[e.jsx(s,{children:"true"}),e.jsx(s,{children:"true"})]})}),e.jsx(i,{children:e.jsxs(t,{divider:!1,children:[e.jsx(s,{leading:e.jsx(h,{src:"https://i.pravatar.cc/150?img=2",alt:"",size:"s"}),children:"false"}),e.jsx(s,{leading:e.jsx(h,{src:"https://i.pravatar.cc/150?img=3",alt:"",size:"s"}),children:"false"})]})})]})},d={name:"leading",render:()=>e.jsxs(H,{gap:"m",children:[e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{leading:e.jsx(j,{name:"folder"}),children:"Icon"}),e.jsx(s,{leading:e.jsx(j,{name:"bill"}),children:"Icon"})]})}),e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{leading:e.jsx(h,{src:"https://i.pravatar.cc/150?img=1",alt:"",size:"s"}),children:"Avatar"}),e.jsx(s,{leading:e.jsx(h,{src:"https://i.pravatar.cc/150?img=4",alt:"",size:"s"}),children:"Avatar"})]})})]})},m={name:"description",render:()=>e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{children:"Google"}),e.jsx(s,{description:"example@gmail.com",children:"Google"})]})})},p={name:"trailing",render:()=>e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{trailing:"2026/12/01",children:"文字"}),e.jsx(s,{trailing:e.jsx(M,{color:"informative",size:"s",children:"現在のセッション"}),children:"Sticker"}),e.jsx(s,{trailing:e.jsx(X,{appearance:"transparent",color:"negative",size:"s",children:"解除"}),children:"Button"})]})})},u={name:"href",render:()=>e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{href:"#",children:"プロフィール"}),e.jsx(s,{href:"#",isDisabled:!0,children:"isDisabled"})]})})},L={name:"onPress",render:()=>e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{onPress:()=>alert("押した"),description:"押すとダイアログが開く",children:"ブラウザ"}),e.jsx(s,{onPress:()=>alert("押した"),isDisabled:!0,children:"isDisabled"})]})})},Ie=["Playground","Divider","Leading","Description","Trailing","Href","OnPress"];var v,N,C;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    divider: true
  },
  render: args => <Card>
      <List {...args}>
        <ListItem href="#">プロフィール</ListItem>
        <ListItem href="#">通知</ListItem>
        <ListItem href="#">セキュリティ</ListItem>
      </List>
    </Card>
}`,...(C=(N=o.parameters)==null?void 0:N.docs)==null?void 0:C.source}}};var P,_,w;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'divider',
  render: () => <Stack gap="m">
      <Card>
        <List divider>
          <ListItem>true</ListItem>
          <ListItem>true</ListItem>
        </List>
      </Card>
      <Card>
        <List divider={false}>
          <ListItem leading={<Avatar src="https://i.pravatar.cc/150?img=2" alt="" size="s" />}>
            false
          </ListItem>
          <ListItem leading={<Avatar src="https://i.pravatar.cc/150?img=3" alt="" size="s" />}>
            false
          </ListItem>
        </List>
      </Card>
    </Stack>
}`,...(w=(_=l.parameters)==null?void 0:_.docs)==null?void 0:w.source}}};var D,y,A;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'leading',
  render: () => <Stack gap="m">
      <Card>
        <List>
          <ListItem leading={<Icon name="folder" />}>Icon</ListItem>
          <ListItem leading={<Icon name="bill" />}>Icon</ListItem>
        </List>
      </Card>
      <Card>
        <List>
          <ListItem leading={<Avatar src="https://i.pravatar.cc/150?img=1" alt="" size="s" />}>
            Avatar
          </ListItem>
          <ListItem leading={<Avatar src="https://i.pravatar.cc/150?img=4" alt="" size="s" />}>
            Avatar
          </ListItem>
        </List>
      </Card>
    </Stack>
}`,...(A=(y=d.parameters)==null?void 0:y.docs)==null?void 0:A.source}}};var S,b,B;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'description',
  render: () => <Card>
      <List>
        <ListItem>Google</ListItem>
        <ListItem description="example@gmail.com">Google</ListItem>
      </List>
    </Card>
}`,...(B=(b=m.parameters)==null?void 0:b.docs)==null?void 0:B.source}}};var E,z,k;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'trailing',
  render: () => <Card>
      <List>
        <ListItem trailing="2026/12/01">文字</ListItem>
        <ListItem trailing={<Sticker color="informative" size="s">
              現在のセッション
            </Sticker>}>
          Sticker
        </ListItem>
        <ListItem trailing={<Button appearance="transparent" color="negative" size="s">
              解除
            </Button>}>
          Button
        </ListItem>
      </List>
    </Card>
}`,...(k=(z=p.parameters)==null?void 0:z.docs)==null?void 0:k.source}}};var F,$,q;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'href',
  render: () => <Card>
      <List>
        <ListItem href="#">プロフィール</ListItem>
        <ListItem href="#" isDisabled>
          isDisabled
        </ListItem>
      </List>
    </Card>
}`,...(q=($=u.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var V,O,R;L.parameters={...L.parameters,docs:{...(V=L.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'onPress',
  render: () => <Card>
      <List>
        <ListItem onPress={() => alert('押した')} description="押すとダイアログが開く">
          ブラウザ
        </ListItem>
        <ListItem onPress={() => alert('押した')} isDisabled>
          isDisabled
        </ListItem>
      </List>
    </Card>
}`,...(R=(O=L.parameters)==null?void 0:O.docs)==null?void 0:R.source}}};export{m as Description,l as Divider,u as Href,d as Leading,L as OnPress,o as Playground,p as Trailing,Ie as __namedExportsOrder,fe as default};
