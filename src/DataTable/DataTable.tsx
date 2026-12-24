'use client'

import { VisuallyHidden } from 'react-aria-components'

import { Checkbox } from '../Checkbox'
import { Icon } from '../Icon'
import { Loader } from '../Loader'
import { Cell, Column, Row, Table, TableBody, TableHeader, type TableProps } from '../Table'
import { composeClassName } from '../utils/composeClassName'

import type { ReactNode } from 'react'
import type { Key } from 'react-aria-components'

// cell を省略したときに、そのまま文字として出せる値を持つキー
type TextKey<T> = {
  [K in keyof T]-?: T[K] extends string | number | null | undefined ? K : never
}[keyof T] &
  string

interface ColumnBase {
  /** 列の見出し */
  header: string
  /** 見出しを画面に出さず、支援技術にだけ伝える */
  isHeaderHidden?: boolean
  /** 値の種類。number にすると、桁がそろうように右に寄せる */
  type?: 'text' | 'number'
  /** 行を識別する列。どの列にも指定しないときは、先頭の列になる */
  isRowHeader?: boolean
  /** 見出しを押して並べ替えられるようにする */
  allowsSorting?: boolean
}

export type DataTableColumn<T> = ColumnBase &
  (
    | {
        /** 列の ID。cell を省略すると、行の同じ名前の値を表示する */
        id: TextKey<T>
        /** セルの中身を返す関数 */
        cell?: (row: T) => ReactNode
      }
    | { id: string; cell: (row: T) => ReactNode }
  )

export interface DataTableProps<T>
  extends Pick<
    TableProps,
    | 'selectedKeys'
    | 'defaultSelectedKeys'
    | 'onSelectionChange'
    | 'disabledKeys'
    | 'sortDescriptor'
    | 'onSortChange'
    | 'nowrap'
    | 'className'
  > {
  /** 何の一覧かを伝える、支援技術向けの名前 */
  'aria-label': string
  /** 列の定義。並べた順に表示する */
  columns: readonly DataTableColumn<T>[]
  /** 表示する行のデータ */
  rows: readonly T[]
  /** 行を区別する ID を返す関数 */
  getRowId: (row: T) => Key
  /** multiple にすると、行の先頭に選択用のチェックボックスを出す */
  selectionMode?: 'none' | 'multiple'
  /** データを読み込んでいる間、true にする */
  isLoading?: boolean
  /** 行が 1 つも無いときに表示する内容 */
  emptyState?: ReactNode
}

const alignOf = (type: ColumnBase['type']) => (type === 'number' ? 'end' : undefined)

const sortIconOf = (direction: 'ascending' | 'descending' | undefined) => {
  if (direction === 'ascending') return 'arrow_up'
  if (direction === 'descending') return 'arrow_down'
  return 'arrow_order'
}

const renderCell = <T,>(column: DataTableColumn<T>, row: T): ReactNode =>
  column.cell ? column.cell(row) : (row[column.id as TextKey<T>] as string | number | null)

export const DataTable = <T,>({
  columns,
  rows,
  getRowId,
  selectionMode = 'none',
  isLoading = false,
  emptyState = 'データがありません',
  className,
  ...props
}: DataTableProps<T>) => {
  const isSelectable = selectionMode === 'multiple'
  const hasRowHeader = columns.some((column) => column.isRowHeader)

  return (
    <div
      className={composeClassName('wip-data-table', isLoading && '-loading', className)}
      aria-busy={isLoading}
    >
      <Table selectionMode={selectionMode} {...props}>
        <TableHeader>
          {isSelectable && (
            <Column className="_selection">
              <Checkbox slot="selection">{null}</Checkbox>
            </Column>
          )}
          {columns.map((column, index) => (
            <Column
              key={column.id}
              id={column.id}
              align={alignOf(column.type)}
              isRowHeader={hasRowHeader ? column.isRowHeader : index === 0}
              allowsSorting={column.allowsSorting}
            >
              {({ sortDirection }) =>
                column.isHeaderHidden ? (
                  <VisuallyHidden elementType="span">{column.header}</VisuallyHidden>
                ) : column.allowsSorting ? (
                  <span
                    className="_sortable"
                    data-sorted={sortDirection !== undefined || undefined}
                  >
                    {column.header}
                    <Icon name={sortIconOf(sortDirection)} size="s" aria-hidden="true" />
                  </span>
                ) : (
                  column.header
                )
              }
            </Column>
          ))}
        </TableHeader>
        <TableBody
          renderEmptyState={() => (
            <div className="_empty">
              {isLoading ? <Loader role="status" message="読み込み中..." /> : emptyState}
            </div>
          )}
        >
          {rows.map((row) => {
            const id = getRowId(row)
            return (
              <Row key={id} id={id}>
                {isSelectable && (
                  <Cell className="_selection">
                    <Checkbox slot="selection">{null}</Checkbox>
                  </Cell>
                )}
                {columns.map((column) => (
                  <Cell
                    key={column.id}
                    align={alignOf(column.type)}
                    className={column.type === 'number' ? '_number' : undefined}
                  >
                    {renderCell(column, row)}
                  </Cell>
                ))}
              </Row>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
