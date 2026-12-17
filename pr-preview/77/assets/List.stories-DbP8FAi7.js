import{r as K,j as e}from"./iframe-D684DLbe.js";import{B as M}from"./Button-Du6Z9JzH.js";import{I as v}from"./index-Wb0hcMk6.js";import{P as Q}from"./Paper-Pp2IYZQ1.js";import{S as U}from"./index-BcjryrL0.js";import{$ as X}from"./Button-j8-4WMLO.js";import{$ as Y}from"./Link-CRXdV2Z4.js";import{c as H}from"./composeClassName-B5FnVyOf.js";import{S as T}from"./Stack-B1VDeN0H.js";import"./preload-helper-Dp1pzeXC.js";import"./useFocusRing-CLCsKwz8.js";import"./useFocusWithin-CCu8LwgY.js";import"./Hidden-DO1Ae_VW.js";import"./usePress-DrX2K41B.js";const g=K.forwardRef(function({as:a,children:n,size:o="m",...f},l){const c=a??"img";return e.jsx(c,{className:`wip-avatar -size-${o}`,...a==="img"&&{type:"img"},...f,ref:l,children:n})}),t=({divider:r=!0,className:a,children:n,...o})=>e.jsx("ul",{className:H("wip-list",r&&"-divider",a),role:"list",...o,children:n});try{t.displayName="List",t.__docgenInfo={description:"",displayName:"List",filePath:"/home/runner/work/wip-ui/wip-ui/src/List/List.tsx",methods:[],props:{divider:{defaultValue:{value:"true"},declarations:[{fileName:"wip-ui/src/List/List.tsx",name:"ListProps"}],description:"行の間に区切り線を引く",name:"divider",parent:{fileName:"wip-ui/src/List/List.tsx",name:"ListProps"},required:!1,tags:{},type:{name:"boolean"}},children:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/List.tsx",name:"ListProps"}],description:"ListItem",name:"children",parent:{fileName:"wip-ui/src/List/List.tsx",name:"ListProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const s=({leading:r,description:a,trailing:n,className:o,children:f,href:l,...c})=>{const I=e.jsxs(e.Fragment,{children:[r&&e.jsx("span",{className:"_leading","aria-hidden":"true",children:r}),e.jsxs("span",{className:"_body",children:[e.jsx("span",{className:"_label",children:f}),a&&e.jsx("span",{className:"_description",children:a})]}),n&&e.jsx("span",{className:"_trailing",children:n}),l&&e.jsx(v,{name:"chevron_right",size:"s",className:"_chevron","aria-hidden":"true"})]}),W=Object.fromEntries(Object.entries(c).filter(([j])=>j==="id"||j.startsWith("aria-")||j.startsWith("data-"))),J=l?e.jsx(Y,{className:"_row -interactive",href:l,...c,children:I}):c.onPress?e.jsx(X,{className:"_row -interactive",...c,children:I}):e.jsx("div",{className:"_row",...W,children:I});return e.jsx("li",{className:H("wip-list-item",o),children:J})};try{s.displayName="ListItem",s.__docgenInfo={description:"",displayName:"ListItem",filePath:"/home/runner/work/wip-ui/wip-ui/src/List/ListItem.tsx",methods:[],props:{leading:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"}],description:"行の先頭に表示するアイコンや Avatar",name:"leading",parent:{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},description:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"}],description:"ラベルの下に表示する補足の文",name:"description",parent:{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},trailing:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"}],description:"行の右端に表示する要素",name:"trailing",parent:{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"}],description:"追加するクラス",name:"className",parent:{fileName:"wip-ui/src/List/ListItem.tsx",name:"ListItemProps"},required:!1,tags:{},type:{name:"string"}},slot:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"}],description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"},required:!1,tags:{},type:{name:"string | null"}}},tags:{}}}catch{}const i=({children:r})=>e.jsx(Q,{outlined:!0,style:{width:400},children:r}),ue={title:"Components/Data Display/List",component:t,subcomponents:{ListItem:s},parameters:{layout:"centered"},tags:["autodocs"],args:{children:null}},d={args:{divider:!0},render:r=>e.jsx(i,{children:e.jsxs(t,{...r,children:[e.jsx(s,{href:"#",children:"プロフィール"}),e.jsx(s,{href:"#",children:"通知"}),e.jsx(s,{href:"#",children:"セキュリティ"})]})})},m={name:"divider",render:()=>e.jsxs(T,{gap:"m",children:[e.jsx(i,{children:e.jsxs(t,{divider:!0,children:[e.jsx(s,{children:"true"}),e.jsx(s,{children:"true"})]})}),e.jsx(i,{children:e.jsxs(t,{divider:!1,children:[e.jsx(s,{leading:e.jsx(g,{src:"https://i.pravatar.cc/150?img=2",alt:"",size:"s"}),children:"false"}),e.jsx(s,{leading:e.jsx(g,{src:"https://i.pravatar.cc/150?img=3",alt:"",size:"s"}),children:"false"})]})})]})},p={name:"leading",render:()=>e.jsxs(T,{gap:"m",children:[e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{leading:e.jsx(v,{name:"folder"}),children:"Icon"}),e.jsx(s,{leading:e.jsx(v,{name:"bill"}),children:"Icon"})]})}),e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{leading:e.jsx(g,{src:"https://i.pravatar.cc/150?img=1",alt:"",size:"s"}),children:"Avatar"}),e.jsx(s,{leading:e.jsx(g,{src:"https://i.pravatar.cc/150?img=4",alt:"",size:"s"}),children:"Avatar"})]})})]})},u={name:"description",render:()=>e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{children:"Google"}),e.jsx(s,{description:"example@gmail.com",children:"Google"})]})})},L={name:"trailing",render:()=>e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{trailing:"2026/12/01",children:"文字"}),e.jsx(s,{trailing:e.jsx(U,{color:"informative",size:"s",children:"現在のセッション"}),children:"Sticker"}),e.jsx(s,{trailing:e.jsx(M,{appearance:"transparent",color:"negative",size:"s",children:"解除"}),children:"Button"})]})})},h={name:"href",render:()=>e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{href:"#",children:"プロフィール"}),e.jsx(s,{href:"#",isDisabled:!0,children:"isDisabled"})]})})},x={name:"onPress",render:()=>e.jsx(i,{children:e.jsxs(t,{children:[e.jsx(s,{onPress:()=>alert("押した"),description:"押すとダイアログが開く",children:"ブラウザ"}),e.jsx(s,{onPress:()=>alert("押した"),isDisabled:!0,children:"isDisabled"})]})})},Le=["Playground","Divider","Leading","Description","Trailing","Href","OnPress"];var N,C,w;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(w=(C=d.parameters)==null?void 0:C.docs)==null?void 0:w.source}}};var P,_,y;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(y=(_=m.parameters)==null?void 0:_.docs)==null?void 0:y.source}}};var D,A,S;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(S=(A=p.parameters)==null?void 0:A.docs)==null?void 0:S.source}}};var b,B,E;u.parameters={...u.parameters,docs:{...(b=u.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'description',
  render: () => <Card>
      <List>
        <ListItem>Google</ListItem>
        <ListItem description="example@gmail.com">Google</ListItem>
      </List>
    </Card>
}`,...(E=(B=u.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var z,k,$;L.parameters={...L.parameters,docs:{...(z=L.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...($=(k=L.parameters)==null?void 0:k.docs)==null?void 0:$.source}}};var F,q,V;h.parameters={...h.parameters,docs:{...(F=h.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'href',
  render: () => <Card>
      <List>
        <ListItem href="#">プロフィール</ListItem>
        <ListItem href="#" isDisabled>
          isDisabled
        </ListItem>
      </List>
    </Card>
}`,...(V=(q=h.parameters)==null?void 0:q.docs)==null?void 0:V.source}}};var R,O,G;x.parameters={...x.parameters,docs:{...(R=x.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(G=(O=x.parameters)==null?void 0:O.docs)==null?void 0:G.source}}};export{u as Description,m as Divider,h as Href,p as Leading,x as OnPress,d as Playground,L as Trailing,Le as __namedExportsOrder,ue as default};
