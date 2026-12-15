import{j as e}from"./iframe-DbAOm4NK.js";import{C as s}from"./index-C_qqUUow.js";import{T as o,$ as C,C as n,a as t,b as r,c as l}from"./index-CkaHYT0D.js";import{S as R}from"./Stack-BqOVXLJn.js";import"./preload-helper-Dp1pzeXC.js";import"./RSPContexts-Dc1z8NX_.js";import"./utils-AGcepwYr.js";import"./composeClassName-B5FnVyOf.js";import"./Form-CkyavKFR.js";import"./useFocusRing-DZeivkpA.js";import"./usePress-CP3T9o6O.js";import"./useToggleState-WtRNHZOf.js";import"./useFormReset-DYM9mK2X.js";import"./useControlledState-I9k3ut8u.js";import"./VisuallyHidden-DgxCeVAv.js";import"./index-LK9gisGz.js";import"./Button-XkzZYXhr.js";import"./Hidden-B3PXO8Ta.js";import"./Collection-Tbph4HOq.js";import"./DragAndDrop--sDTakiD.js";import"./getScrollParent-F6pcG9qQ.js";import"./keyboard-DMq9KWOs.js";import"./context-DEEGgs-5.js";import"./SelectionManager-DYjZZZaJ.js";import"./useEvent-wC53Rl-w.js";import"./FocusScope-CpqYIccE.js";import"./SelectionIndicator-BDAS9lU3.js";import"./useLocalizedStringFormatter-C-WPFSC9.js";const ee={title:"Components/Data Display/Table",component:o,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{selectionMode:{control:"select",options:["none","single","multiple"]},nowrap:{control:"boolean"}}},a={args:{"aria-label":"ファイル一覧",selectionMode:"none",nowrap:!0},render:u=>e.jsxs(o,{...u,children:[e.jsxs(C,{children:[e.jsx(n,{isRowHeader:!0,children:"名前"}),e.jsx(n,{children:"種類"}),e.jsx(n,{children:"更新日"})]}),e.jsxs(t,{children:[e.jsxs(r,{children:[e.jsx(l,{children:"Document.pdf"}),e.jsx(l,{children:"PDF"}),e.jsx(l,{children:"2024-01-15"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"Image.png"}),e.jsx(l,{children:"画像"}),e.jsx(l,{children:"2024-01-14"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"Spreadsheet.xlsx"}),e.jsx(l,{children:"Excel"}),e.jsx(l,{children:"2024-01-13"})]})]})]})},i={name:"selectionMode",render:()=>e.jsxs(o,{"aria-label":"ファイル一覧",selectionMode:"multiple",children:[e.jsxs(C,{children:[e.jsx(n,{children:e.jsx(s,{slot:"selection",children:null})}),e.jsx(n,{isRowHeader:!0,children:"名前"}),e.jsx(n,{children:"種類"}),e.jsx(n,{children:"サイズ"})]}),e.jsxs(t,{children:[e.jsxs(r,{children:[e.jsx(l,{children:e.jsx(s,{slot:"selection",children:null})}),e.jsx(l,{children:"File1.txt"}),e.jsx(l,{children:"テキスト"}),e.jsx(l,{children:"1.2 KB"})]}),e.jsxs(r,{children:[e.jsx(l,{children:e.jsx(s,{slot:"selection",children:null})}),e.jsx(l,{children:"File2.doc"}),e.jsx(l,{children:"文書"}),e.jsx(l,{children:"45 KB"})]}),e.jsxs(r,{children:[e.jsx(l,{children:e.jsx(s,{slot:"selection",children:null})}),e.jsx(l,{children:"File3.jpg"}),e.jsx(l,{children:"画像"}),e.jsx(l,{children:"230 KB"})]})]})]})},c={name:"align",render:()=>e.jsxs(o,{"aria-label":"請求一覧",children:[e.jsxs(C,{children:[e.jsx(n,{isRowHeader:!0,children:"プロジェクト"}),e.jsx(n,{align:"center",children:"状態"}),e.jsx(n,{align:"end",children:"リクエスト"}),e.jsx(n,{align:"end",children:"利用額"})]}),e.jsxs(t,{children:[e.jsxs(r,{children:[e.jsx(l,{children:"production"}),e.jsx(l,{align:"center",children:"有効"}),e.jsx(l,{align:"end",children:"9,466"}),e.jsx(l,{align:"end",children:"¥2,398"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"staging"}),e.jsx(l,{align:"center",children:"有効"}),e.jsx(l,{align:"end",children:"2,549"}),e.jsx(l,{align:"end",children:"¥646"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"翻訳バッチ"}),e.jsx(l,{align:"center",children:"停止"}),e.jsx(l,{align:"end",children:"273"}),e.jsx(l,{align:"end",children:"¥69"})]})]})]})},d={name:"nowrap",render:()=>e.jsx(R,{gap:"l",children:[!0,!1].map(u=>e.jsxs(o,{"aria-label":`モデル一覧（nowrap=${u}）`,nowrap:u,children:[e.jsxs(C,{children:[e.jsx(n,{isRowHeader:!0,children:"モデル"}),e.jsx(n,{children:"説明"})]}),e.jsxs(t,{children:[e.jsxs(r,{children:[e.jsx(l,{children:"claude-sonnet-5-5"}),e.jsx(l,{children:"速さと精度のバランスがよく、チャットや要約など日常の多くの用途に向く。長い文脈の読み取りにも対応する"})]}),e.jsxs(r,{children:[e.jsx(l,{children:"claude-haiku-5-5"}),e.jsx(l,{children:"応答が速く安価。分類や抽出など、短い出力を大量に処理する用途に向く"})]})]})]},String(u)))})},le=["Playground","SelectionMode","Align","Nowrap"];var x,m,h;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(h=(m=a.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var p,j,g;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(g=(j=i.parameters)==null?void 0:j.docs)==null?void 0:g.source}}};var b,B,w;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(w=(B=c.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};var A,E,F;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(F=(E=d.parameters)==null?void 0:E.docs)==null?void 0:F.source}}};export{c as Align,d as Nowrap,a as Playground,i as SelectionMode,le as __namedExportsOrder,ee as default};
