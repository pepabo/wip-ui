import{j as e}from"./iframe-BcGYFU0x.js";import{C as a}from"./index-CHCDT2ab.js";import{T as s,$ as C,C as n,a as x,b as r,c as l}from"./index-Btw-J8BX.js";import{S as k}from"./Stack-DHAquIqg.js";import"./preload-helper-Dp1pzeXC.js";import"./RSPContexts-B63w0WsP.js";import"./utils-BiMpZlgm.js";import"./composeClassName-B5FnVyOf.js";import"./Form-CEbOMdr1.js";import"./useFocusRing-D62y0OnM.js";import"./usePress-DoQUN6Ez.js";import"./useToggleState-B47ltfLL.js";import"./useFormReset-BElaEMoK.js";import"./useControlledState-4OvqTrIN.js";import"./VisuallyHidden-BfKfZNfG.js";import"./index-D9OSRl2v.js";import"./Button-U6yrYW3H.js";import"./Hidden-D9gox3BR.js";import"./Collection-DWX35Xk0.js";import"./DragAndDrop-B_eY5R4D.js";import"./getScrollParent-hjNVa7iN.js";import"./keyboard-CRIS50i8.js";import"./context-CNDLgZ1E.js";import"./SelectionManager-BUcqHlY5.js";import"./useEvent-Dbo_bli9.js";import"./FocusScope-Byew4_Jo.js";import"./SelectionIndicator-B9TZuO7v.js";import"./useLocalizedStringFormatter-CwhhGJMM.js";const ee={title:"Components/Data Display/Table",component:s,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{selectionMode:{control:"select",options:["none","single","multiple"]},nowrap:{control:"boolean"}}},i={args:{"aria-label":"ファイル一覧",selectionMode:"none",nowrap:!0},render:o=>e.jsxs(s,{...o,children:[e.jsxs(C,{children:[e.jsx(n,{isRowHeader:!0,children:"名前"}),e.jsx(n,{children:"種類"}),e.jsx(n,{children:"更新日"})]}),e.jsxs(x,{children:[e.jsxs(r,{children:[e.jsx(l,{children:"Document.pdf"}),e.jsx(l,{children:"PDF"}),e.jsx(l,{children:"2024-01-15"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"Image.png"}),e.jsx(l,{children:"画像"}),e.jsx(l,{children:"2024-01-14"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"Spreadsheet.xlsx"}),e.jsx(l,{children:"Excel"}),e.jsx(l,{children:"2024-01-13"})]})]})]})},c={name:"selectionMode",render:()=>e.jsxs(s,{"aria-label":"ファイル一覧",selectionMode:"multiple",children:[e.jsxs(C,{children:[e.jsx(n,{children:e.jsx(a,{slot:"selection",children:null})}),e.jsx(n,{isRowHeader:!0,children:"名前"}),e.jsx(n,{children:"種類"}),e.jsx(n,{children:"サイズ"})]}),e.jsxs(x,{children:[e.jsxs(r,{children:[e.jsx(l,{children:e.jsx(a,{slot:"selection",children:null})}),e.jsx(l,{children:"File1.txt"}),e.jsx(l,{children:"テキスト"}),e.jsx(l,{children:"1.2 KB"})]}),e.jsxs(r,{children:[e.jsx(l,{children:e.jsx(a,{slot:"selection",children:null})}),e.jsx(l,{children:"File2.doc"}),e.jsx(l,{children:"文書"}),e.jsx(l,{children:"45 KB"})]}),e.jsxs(r,{children:[e.jsx(l,{children:e.jsx(a,{slot:"selection",children:null})}),e.jsx(l,{children:"File3.jpg"}),e.jsx(l,{children:"画像"}),e.jsx(l,{children:"230 KB"})]})]})]})},d={name:"align",render:()=>e.jsxs(s,{"aria-label":"請求一覧",children:[e.jsxs(C,{children:[e.jsx(n,{isRowHeader:!0,children:"プロジェクト"}),e.jsx(n,{align:"center",children:"状態"}),e.jsx(n,{align:"end",children:"リクエスト"}),e.jsx(n,{align:"end",children:"利用額"})]}),e.jsxs(x,{children:[e.jsxs(r,{children:[e.jsx(l,{children:"production"}),e.jsx(l,{align:"center",children:"有効"}),e.jsx(l,{align:"end",children:"9,466"}),e.jsx(l,{align:"end",children:"¥2,398"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"staging"}),e.jsx(l,{align:"center",children:"有効"}),e.jsx(l,{align:"end",children:"2,549"}),e.jsx(l,{align:"end",children:"¥646"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"翻訳バッチ"}),e.jsx(l,{align:"center",children:"停止"}),e.jsx(l,{align:"end",children:"273"}),e.jsx(l,{align:"end",children:"¥69"})]})]})]})},t={name:"nowrap",render:()=>e.jsx(k,{gap:"l",children:[!0,!1].map(o=>e.jsxs(s,{"aria-label":`モデル一覧（nowrap=${o}）`,nowrap:o,children:[e.jsxs(C,{children:[e.jsx(n,{isRowHeader:!0,children:"モデル"}),e.jsx(n,{children:"説明"})]}),e.jsxs(x,{children:[e.jsxs(r,{children:[e.jsx(l,{children:"claude-sonnet-5-5"}),e.jsx(l,{children:"速さと精度のバランスがよく、チャットや要約など日常の多くの用途に向く。長い文脈の読み取りにも対応する"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"claude-haiku-5-5"}),e.jsx(l,{children:"応答が速く安価。分類や抽出など、短い出力を大量に処理する用途に向く"})]})]})]},String(o)))})};var m,h,p;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    'aria-label': 'ファイル一覧',
    selectionMode: 'none',
    nowrap: true
  },
  render: args => <Table {...args}>
      <TableHeader>
        <Column isRowHeader>名前</Column>
        <Column>種類</Column>
        <Column>更新日</Column>
      </TableHeader>
      <TableBody>
        <Row>
          <Cell>Document.pdf</Cell>
          <Cell>PDF</Cell>
          <Cell>2024-01-15</Cell>
        </Row>
        <Row>
          <Cell>Image.png</Cell>
          <Cell>画像</Cell>
          <Cell>2024-01-14</Cell>
        </Row>
        <Row>
          <Cell>Spreadsheet.xlsx</Cell>
          <Cell>Excel</Cell>
          <Cell>2024-01-13</Cell>
        </Row>
      </TableBody>
    </Table>
}`,...(p=(h=i.parameters)==null?void 0:h.docs)==null?void 0:p.source}}};var j,u,g;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'selectionMode',
  render: () => <Table aria-label="ファイル一覧" selectionMode="multiple">
      <TableHeader>
        <Column>
          <Checkbox slot="selection">{null}</Checkbox>
        </Column>
        <Column isRowHeader>名前</Column>
        <Column>種類</Column>
        <Column>サイズ</Column>
      </TableHeader>
      <TableBody>
        <Row>
          <Cell>
            <Checkbox slot="selection">{null}</Checkbox>
          </Cell>
          <Cell>File1.txt</Cell>
          <Cell>テキスト</Cell>
          <Cell>1.2 KB</Cell>
        </Row>
        <Row>
          <Cell>
            <Checkbox slot="selection">{null}</Checkbox>
          </Cell>
          <Cell>File2.doc</Cell>
          <Cell>文書</Cell>
          <Cell>45 KB</Cell>
        </Row>
        <Row>
          <Cell>
            <Checkbox slot="selection">{null}</Checkbox>
          </Cell>
          <Cell>File3.jpg</Cell>
          <Cell>画像</Cell>
          <Cell>230 KB</Cell>
        </Row>
      </TableBody>
    </Table>
}`,...(g=(u=c.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var b,w,R;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'align',
  render: () => <Table aria-label="請求一覧">
      <TableHeader>
        <Column isRowHeader>プロジェクト</Column>
        <Column align="center">状態</Column>
        <Column align="end">リクエスト</Column>
        <Column align="end">利用額</Column>
      </TableHeader>
      <TableBody>
        <Row>
          <Cell>production</Cell>
          <Cell align="center">有効</Cell>
          <Cell align="end">9,466</Cell>
          <Cell align="end">¥2,398</Cell>
        </Row>
        <Row>
          <Cell>staging</Cell>
          <Cell align="center">有効</Cell>
          <Cell align="end">2,549</Cell>
          <Cell align="end">¥646</Cell>
        </Row>
        <Row>
          <Cell>翻訳バッチ</Cell>
          <Cell align="center">停止</Cell>
          <Cell align="end">273</Cell>
          <Cell align="end">¥69</Cell>
        </Row>
      </TableBody>
    </Table>
}`,...(R=(w=d.parameters)==null?void 0:w.docs)==null?void 0:R.source}}};var T,H,f;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'nowrap',
  render: () => <Stack gap="l">
      {[true, false].map(nowrap => <Table key={String(nowrap)} aria-label={\`モデル一覧（nowrap=\${nowrap}）\`} nowrap={nowrap}>
          <TableHeader>
            <Column isRowHeader>モデル</Column>
            <Column>説明</Column>
          </TableHeader>
          <TableBody>
            <Row>
              <Cell>claude-sonnet-5-5</Cell>
              <Cell>
                速さと精度のバランスがよく、チャットや要約など日常の多くの用途に向く。長い文脈の読み取りにも対応する
              </Cell>
            </Row>
            <Row>
              <Cell>claude-haiku-5-5</Cell>
              <Cell>応答が速く安価。分類や抽出など、短い出力を大量に処理する用途に向く</Cell>
            </Row>
          </TableBody>
        </Table>)}
    </Stack>
}`,...(f=(H=t.parameters)==null?void 0:H.docs)==null?void 0:f.source}}};const le=["Playground","SelectionMode","Align","Nowrap"];export{d as Align,t as Nowrap,i as Playground,c as SelectionMode,le as __namedExportsOrder,ee as default};
