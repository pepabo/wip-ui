import{j as e,r as i}from"./iframe-CLYUek00.js";import{I as V}from"./index-DG7OTWKo.js";import{c as q}from"./composeClassName-B5FnVyOf.js";import{r as M}from"./responsiveClasses-CaDhpJgV.js";import{$ as O}from"./VisuallyHidden-CoSdLR4j.js";import{S as I}from"./Stack-AJ7_P2ge.js";import"./preload-helper-Dp1pzeXC.js";import"./mergeProps-D9y2mJGe.js";import"./useFocusWithin-iVJRaAaG.js";const k=i.createContext({number:1,state:"upcoming"}),$=()=>i.useContext(k),R=(a,r)=>a<r?"completed":a===r?"current":"upcoming",z=a=>i.Children.toArray(a).filter(i.isValidElement).flatMap(r=>r.type===i.Fragment?z(r.props.children):[r]),n=({activeIndex:a,orientation:r="horizontal",className:S,children:x,...p})=>{const s=z(x);return e.jsx("ol",{className:q("wip-stepper",M("orientation",r,"horizontal"),S),...p,children:s.map((h,C)=>e.jsx(k.Provider,{value:{number:C+1,state:R(C,a)},children:h},h.key))})};try{n.displayName="Stepper",n.__docgenInfo={description:"",displayName:"Stepper",filePath:"/home/runner/work/wip-ui/wip-ui/src/Stepper/Stepper.tsx",methods:[],props:{activeIndex:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Stepper/Stepper.tsx",name:"StepperProps"}],description:"現在のステップの位置。0 始まり",name:"activeIndex",parent:{fileName:"wip-ui/src/Stepper/Stepper.tsx",name:"StepperProps"},required:!0,tags:{},type:{name:"number"}},orientation:{defaultValue:{value:"horizontal"},declarations:[{fileName:"wip-ui/src/Stepper/Stepper.tsx",name:"StepperProps"}],description:"並べる向き。レスポンシブ対応",name:"orientation",parent:{fileName:"wip-ui/src/Stepper/Stepper.tsx",name:"StepperProps"},required:!1,tags:{},type:{name:"Responsive<StepperOrientation>"}},"aria-label":{defaultValue:null,declarations:[{fileName:"wip-ui/src/Stepper/Stepper.tsx",name:"StepperProps"}],description:"手順全体の、支援技術向けの名前",name:"aria-label",parent:{fileName:"wip-ui/src/Stepper/Stepper.tsx",name:"StepperProps"},required:!0,tags:{},type:{name:"string"}}},tags:{}}}catch{}const t=({description:a,isInvalid:r=!1,children:S})=>{const{number:x,state:p}=$(),s=r?"エラー":p==="completed"?"完了":void 0;return e.jsxs("li",{className:"_item","data-state":p,"data-invalid":r||void 0,"aria-current":p==="current"?"step":void 0,children:[e.jsx("span",{className:"_marker","aria-hidden":"true",children:r?"!":p==="completed"?e.jsx(V,{name:"check",size:"s"}):x}),e.jsxs("span",{className:"_body",children:[e.jsxs("span",{className:"_label",children:[s&&e.jsxs(O,{elementType:"span",children:[s,": "]}),S]}),a&&e.jsx("span",{className:"_description",children:a})]})]})};try{t.displayName="StepperItem",t.__docgenInfo={description:"",displayName:"StepperItem",filePath:"/home/runner/work/wip-ui/wip-ui/src/Stepper/StepperItem.tsx",methods:[],props:{description:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Stepper/StepperItem.tsx",name:"StepperItemProps"}],description:"ラベルの下に出す補足説明",name:"description",parent:{fileName:"wip-ui/src/Stepper/StepperItem.tsx",name:"StepperItemProps"},required:!1,tags:{},type:{name:"string"}},isInvalid:{defaultValue:{value:"false"},declarations:[{fileName:"wip-ui/src/Stepper/StepperItem.tsx",name:"StepperItemProps"}],description:"入力に不備があるなど、そのステップにエラーがあることを示す",name:"isInvalid",parent:{fileName:"wip-ui/src/Stepper/StepperItem.tsx",name:"StepperItemProps"},required:!1,tags:{},type:{name:"boolean"}},children:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Stepper/StepperItem.tsx",name:"StepperItemProps"}],description:"ステップのラベル",name:"children",parent:{fileName:"wip-ui/src/Stepper/StepperItem.tsx",name:"StepperItemProps"},required:!0,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}const X={title:"Components/Data Display/Stepper",component:n,subcomponents:{StepperItem:t},parameters:{layout:"padded"},tags:["autodocs"],args:{activeIndex:0,"aria-label":"手順",children:null},argTypes:{orientation:{control:"select",options:["horizontal","vertical"]}}},u=[e.jsx(t,{children:"プランを選ぶ"},"plan"),e.jsx(t,{children:"アカウントを入力"},"account"),e.jsx(t,{children:"支払い方法を登録"},"payment"),e.jsx(t,{children:"内容を確認"},"confirm")],o={args:{activeIndex:1,orientation:"horizontal","aria-label":"申し込みの手順",children:u}},c={name:"activeIndex",render:()=>e.jsxs(I,{gap:"xl",children:[e.jsx(n,{activeIndex:0,"aria-label":"申し込みの手順",children:u}),e.jsx(n,{activeIndex:2,"aria-label":"申し込みの手順",children:u}),e.jsx(n,{activeIndex:4,"aria-label":"申し込みの手順",children:u})]})},l={name:"orientation",render:()=>e.jsxs(I,{gap:"xl",children:[e.jsx(n,{activeIndex:1,orientation:"horizontal","aria-label":"申し込みの手順",children:u}),e.jsx(n,{activeIndex:1,orientation:"vertical","aria-label":"申し込みの手順",children:u})]})},m={name:"StepperItem description",render:()=>e.jsxs(I,{gap:"xl",children:[e.jsxs(n,{activeIndex:1,"aria-label":"独自ドメインの設定手順",children:[e.jsx(t,{description:"DNS に CNAME レコードを追加します",children:"レコードを追加"}),e.jsx(t,{description:"証明書の発行を待っています",children:"証明書を発行"}),e.jsx(t,{description:"公開先を新しいドメインに切り替えます",children:"公開先を切り替え"})]}),e.jsxs(n,{activeIndex:1,orientation:"vertical","aria-label":"独自ドメインの設定手順",children:[e.jsx(t,{description:"DNS に CNAME レコードを追加します",children:"レコードを追加"}),e.jsx(t,{description:"証明書の発行を待っています",children:"証明書を発行"}),e.jsx(t,{description:"公開先を新しいドメインに切り替えます",children:"公開先を切り替え"})]})]})},d={name:"StepperItem isInvalid",render:()=>e.jsxs(n,{activeIndex:2,"aria-label":"申し込みの手順",children:[e.jsx(t,{children:"プランを選ぶ"}),e.jsx(t,{isInvalid:!0,description:"入力に不備があります",children:"アカウントを入力"}),e.jsx(t,{children:"支払い方法を登録"}),e.jsx(t,{children:"内容を確認"})]})},Y=["Playground","ActiveIndex","Orientation","ItemDescription","ItemIsInvalid"];var F,v,E;o.parameters={...o.parameters,docs:{...(F=o.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    activeIndex: 1,
    orientation: 'horizontal',
    'aria-label': '申し込みの手順',
    children: items
  }
}`,...(E=(v=o.parameters)==null?void 0:v.docs)==null?void 0:E.source}}};var f,B,A;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'activeIndex',
  render: () => <Stack gap="xl">
      <Stepper activeIndex={0} aria-label="申し込みの手順">
        {items}
      </Stepper>
      <Stepper activeIndex={2} aria-label="申し込みの手順">
        {items}
      </Stepper>
      <Stepper activeIndex={4} aria-label="申し込みの手順">
        {items}
      </Stepper>
    </Stack>
}`,...(A=(B=c.parameters)==null?void 0:B.docs)==null?void 0:A.source}}};var j,g,N;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'orientation',
  render: () => <Stack gap="xl">
      <Stepper activeIndex={1} orientation="horizontal" aria-label="申し込みの手順">
        {items}
      </Stepper>
      <Stepper activeIndex={1} orientation="vertical" aria-label="申し込みの手順">
        {items}
      </Stepper>
    </Stack>
}`,...(N=(g=l.parameters)==null?void 0:g.docs)==null?void 0:N.source}}};var b,y,_;m.parameters={...m.parameters,docs:{...(b=m.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'StepperItem description',
  render: () => <Stack gap="xl">
      <Stepper activeIndex={1} aria-label="独自ドメインの設定手順">
        <StepperItem description="DNS に CNAME レコードを追加します">レコードを追加</StepperItem>
        <StepperItem description="証明書の発行を待っています">証明書を発行</StepperItem>
        <StepperItem description="公開先を新しいドメインに切り替えます">
          公開先を切り替え
        </StepperItem>
      </Stepper>
      <Stepper activeIndex={1} orientation="vertical" aria-label="独自ドメインの設定手順">
        <StepperItem description="DNS に CNAME レコードを追加します">レコードを追加</StepperItem>
        <StepperItem description="証明書の発行を待っています">証明書を発行</StepperItem>
        <StepperItem description="公開先を新しいドメインに切り替えます">
          公開先を切り替え
        </StepperItem>
      </Stepper>
    </Stack>
}`,...(_=(y=m.parameters)==null?void 0:y.docs)==null?void 0:_.source}}};var w,D,P;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'StepperItem isInvalid',
  render: () => <Stepper activeIndex={2} aria-label="申し込みの手順">
      <StepperItem>プランを選ぶ</StepperItem>
      <StepperItem isInvalid description="入力に不備があります">
        アカウントを入力
      </StepperItem>
      <StepperItem>支払い方法を登録</StepperItem>
      <StepperItem>内容を確認</StepperItem>
    </Stepper>
}`,...(P=(D=d.parameters)==null?void 0:D.docs)==null?void 0:P.source}}};export{c as ActiveIndex,m as ItemDescription,d as ItemIsInvalid,l as Orientation,o as Playground,Y as __namedExportsOrder,X as default};
