import{j as e}from"./iframe-AecjAaGt.js";import{C as r}from"./index-BBv0wjOM.js";import{T as c,$ as p,a as o,b as h,c as n,d as l}from"./index-DEeEcntC.js";import"./preload-helper-Dp1pzeXC.js";import"./RSPContexts-UIXjpPQA.js";import"./useFocusRing-D_jpBuMD.js";import"./clsx-B-dksMZM.js";import"./Form-CKmTLlpw.js";import"./usePress-BIKlCYp8.js";import"./useToggleState-DnbEtNSN.js";import"./useFormReset-DN7FDFfL.js";import"./useControlledState-crA43Kad.js";import"./VisuallyHidden-Di4zpvhs.js";import"./index-DRqqttKo.js";import"./responsiveClasses-CaDhpJgV.js";import"./Button-bBSZfjY7.js";import"./Hidden-B3k5WDmp.js";import"./Collection-BCAA6WlL.js";import"./DragAndDrop-CHO3sOV0.js";import"./getScrollParent-D70HzmhG.js";import"./keyboard-Dhhq5v-4.js";import"./context-pK3SjX7K.js";import"./SelectionManager-C35gBXVB.js";import"./useEvent-BJxtCqH2.js";import"./FocusScope-CXtoBn6D.js";import"./SelectionIndicator-CaW9AQzB.js";import"./useLocalizedStringFormatter-M6UHGkik.js";const J={title:"Components/Data Display/Table",component:c,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{selectionMode:{control:"select",options:["none","single","multiple"]}}},s={args:{"aria-label":"ファイル一覧",selectionMode:"none"},render:j=>e.jsxs(c,{...j,children:[e.jsxs(p,{children:[e.jsx(o,{isRowHeader:!0,children:"名前"}),e.jsx(o,{children:"種類"}),e.jsx(o,{children:"更新日"})]}),e.jsxs(h,{children:[e.jsxs(n,{children:[e.jsx(l,{children:"Document.pdf"}),e.jsx(l,{children:"PDF"}),e.jsx(l,{children:"2024-01-15"})]}),e.jsxs(n,{children:[e.jsx(l,{children:"Image.png"}),e.jsx(l,{children:"画像"}),e.jsx(l,{children:"2024-01-14"})]}),e.jsxs(n,{children:[e.jsx(l,{children:"Spreadsheet.xlsx"}),e.jsx(l,{children:"Excel"}),e.jsx(l,{children:"2024-01-13"})]})]})]})},i={name:"selectionMode",render:()=>e.jsxs(c,{"aria-label":"ファイル一覧",selectionMode:"multiple",children:[e.jsxs(p,{children:[e.jsx(o,{children:e.jsx(r,{slot:"selection",children:null})}),e.jsx(o,{isRowHeader:!0,children:"名前"}),e.jsx(o,{children:"種類"}),e.jsx(o,{children:"サイズ"})]}),e.jsxs(h,{children:[e.jsxs(n,{children:[e.jsx(l,{children:e.jsx(r,{slot:"selection",children:null})}),e.jsx(l,{children:"File1.txt"}),e.jsx(l,{children:"テキスト"}),e.jsx(l,{children:"1.2 KB"})]}),e.jsxs(n,{children:[e.jsx(l,{children:e.jsx(r,{slot:"selection",children:null})}),e.jsx(l,{children:"File2.doc"}),e.jsx(l,{children:"文書"}),e.jsx(l,{children:"45 KB"})]}),e.jsxs(n,{children:[e.jsx(l,{children:e.jsx(r,{slot:"selection",children:null})}),e.jsx(l,{children:"File3.jpg"}),e.jsx(l,{children:"画像"}),e.jsx(l,{children:"230 KB"})]})]})]})};var t,d,a;s.parameters={...s.parameters,docs:{...(t=s.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    'aria-label': 'ファイル一覧',
    selectionMode: 'none'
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
}`,...(a=(d=s.parameters)==null?void 0:d.docs)==null?void 0:a.source}}};var x,m,C;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(C=(m=i.parameters)==null?void 0:m.docs)==null?void 0:C.source}}};const L=["Playground","SelectionMode"];export{s as Playground,i as SelectionMode,L as __namedExportsOrder,J as default};
