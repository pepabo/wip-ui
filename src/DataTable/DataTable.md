---
summary: 列の定義と行のデータから、選択・並べ替え・空の状態・読み込み中まで揃った表を作る
category: Data Display
import: wip-ui/DataTable
---

# DataTable

列の定義と行のデータを渡すと、行の選択、並べ替え、空の状態、読み込み中の表示までそろった表を作るコンポーネントです。
Table の部品を組み立てる手間と、数値の寄せや見出しの付け忘れをなくします。行ごとにセルの構成が違う表や、列幅を変えられる表には Table を使ってください。

## 基本の使い方

DataTable は `wip-ui` からは import できません。CSS も、`wip-ui/styles.css` とは別に読み込みます。

```tsx
import { DataTable, type DataTableColumn } from 'wip-ui/DataTable'
import 'wip-ui/styles.css'
import 'wip-ui/data.css'

const columns: DataTableColumn<Bill>[] = [
  { id: 'service', header: 'サービス' },
  { id: 'paidOn', header: 'お支払い日' },
  { id: 'amount', header: '金額（税込）', type: 'number', cell: (bill) => yen(bill.amount) },
]

<DataTable
  aria-label="お支払い履歴"
  columns={columns}
  rows={bills}
  getRowId={(bill) => bill.id}
  emptyState="お支払い履歴はありません"
/>
```

## 使う場面

- 請求の履歴やメンバーの一覧など、同じ属性を持つデータを、データの配列から表にするとき
- 複数の行を選んで、まとめて操作させたいとき

## 使い方

### 列

- [should] 数値や金額の列は type を number にする。見出しとセルが右に寄り、桁がそろう
- [should] 行を識別する列（名前など）を先頭に置く。先頭に置けないときは、その列に isRowHeader を指定する
- [should] 操作のボタンだけを並べる列は isHeaderHidden にし、header には「操作」のように書く

### 選択

- selectionMode を multiple にすると、行の先頭と見出しにチェックボックスが付く
- [should] 選んだ行に対する操作のボタンは、表の上に置く。選んだ件数も示す

### 並べ替え

- DataTable は、見出しを押したことを知らせるだけで、行を並べ替えない
- [should] 並べ替えられる列は、並べ替えて見つけたいもの（日付、金額など）に絞る

### 空の状態と読み込み中

- [should] emptyState には、何が無いのかを書く（例：「お支払い履歴はありません」）。検索や絞り込みの結果が無いときは、条件を変えればよいことも伝える
- 行が無い状態で isLoading にすると Loader を表示する。行がある状態では、前の行を薄くして残す
- [should] 読み込みに失敗したときは、emptyState で済ませず、Callout で理由と次にすることを伝える

### 組み合わせ

- [should] 検索や絞り込みの入力欄は表の上、Pagination は表の下に置く

## アクセシビリティ

- [must] aria-label で、何の一覧かを伝える
- [must] 行の中のボタンには、どの行に対する操作かが分かる aria-label を付ける（例：「2026-12-01 の領収書をダウンロード」）

## 実装

- [must] getRowId は、並べ替えやページの移動をしても、同じ行に同じ ID を返す。配列の番号を使うと、選択した行がずれる
- [must] Pagination と組み合わせて並べ替えるときは、ページに分ける前の全体を並べ替える。表示中の行だけを並べ替えると、ページの中だけの順番になる
- [should] API から受け取る値を並べ替える場合は、onSortChange で受け取った列と向きを API に渡す
- [must] 単一フレーバーの CSS を使っている場合は、`wip-ui/data.css` の代わりに `wip-ui/css/data/{flavor}.css` を読み込む
