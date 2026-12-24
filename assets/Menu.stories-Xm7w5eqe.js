import{G as de,j as e,r as P}from"./iframe-ChquLwXC.js";import"./index-oyFT25gI.js";import{G as ce,a as pe}from"./GridItem-Ddgo-UOj.js";import{I as m}from"./index-CmXHUVce.js";import{$ as he,a as fe,b as Me,c as v,d as ge,e as ye,f as Ie,g as r}from"./Dialog-lvERaZkB.js";import{c as w}from"./composeClassName-B5FnVyOf.js";import{B as s}from"./Button-Bkb88td5.js";import{$ as S}from"./Text-BCjM1iPk.js";import"./preload-helper-Dp1pzeXC.js";import"./Link-BPAYkCGV.js";import"./utils-C9S0NHvg.js";import"./mergeProps-C_Un5LHB.js";import"./usePress-C_g1HOiH.js";import"./useFocusWithin-VRyxVJN8.js";import"./useFocusRing-DpLkg3Wf.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-Dfb7IwkD.js";import"./Hidden-B0jvgx79.js";import"./useButton-mPS-IM4c.js";import"./RSPContexts-DqJcIlDV.js";import"./OverlayArrow-CjjW-LTY.js";import"./number-DfkVkf0F.js";import"./useResizeObserver-0sm-Z-om.js";import"./context-B_m_rMaH.js";import"./useControlledState-BRhki2gl.js";import"./Collection-CLghqAwf.js";import"./SelectionIndicator-DJL3OxxG.js";import"./SelectionManager-BsSg4cpi.js";import"./useEvent-Chc_vClm.js";import"./useLocalizedStringFormatter-BHeP5MGZ.js";import"./ListKeyboardDelegate-BmrGrlAy.js";import"./PortalProvider-CEb1u9X5.js";import"./useLabels-DQe5WXu7.js";import"./VisuallyHidden-DoBPQ9AZ.js";const a=({placement:t="bottom start",className:o,...u})=>{const l=de();return e.jsx(he,{className:"wip-menu-popover",placement:t,offset:4,"data-flavor":l,children:e.jsx(fe,{className:w("wip-menu",o),...u})})};try{a.displayName="Menu",a.__docgenInfo={description:"",displayName:"Menu",filePath:"/home/runner/work/wip-ui/wip-ui/src/Menu/Menu.tsx",methods:[],props:{placement:{defaultValue:{value:"bottom start"},declarations:[{fileName:"wip-ui/src/Menu/Menu.tsx",name:"MenuProps"}],description:"トリガーに対してメニューを表示する位置",name:"placement",parent:{fileName:"wip-ui/src/Menu/Menu.tsx",name:"MenuProps"},required:!1,tags:{},type:{name:"enum",raw:"Placement",value:[{value:'"start"'},{value:'"end"'},{value:'"bottom"'},{value:'"bottom left"'},{value:'"bottom right"'},{value:'"bottom start"'},{value:'"bottom end"'},{value:'"top"'},{value:'"top left"'},{value:'"top right"'},{value:'"top start"'},{value:'"top end"'},{value:'"left"'},{value:'"left top"'},{value:'"left bottom"'},{value:'"start top"'},{value:'"start bottom"'},{value:'"right"'},{value:'"right top"'},{value:'"right bottom"'},{value:'"end top"'},{value:'"end bottom"'}]}},renderEmptyState:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuProps"}],description:"Provides content to display when there are no items in the list.",name:"renderEmptyState",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuProps"},required:!1,tags:{},type:{name:"(() => ReactNode)"}},dependencies:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"CollectionProps"}],description:"Values that should invalidate the item cache when using dynamic collections.",name:"dependencies",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"CollectionProps"},required:!1,tags:{},type:{name:"readonly any[]"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"ClassNameOrFunction<MenuRenderProps>"}},style:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"StyleOrFunction<MenuRenderProps>"}},slot:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"}],description:"A slot name for the component. Slots allow the component to receive props from a parent component.\nAn explicit `null` value indicates that the local props completely override all props received from a parent.",name:"slot",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SlotProps"},required:!1,tags:{},type:{name:"string | null"}}},tags:{}}}catch{}const xe=()=>e.jsx(Me,{className:"wip-menu-divider"}),n=({color:t="neutral",leading:o,trailing:u,description:l,textValue:ie,className:oe,children:ue,...le})=>{const _=P.Children.toArray(ue),j=_.filter(i=>P.isValidElement(i)&&i.type===v),N=_.filter(i=>!j.includes(i)),me=N.every(i=>typeof i=="string"||typeof i=="number")?N.join(""):void 0;return e.jsxs(ge,{className:w("wip-menu-item",`-color-${t}`,oe),textValue:ie??me,...le,children:[o&&e.jsx("span",{className:"_leading","aria-hidden":"true",children:o}),e.jsxs("span",{className:"_body",children:[e.jsx(S,{slot:"label",className:"_label",children:N}),l&&e.jsx(S,{slot:"description",className:"_description",children:l})]}),j.length>0&&e.jsx("span",{className:"_shortcut",children:j}),u&&e.jsx("span",{className:"_trailing","aria-hidden":"true",children:u})]})};try{n.displayName="MenuItem",n.__docgenInfo={description:"",displayName:"MenuItem",filePath:"/home/runner/work/wip-ui/wip-ui/src/Menu/MenuItem.tsx",methods:[],props:{color:{defaultValue:{value:"neutral"},declarations:[{fileName:"wip-ui/src/Menu/MenuItem.tsx",name:"MenuItemProps"}],description:"項目の色",name:"color",parent:{fileName:"wip-ui/src/Menu/MenuItem.tsx",name:"MenuItemProps"},required:!1,tags:{},type:{name:"enum",raw:"MenuItemColor",value:[{value:'"negative"'},{value:'"neutral"'}]}},leading:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Menu/MenuItem.tsx",name:"MenuItemProps"}],description:"項目の先頭に表示するアイコン",name:"leading",parent:{fileName:"wip-ui/src/Menu/MenuItem.tsx",name:"MenuItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},trailing:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Menu/MenuItem.tsx",name:"MenuItemProps"}],description:"項目の末尾に表示する要素",name:"trailing",parent:{fileName:"wip-ui/src/Menu/MenuItem.tsx",name:"MenuItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},description:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Menu/MenuItem.tsx",name:"MenuItemProps"}],description:"ラベルの下に表示する補足の文",name:"description",parent:{fileName:"wip-ui/src/Menu/MenuItem.tsx",name:"MenuItemProps"},required:!1,tags:{},type:{name:"ReactNode"}},id:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"}],description:"The unique id of the item.",name:"id",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"},required:!1,tags:{},type:{name:"Key"}},textValue:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"}],description:"A string representation of the item's contents, used for features like typeahead.",name:"textValue",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"},required:!1,tags:{},type:{name:"string"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.",name:"className",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"ClassNameOrFunction<MenuItemRenderProps>"}},style:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"}],description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.",name:"style",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleRenderProps"},required:!1,tags:{},type:{name:"StyleOrFunction<MenuItemRenderProps>"}},"aria-label":{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"}],description:"An accessibility label for this item.",name:"aria-label",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"},required:!1,tags:{},type:{name:"string"}},isDisabled:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"}],description:"Whether the item is disabled.",name:"isDisabled",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"},required:!1,tags:{},type:{name:"boolean"}},value:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"}],description:"The object value that this item represents. When using dynamic collections, this is set automatically.",name:"value",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"},required:!1,tags:{},type:{name:"object"}},onAction:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"}],description:"Handler that is called when the item is selected.",name:"onAction",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"MenuItemProps"},required:!1,tags:{},type:{name:"(() => void)"}}},tags:{}}}catch{}const b=({title:t,className:o,children:u,...l})=>e.jsxs(ye,{className:w("wip-menu-section",o),...l,children:[e.jsx(Ie,{className:"_title",children:t}),u]});try{b.displayName="MenuSection",b.__docgenInfo={description:"",displayName:"MenuSection",filePath:"/home/runner/work/wip-ui/wip-ui/src/Menu/MenuSection.tsx",methods:[],props:{title:{defaultValue:null,declarations:[{fileName:"wip-ui/src/Menu/MenuSection.tsx",name:"MenuSectionProps"}],description:"まとまりの見出し",name:"title",parent:{fileName:"wip-ui/src/Menu/MenuSection.tsx",name:"MenuSectionProps"},required:!0,tags:{},type:{name:"string"}},id:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SectionProps"}],description:"The unique id of the section.",name:"id",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SectionProps"},required:!1,tags:{},type:{name:"Key"}},className:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleProps"}],description:"The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.",name:"className",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleProps"},required:!1,tags:{},type:{name:"string"}},style:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleProps"}],description:"The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element.",name:"style",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"StyleProps"},required:!1,tags:{},type:{name:"CSSProperties"}},value:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SectionProps"}],description:"The object value that this section represents. When using dynamic collections, this is set automatically.",name:"value",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SectionProps"},required:!1,tags:{},type:{name:"object"}},dependencies:{defaultValue:null,declarations:[{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SectionProps"}],description:"Values that should invalidate the item cache when using dynamic collections.",name:"dependencies",parent:{fileName:"wip-ui/node_modules/react-aria-components/dist/types.d.ts",name:"SectionProps"},required:!1,tags:{},type:{name:"readonly any[]"}}},tags:{}}}catch{}const se=["bottom","bottom start","bottom end","bottom left","bottom right","top","top start","top end","top left","top right","left","left top","left bottom","right","right top","right bottom","start","start top","start bottom","end","end top","end bottom"],nn={title:"Components/Actions/Menu",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{placement:{control:"select",options:se}},args:{placement:"bottom start"},render:t=>e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",children:"ファイルの操作"}),e.jsxs(a,{...t,children:[e.jsx(n,{children:"編集"}),e.jsx(n,{children:"複製"}),e.jsx(n,{color:"negative",children:"削除"})]})]})},d={},c={name:"placement",parameters:{layout:"padded"},render:()=>e.jsx(ce,{spacing:"xl",children:se.map(t=>e.jsx(pe,{size:3,children:e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",width:"full",children:t}),e.jsxs(a,{placement:t,children:[e.jsx(n,{children:"編集"}),e.jsx(n,{children:"複製"})]})]})},t))})},p={name:"MenuItem color",render:()=>e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",children:"ファイルの操作"}),e.jsxs(a,{children:[e.jsx(n,{color:"neutral",children:"neutral"}),e.jsx(n,{color:"negative",children:"negative"})]})]})},h={name:"MenuItem leading",render:()=>e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",children:"ファイルの操作"}),e.jsxs(a,{children:[e.jsx(n,{leading:e.jsx(m,{name:"pencil"}),children:"編集"}),e.jsx(n,{leading:e.jsx(m,{name:"copy"}),children:"複製"})]})]})},f={name:"MenuItem trailing",render:()=>e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",children:"ファイルの操作"}),e.jsxs(a,{children:[e.jsx(n,{href:"#",trailing:e.jsx(m,{name:"launch"}),children:"ヘルプを開く"}),e.jsx(n,{href:"#",trailing:e.jsx(m,{name:"launch"}),children:"ドキュメントを開く"})]})]})},M={name:"Keyboard",render:()=>e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",children:"ファイルの操作"}),e.jsxs(a,{children:[e.jsxs(n,{children:["編集",e.jsx(v,{children:"⌘E"})]}),e.jsxs(n,{children:["複製",e.jsx(v,{children:"⌘D"})]})]})]})},g={name:"MenuItem href",render:()=>e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",children:"アカウント"}),e.jsxs(a,{children:[e.jsx(n,{href:"#",leading:e.jsx(m,{name:"gear"}),children:"ユーザー設定"}),e.jsx(n,{href:"#",leading:e.jsx(m,{name:"person"}),children:"プロフィール"})]})]})},y={name:"MenuItem isDisabled",render:()=>e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",children:"ファイルの操作"}),e.jsxs(a,{children:[e.jsx(n,{children:"編集"}),e.jsx(n,{isDisabled:!0,children:"複製"}),e.jsx(n,{color:"negative",isDisabled:!0,children:"削除"})]})]})},I={name:"MenuItem description",render:()=>e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",children:"ファイルの操作"}),e.jsxs(a,{children:[e.jsx(n,{description:"最後に保存した内容に戻します",children:"元に戻す"}),e.jsx(n,{color:"negative",isDisabled:!0,description:"オーナーのみ実行できます",children:"削除"})]})]})},x={name:"MenuSection / MenuDivider",render:()=>e.jsxs(r,{children:[e.jsx(s,{appearance:"outlined",children:"その他の操作"}),e.jsxs(a,{children:[e.jsxs(b,{title:"ファイル",children:[e.jsx(n,{children:"編集"}),e.jsx(n,{children:"複製"})]}),e.jsx(b,{title:"共有",children:e.jsx(n,{children:"リンクをコピー"})}),e.jsx(xe,{}),e.jsx(n,{color:"negative",children:"削除"})]})]})},tn=["Playground","Placement","ItemColor","ItemLeading","ItemTrailing","ItemKeyboard","ItemHref","ItemIsDisabled","ItemDescription","Section"];var D,A,C;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:"{}",...(C=(A=d.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};var E,B,T;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'placement',
  parameters: {
    layout: 'padded'
  },
  render: () => <Grid spacing="xl">
      {placements.map(placement => <GridItem key={placement} size={3}>
          <MenuTrigger>
            <Button appearance="outlined" width="full">
              {placement}
            </Button>
            <Menu placement={placement}>
              <MenuItem>編集</MenuItem>
              <MenuItem>複製</MenuItem>
            </Menu>
          </MenuTrigger>
        </GridItem>)}
    </Grid>
}`,...(T=(B=c.parameters)==null?void 0:B.docs)==null?void 0:T.source}}};var F,V,$;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'MenuItem color',
  render: () => <MenuTrigger>
      <Button appearance="outlined">ファイルの操作</Button>
      <Menu>
        <MenuItem color="neutral">neutral</MenuItem>
        <MenuItem color="negative">negative</MenuItem>
      </Menu>
    </MenuTrigger>
}`,...($=(V=p.parameters)==null?void 0:V.docs)==null?void 0:$.source}}};var q,R,K;h.parameters={...h.parameters,docs:{...(q=h.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'MenuItem leading',
  render: () => <MenuTrigger>
      <Button appearance="outlined">ファイルの操作</Button>
      <Menu>
        <MenuItem leading={<Icon name="pencil" />}>編集</MenuItem>
        <MenuItem leading={<Icon name="copy" />}>複製</MenuItem>
      </Menu>
    </MenuTrigger>
}`,...(K=(R=h.parameters)==null?void 0:R.docs)==null?void 0:K.source}}};var W,z,G;f.parameters={...f.parameters,docs:{...(W=f.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'MenuItem trailing',
  render: () => <MenuTrigger>
      <Button appearance="outlined">ファイルの操作</Button>
      <Menu>
        <MenuItem href="#" trailing={<Icon name="launch" />}>
          ヘルプを開く
        </MenuItem>
        <MenuItem href="#" trailing={<Icon name="launch" />}>
          ドキュメントを開く
        </MenuItem>
      </Menu>
    </MenuTrigger>
}`,...(G=(z=f.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var H,U,k;M.parameters={...M.parameters,docs:{...(H=M.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Keyboard',
  render: () => <MenuTrigger>
      <Button appearance="outlined">ファイルの操作</Button>
      <Menu>
        <MenuItem>
          編集<Keyboard>⌘E</Keyboard>
        </MenuItem>
        <MenuItem>
          複製<Keyboard>⌘D</Keyboard>
        </MenuItem>
      </Menu>
    </MenuTrigger>
}`,...(k=(U=M.parameters)==null?void 0:U.docs)==null?void 0:k.source}}};var L,O,J;g.parameters={...g.parameters,docs:{...(L=g.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'MenuItem href',
  render: () => <MenuTrigger>
      <Button appearance="outlined">アカウント</Button>
      <Menu>
        <MenuItem href="#" leading={<Icon name="gear" />}>
          ユーザー設定
        </MenuItem>
        <MenuItem href="#" leading={<Icon name="person" />}>
          プロフィール
        </MenuItem>
      </Menu>
    </MenuTrigger>
}`,...(J=(O=g.parameters)==null?void 0:O.docs)==null?void 0:J.source}}};var Q,X,Y;y.parameters={...y.parameters,docs:{...(Q=y.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'MenuItem isDisabled',
  render: () => <MenuTrigger>
      <Button appearance="outlined">ファイルの操作</Button>
      <Menu>
        <MenuItem>編集</MenuItem>
        <MenuItem isDisabled>複製</MenuItem>
        <MenuItem color="negative" isDisabled>
          削除
        </MenuItem>
      </Menu>
    </MenuTrigger>
}`,...(Y=(X=y.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,ne;I.parameters={...I.parameters,docs:{...(Z=I.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'MenuItem description',
  render: () => <MenuTrigger>
      <Button appearance="outlined">ファイルの操作</Button>
      <Menu>
        <MenuItem description="最後に保存した内容に戻します">元に戻す</MenuItem>
        <MenuItem color="negative" isDisabled description="オーナーのみ実行できます">
          削除
        </MenuItem>
      </Menu>
    </MenuTrigger>
}`,...(ne=(ee=I.parameters)==null?void 0:ee.docs)==null?void 0:ne.source}}};var te,ae,re;x.parameters={...x.parameters,docs:{...(te=x.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: 'MenuSection / MenuDivider',
  render: () => <MenuTrigger>
      <Button appearance="outlined">その他の操作</Button>
      <Menu>
        <MenuSection title="ファイル">
          <MenuItem>編集</MenuItem>
          <MenuItem>複製</MenuItem>
        </MenuSection>
        <MenuSection title="共有">
          <MenuItem>リンクをコピー</MenuItem>
        </MenuSection>
        <MenuDivider />
        <MenuItem color="negative">削除</MenuItem>
      </Menu>
    </MenuTrigger>
}`,...(re=(ae=x.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};export{p as ItemColor,I as ItemDescription,g as ItemHref,y as ItemIsDisabled,M as ItemKeyboard,h as ItemLeading,f as ItemTrailing,c as Placement,d as Playground,x as Section,tn as __namedExportsOrder,nn as default};
