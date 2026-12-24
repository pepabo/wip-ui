import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { DataTable, type DataTableColumn, type DataTableProps } from './index'

interface Bill {
  id: string
  paidOn: string | null
  amount: number
  issuedAt: Date
}

const bills: Bill[] = [
  { id: 'a', paidOn: '2026-11-01', amount: 1200, issuedAt: new Date(0) },
  { id: 'b', paidOn: null, amount: 980, issuedAt: new Date(0) },
]

const columns: DataTableColumn<Bill>[] = [
  { id: 'paidOn', header: 'お支払い日' },
  { id: 'amount', header: '金額', type: 'number', cell: (bill) => `${bill.amount}円` },
  { id: 'actions', header: '操作', isHeaderHidden: true, cell: () => '領収書' },
]

const render = (props: Partial<DataTableProps<Bill>> = {}) =>
  renderToStaticMarkup(
    <DataTable
      aria-label="お支払い履歴"
      columns={columns}
      rows={bills}
      getRowId={(bill) => bill.id}
      {...props}
    />
  )

const cellsOf = (html: string) => html.match(/<td[^>]*>/g) ?? []

describe('DataTable', () => {
  it('cell が無い列は同じ名前の値を、ある列は cell の結果を表示する', () => {
    const html = render()

    expect(html).toContain('2026-11-01')
    expect(html).toContain('1200円')
    expect(cellsOf(html)).toHaveLength(6)
  })

  it('number の列は、見出しとセルの両方を右に寄せる', () => {
    expect(render().match(/-align-end/g)).toHaveLength(3)
  })

  it('isRowHeader を指定しないときは先頭の列を、指定したときはその列を行の見出しにする', () => {
    const rowHeaders = (html: string) => html.match(/<td[^>]*role="rowheader"[^>]*>[^<]*/g)

    expect(rowHeaders(render())?.[0]).toContain('2026-11-01')
    expect(
      rowHeaders(render({ columns: [columns[0], { ...columns[1], isRowHeader: true }] }))?.[0]
    ).toContain('1200円')
  })

  it('isHeaderHidden の見出しも、読み上げ用に残す', () => {
    expect(render()).toMatch(/<th[^>]*><span style="[^"]*">操作<\/span><\/th>/)
  })

  it('selectionMode が multiple のときだけ、すべての行と見出しにチェックボックスを出す', () => {
    expect(render()).not.toContain('type="checkbox"')
    expect(render({ selectionMode: 'multiple' }).match(/type="checkbox"/g)).toHaveLength(3)
  })

  it('並べ替えの向きを、aria-sort とアイコンで示す', () => {
    const sortable = columns.map((column) => ({ ...column, allowsSorting: true }))
    const html = render({
      columns: sortable,
      sortDescriptor: { column: 'amount', direction: 'descending' },
    })

    expect(html).toContain('aria-sort="descending"')
    expect(html.match(/data-icon="arrow_down"/g)).toHaveLength(1)
    expect(html).toContain('data-icon="arrow_order"')
  })

  it('行が無いときは emptyState を、読み込み中なら Loader を出す', () => {
    expect(render({ rows: [] })).toContain('データがありません')
    expect(render({ rows: [], emptyState: '履歴はありません' })).toContain('履歴はありません')

    const loading = render({ rows: [], emptyState: '履歴はありません', isLoading: true })
    expect(loading).toContain('role="status"')
    expect(loading).not.toContain('履歴はありません')
  })

  it('読み込み直している間も、前の行を残す', () => {
    const html = render({ isLoading: true })

    expect(html).toContain('aria-busy="true"')
    expect(html).toContain('2026-11-01')
  })

  // 下の @ts-expect-error は、型エラーにならなくなると npm run typecheck が失敗する
  it('そのまま表示できない値の列で cell を省略すると、型エラーになる', () => {
    const invalid: DataTableColumn<Bill>[] = [
      // @ts-expect-error Date はそのまま表示できない
      { id: 'issuedAt', header: '発行日' },
      // @ts-expect-error 行に無い名前
      { id: 'unknown', header: '不明' },
    ]

    expect(invalid).toHaveLength(2)
  })
})
