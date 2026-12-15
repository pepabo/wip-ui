'use client'

import { createContext, useContext } from 'react'

import type { FC, ReactNode } from 'react'

export type Flavor =
  | 'pepper'
  | 'minne'
  | 'apollo'
  | 'nachiguro'
  | 'flippers'
  | 'kung-pu'
  | 'lolipop'

export interface Props {
  /** 適用するデザイントークンのフレーバー。省略時は `pepper`。 */
  flavor?: Flavor
  /** フレーバーを適用する対象の React 要素 */
  children?: ReactNode
}

const FlavorContext = createContext<Flavor | undefined>(undefined)

// Select の一覧や Dialog は body の直下に描画され、FlavorProvider が出す要素の外に出る。
// そうした部品は、この値を自分の要素の data-flavor に付けて、フレーバーの CSS を当てる。
// FlavorProvider の外では undefined を返す
export const useFlavor = () => useContext(FlavorContext)

export const FlavorProvider: FC<Props> = ({ flavor = 'pepper', children }) => (
  <FlavorContext.Provider value={flavor}>
    <div data-flavor={flavor} style={{ display: 'contents' }}>
      {children}
    </div>
  </FlavorContext.Provider>
)

export type { Props as FlavorProviderProps }
