import { useContext, useEffect, useState } from 'react'
import { DocsContext } from '@storybook/addon-docs/blocks'
import { GLOBALS_UPDATED } from 'storybook/internal/core-events'

import { Cell, Column, Row, Table, TableBody, TableHeader } from '../Table'
import { type FlavorName, formatColorName, getColorsByFlavor } from '../Token/Color/byFlavor'
import { Typography } from '../Typography'

type GlobalsHandler = (payload: { globals: { flavor?: string } }) => void

type DocsContextValue = {
  store?: { userGlobals?: { globals?: { flavor?: string } } }
  channel?: {
    on: (event: string, handler: GlobalsHandler) => void
    off: (event: string, handler: GlobalsHandler) => void
  }
}

// docs ページの本文に直接置くため、ストーリーの globals ではなく DocsContext からフレーバーを読む。
// Canvas に入れると docs の表のスタイルが当たらず、ほかの表と見た目がそろわない
const useDocsFlavor = (): { flavor: FlavorName; canRead: boolean } => {
  const context = useContext(DocsContext) as unknown as DocsContextValue
  // Storybook の内部の構造を読んでいるので、読めなくなったときに表で気づけるようにする
  const canRead = context.store?.userGlobals?.globals !== undefined && context.channel !== undefined
  const [flavor, setFlavor] = useState(
    (context.store?.userGlobals?.globals?.flavor as FlavorName | undefined) ?? 'pepper'
  )
  useEffect(() => {
    const channel = context.channel
    if (!channel) return
    const handle: GlobalsHandler = ({ globals }) => {
      if (globals.flavor) setFlavor(globals.flavor as FlavorName)
    }
    channel.on(GLOBALS_UPDATED, handle)
    return () => channel.off(GLOBALS_UPDATED, handle)
  }, [context.channel])
  return { flavor, canRead }
}

export const PrimitiveColorTable = () => {
  const { flavor, canRead } = useDocsFlavor()
  const { primitive } = getColorsByFlavor(flavor)
  const rows = Object.entries(primitive).map(([name, colorObj]) => {
    const levels = Object.keys(colorObj).map(Number)
    const first = Math.min(...levels)
    const last = Math.max(...levels)
    return { name: formatColorName(name), range: first === last ? `${first}` : `${first}〜${last}` }
  })
  return (
    <>
      {!canRead && (
        <Typography component="p" size="s" color="medium_emphasis">
          ツールバーのフレーバーを読み取れなかったため、pepper の表を表示しています
        </Typography>
      )}
      <Table aria-label="プリミティブカラー一覧">
        <TableHeader>
          <Column id="name" isRowHeader>
            色名
          </Column>
          <Column id="range">レベル範囲</Column>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <Row key={row.name}>
              <Cell>{row.name}</Cell>
              <Cell>{row.range}</Cell>
            </Row>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
