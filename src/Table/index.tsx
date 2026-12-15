'use client'

import { type FC, forwardRef } from 'react'
import {
  Cell as AriaCell,
  type CellProps as AriaCellProps,
  Column as AriaColumn,
  type ColumnProps as AriaColumnProps,
  Table as AriaTable,
  type TableProps as AriaTableProps,
  ColumnResizer,
  ResizableTableContainer,
  Row,
  TableBody,
  TableHeader,
  TableLoadMoreItem,
} from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'
import './_index.scss'

type TableAlign = 'start' | 'center' | 'end'

interface Props extends Omit<AriaTableProps, 'className'> {
  /** セルの文字を折り返さず、収まらない分を横スクロールで見せる */
  nowrap?: boolean
  /** ルートの要素に追加するクラス */
  className?: string
}

export const Table: FC<Props> = ({ nowrap = true, className, children, ...props }) => {
  return (
    // ルートは横スクロールの箱。列が置いた場所の幅に収まらないときは、この中で横にスクロールさせる
    <div className={composeClassName('wip-table', nowrap && '-nowrap', className)}>
      <AriaTable className="_table" {...props}>
        {children}
      </AriaTable>
    </div>
  )
}

interface ColumnProps extends AriaColumnProps {
  /** 列の見出しの文字の寄せ */
  align?: TableAlign
}

interface CellProps extends AriaCellProps {
  /** セルの文字の寄せ */
  align?: TableAlign
}

// 寄せを指定しないときはクラスを付けず、基底のスタイル（start）に任せる
export const Column = forwardRef<HTMLTableCellElement, ColumnProps>(function Column(
  { align, className, ...props },
  ref
) {
  return (
    <AriaColumn
      ref={ref}
      className={composeClassName(align && `-align-${align}`, className)}
      {...props}
    />
  )
})

export const Cell = forwardRef<HTMLTableCellElement, CellProps>(function Cell(
  { align, className, ...props },
  ref
) {
  return (
    <AriaCell
      ref={ref}
      className={composeClassName(align && `-align-${align}`, className)}
      {...props}
    />
  )
})

export { ColumnResizer, ResizableTableContainer, Row, TableBody, TableHeader, TableLoadMoreItem }

export type { Props as TableProps, ColumnProps, CellProps, TableAlign }
