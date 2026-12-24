import{j as e}from"./iframe-ChquLwXC.js";import{T as a}from"./index-CvgSWG51.js";import{S as x}from"./Stack-BT-pJPGp.js";import"./preload-helper-Dp1pzeXC.js";import"./FieldError-CvndZOda.js";import"./Label-qK2Sk-ER.js";import"./mergeProps-C_Un5LHB.js";import"./composeClassName-B5FnVyOf.js";import"./useLabels-DQe5WXu7.js";import"./utils-C9S0NHvg.js";import"./Hidden-B0jvgx79.js";import"./Text-BCjM1iPk.js";import"./Input-CV2ONv88.js";import"./useFocusWithin-VRyxVJN8.js";import"./useFormReset-D9skVNY9.js";import"./useControlledState-BRhki2gl.js";import"./useFocusRing-DpLkg3Wf.js";import"./Form-hQLQHmVp.js";import"./RSPContexts-DqJcIlDV.js";import"./responsiveClasses-CaDhpJgV.js";const je={title:"Components/Forms/TextField",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{size:{control:"select",options:["s","m","l"]},width:{control:"select",options:["auto","full","half","third"]},color:{control:"select",options:["neutral","negative"]},component:{control:"select",options:["input","textarea"]}}},r={args:{label:"メールアドレス",caption:"例：email@example.com",placeholder:"email@example.com",size:"m",width:"auto",color:"neutral",component:"input",isRequired:!1,isDisabled:!1,isReadOnly:!1}},l={name:"label",render:()=>e.jsx(a,{label:"氏名",placeholder:"山田 太郎"})},u={name:"caption",render:()=>e.jsx(a,{label:"ユーザー名",caption:"半角英数字 20 文字以内で入力してください",placeholder:"pepabo"})},o={name:"placeholder",render:()=>e.jsx(a,{label:"メールアドレス",placeholder:"email@example.com"})},t={name:"size",render:()=>e.jsxs(x,{gap:"s",children:[e.jsx(a,{label:"s",size:"s",placeholder:"入力してください"}),e.jsx(a,{label:"m",size:"m",placeholder:"入力してください"}),e.jsx(a,{label:"l",size:"l",placeholder:"入力してください"})]})},s={name:"width",parameters:{layout:"padded"},render:()=>e.jsxs(x,{gap:"s",children:[e.jsx(a,{label:"auto",width:"auto",placeholder:"入力してください"}),e.jsx(a,{label:"third",width:"third",placeholder:"入力してください"}),e.jsx(a,{label:"half",width:"half",placeholder:"入力してください"}),e.jsx(a,{label:"full",width:"full",placeholder:"入力してください"})]})},n={name:"color",render:()=>e.jsxs(x,{gap:"s",children:[e.jsx(a,{label:"neutral",color:"neutral",placeholder:"入力してください"}),e.jsx(a,{label:"negative",color:"negative",placeholder:"入力してください"})]})},d={name:"component",render:()=>e.jsxs(x,{gap:"s",children:[e.jsx(a,{label:"input",component:"input",placeholder:"1 行のテキスト"}),e.jsx(a,{label:"textarea",component:"textarea",placeholder:"複数行のテキスト"})]})},i={name:"isRequired",render:()=>e.jsx(a,{label:"氏名",placeholder:"山田 太郎",isRequired:!0})},c={name:"isDisabled",render:()=>e.jsx(a,{label:"氏名",defaultValue:"山田 太郎",isDisabled:!0})},p={name:"isReadOnly",render:()=>e.jsx(a,{label:"会員番号",caption:"この項目は変更できません",defaultValue:"123456",isReadOnly:!0})},m={name:"defaultValue",render:()=>e.jsx(a,{label:"氏名",defaultValue:"山田 太郎"})},h={name:"validate",render:()=>e.jsx(a,{label:"ユーザー名",caption:"半角英数字 20 文字以内で入力してください",defaultValue:"ぺぱぼ",validate:ae=>/^[a-zA-Z0-9]*$/.test(ae)?null:"半角英数字で入力してください",validationBehavior:"aria"})},Ee=["Playground","Label","Caption","Placeholder","Size","Width","Color","Component","IsRequired","IsDisabled","IsReadOnly","DefaultValue","Validate"];var b,F,C;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: 'メールアドレス',
    caption: '例：email@example.com',
    placeholder: 'email@example.com',
    size: 'm',
    width: 'auto',
    color: 'neutral',
    component: 'input',
    isRequired: false,
    isDisabled: false,
    isReadOnly: false
  }
}`,...(C=(F=r.parameters)==null?void 0:F.docs)==null?void 0:C.source}}};var f,g,B;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'label',
  render: () => <TextField label="氏名" placeholder="山田 太郎" />
}`,...(B=(g=l.parameters)==null?void 0:g.docs)==null?void 0:B.source}}};var j,E,S;u.parameters={...u.parameters,docs:{...(j=u.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'caption',
  render: () => <TextField label="ユーザー名" caption="半角英数字 20 文字以内で入力してください" placeholder="pepabo" />
}`,...(S=(E=u.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};var T,D,A;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'placeholder',
  render: () => <TextField label="メールアドレス" placeholder="email@example.com" />
}`,...(A=(D=o.parameters)==null?void 0:D.docs)==null?void 0:A.source}}};var R,v,z;t.parameters={...t.parameters,docs:{...(R=t.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'size',
  render: () => <Stack gap="s">
      <TextField label="s" size="s" placeholder="入力してください" />
      <TextField label="m" size="m" placeholder="入力してください" />
      <TextField label="l" size="l" placeholder="入力してください" />
    </Stack>
}`,...(z=(v=t.parameters)==null?void 0:v.docs)==null?void 0:z.source}}};var y,V,w;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'width',
  parameters: {
    layout: 'padded'
  },
  render: () => <Stack gap="s">
      <TextField label="auto" width="auto" placeholder="入力してください" />
      <TextField label="third" width="third" placeholder="入力してください" />
      <TextField label="half" width="half" placeholder="入力してください" />
      <TextField label="full" width="full" placeholder="入力してください" />
    </Stack>
}`,...(w=(V=s.parameters)==null?void 0:V.docs)==null?void 0:w.source}}};var k,O,q;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'color',
  render: () => <Stack gap="s">
      <TextField label="neutral" color="neutral" placeholder="入力してください" />
      <TextField label="negative" color="negative" placeholder="入力してください" />
    </Stack>
}`,...(q=(O=n.parameters)==null?void 0:O.docs)==null?void 0:q.source}}};var I,P,L;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'component',
  render: () => <Stack gap="s">
      <TextField label="input" component="input" placeholder="1 行のテキスト" />
      <TextField label="textarea" component="textarea" placeholder="複数行のテキスト" />
    </Stack>
}`,...(L=(P=d.parameters)==null?void 0:P.docs)==null?void 0:L.source}}};var W,Z,_;i.parameters={...i.parameters,docs:{...(W=i.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'isRequired',
  render: () => <TextField label="氏名" placeholder="山田 太郎" isRequired />
}`,...(_=(Z=i.parameters)==null?void 0:Z.docs)==null?void 0:_.source}}};var $,G,H;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'isDisabled',
  render: () => <TextField label="氏名" defaultValue="山田 太郎" isDisabled />
}`,...(H=(G=c.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};var J,K,M;p.parameters={...p.parameters,docs:{...(J=p.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'isReadOnly',
  render: () => <TextField label="会員番号" caption="この項目は変更できません" defaultValue="123456" isReadOnly />
}`,...(M=(K=p.parameters)==null?void 0:K.docs)==null?void 0:M.source}}};var N,Q,U;m.parameters={...m.parameters,docs:{...(N=m.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'defaultValue',
  render: () => <TextField label="氏名" defaultValue="山田 太郎" />
}`,...(U=(Q=m.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var X,Y,ee;h.parameters={...h.parameters,docs:{...(X=h.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'validate',
  render: () => <TextField label="ユーザー名" caption="半角英数字 20 文字以内で入力してください" defaultValue="ぺぱぼ" validate={value => /^[a-zA-Z0-9]*$/.test(value) ? null : '半角英数字で入力してください'} validationBehavior="aria" />
}`,...(ee=(Y=h.parameters)==null?void 0:Y.docs)==null?void 0:ee.source}}};export{u as Caption,n as Color,d as Component,m as DefaultValue,c as IsDisabled,p as IsReadOnly,i as IsRequired,l as Label,o as Placeholder,r as Playground,t as Size,h as Validate,s as Width,Ee as __namedExportsOrder,je as default};
