import{j as e}from"./iframe-BUzJsN-g.js";import{A as g}from"./index-DAL_4IAh.js";import"./index-C_nhQnvM.js";import{I}from"./index-DqtsbhK0.js";import{P as K}from"./Paper-Au1RTdCU.js";import{S as M}from"./index-D2IKJe5g.js";import{$ as Q}from"./Button-CR_6Mpk8.js";import{$ as U}from"./Link-Cgg0F0vv.js";import{c as G}from"./composeClassName-B5FnVyOf.js";import{S as H}from"./Stack-GL21pbGq.js";import{B as X}from"./Button-CWhYKup4.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-WGBLNFXe.js";import"./Hidden-KymwmBMU.js";import"./usePress-r4954VIF.js";import"./useFocusRing-DNxU-WzO.js";const s=({divider:t=!0,className:i,children:n,...x})=>e.jsx("ul",{className:G("wip-list",t&&"-divider",i),role:"list",...x,children:n});try{s.displayName="List",s.__docgenInfo={description:"",displayName:"List",props:{divider:{defaultValue:{value:"true"},description:"行の間に区切り線を引く",name:"divider",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"ListItem",name:"children",required:!0,type:{name:"ReactNode"}}}}}catch{}const r=({leading:t,description:i,trailing:n,className:x,children:T,href:L,...c})=>{const j=e.jsxs(e.Fragment,{children:[t&&e.jsx("span",{className:"_leading","aria-hidden":"true",children:t}),e.jsxs("span",{className:"_body",children:[e.jsx("span",{className:"_label",children:T}),i&&e.jsx("span",{className:"_description",children:i})]}),n&&e.jsx("span",{className:"_trailing",children:n}),L&&e.jsx(I,{name:"chevron_right",size:"s",className:"_chevron","aria-hidden":"true"})]}),W=Object.fromEntries(Object.entries(c).filter(([f])=>f==="id"||f.startsWith("aria-")||f.startsWith("data-"))),J=L?e.jsx(U,{className:"_row -interactive",href:L,...c,children:j}):c.onPress?e.jsx(Q,{className:"_row -interactive",...c,children:j}):e.jsx("div",{className:"_row",...W,children:j});return e.jsx("li",{className:G("wip-list-item",x),children:J})};try{r.displayName="ListItem",r.__docgenInfo={description:"",displayName:"ListItem",props:{leading:{defaultValue:null,description:"行の先頭に表示するアイコンや Avatar",name:"leading",required:!1,type:{name:"ReactNode"}},description:{defaultValue:null,description:"ラベルの下に表示する補足の文",name:"description",required:!1,type:{name:"ReactNode"}},trailing:{defaultValue:null,description:"行の右端に表示する要素",name:"trailing",required:!1,type:{name:"ReactNode"}},className:{defaultValue:null,description:"追加するクラス",name:"className",required:!1,type:{name:"string"}},slot:{defaultValue:null,description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",required:!1,type:{name:"string | null"}}}}}catch{}const a=({children:t})=>e.jsx(K,{outlined:!0,style:{width:400},children:t}),he={title:"Components/Data Display/List",component:s,subcomponents:{ListItem:r},parameters:{layout:"centered"},tags:["autodocs"],args:{children:null}},d={args:{divider:!0},render:t=>e.jsx(a,{children:e.jsxs(s,{...t,children:[e.jsx(r,{href:"#",children:"プロフィール"}),e.jsx(r,{href:"#",children:"通知"}),e.jsx(r,{href:"#",children:"セキュリティ"})]})})},l={name:"divider",render:()=>e.jsxs(H,{gap:"m",children:[e.jsx(a,{children:e.jsxs(s,{divider:!0,children:[e.jsx(r,{children:"true"}),e.jsx(r,{children:"true"})]})}),e.jsx(a,{children:e.jsxs(s,{divider:!1,children:[e.jsx(r,{leading:e.jsx(g,{src:"https://i.pravatar.cc/150?img=2",alt:"",size:"s"}),children:"false"}),e.jsx(r,{leading:e.jsx(g,{src:"https://i.pravatar.cc/150?img=3",alt:"",size:"s"}),children:"false"})]})})]})},o={name:"leading",render:()=>e.jsxs(H,{gap:"m",children:[e.jsx(a,{children:e.jsxs(s,{children:[e.jsx(r,{leading:e.jsx(I,{name:"folder"}),children:"Icon"}),e.jsx(r,{leading:e.jsx(I,{name:"bill"}),children:"Icon"})]})}),e.jsx(a,{children:e.jsxs(s,{children:[e.jsx(r,{leading:e.jsx(g,{src:"https://i.pravatar.cc/150?img=1",alt:"",size:"s"}),children:"Avatar"}),e.jsx(r,{leading:e.jsx(g,{src:"https://i.pravatar.cc/150?img=4",alt:"",size:"s"}),children:"Avatar"})]})})]})},m={name:"description",render:()=>e.jsx(a,{children:e.jsxs(s,{children:[e.jsx(r,{children:"Google"}),e.jsx(r,{description:"example@gmail.com",children:"Google"})]})})},u={name:"trailing",render:()=>e.jsx(a,{children:e.jsxs(s,{children:[e.jsx(r,{trailing:"2026/12/01",children:"文字"}),e.jsx(r,{trailing:e.jsx(M,{color:"informative",size:"s",children:"現在のセッション"}),children:"Sticker"}),e.jsx(r,{trailing:e.jsx(X,{appearance:"transparent",color:"negative",size:"s",children:"解除"}),children:"Button"})]})})},p={name:"href",render:()=>e.jsx(a,{children:e.jsxs(s,{children:[e.jsx(r,{href:"#",children:"プロフィール"}),e.jsx(r,{href:"#",isDisabled:!0,children:"isDisabled"})]})})},h={name:"onPress",render:()=>e.jsx(a,{children:e.jsxs(s,{children:[e.jsx(r,{onPress:()=>alert("押した"),description:"押すとダイアログが開く",children:"ブラウザ"}),e.jsx(r,{onPress:()=>alert("押した"),isDisabled:!0,children:"isDisabled"})]})})};var v,_,C;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(C=(_=d.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};var A,D,N;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(N=(D=l.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var b,y,S;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(S=(y=o.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var B,P,z;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'description',
  render: () => <Card>
      <List>
        <ListItem>Google</ListItem>
        <ListItem description="example@gmail.com">Google</ListItem>
      </List>
    </Card>
}`,...(z=(P=m.parameters)==null?void 0:P.docs)==null?void 0:z.source}}};var E,F,k;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(k=(F=u.parameters)==null?void 0:F.docs)==null?void 0:k.source}}};var w,$,q;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'href',
  render: () => <Card>
      <List>
        <ListItem href="#">プロフィール</ListItem>
        <ListItem href="#" isDisabled>
          isDisabled
        </ListItem>
      </List>
    </Card>
}`,...(q=($=p.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var V,O,R;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(R=(O=h.parameters)==null?void 0:O.docs)==null?void 0:R.source}}};const ge=["Playground","Divider","Leading","Description","Trailing","Href","OnPress"];export{m as Description,l as Divider,p as Href,o as Leading,h as OnPress,d as Playground,u as Trailing,ge as __namedExportsOrder,he as default};
