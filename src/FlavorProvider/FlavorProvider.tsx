'use client'

import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { UNSAFE_PortalProvider as AriaPortalProvider } from '@react-aria/overlays'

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

// サーバーでは useLayoutEffect が警告を出すため、ブラウザでだけ使う
const useBrowserLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect

export const FlavorProvider: FC<Props> = ({ flavor = 'pepper', children }) => {
  // Select の一覧や Dialog は body の直下に描画され、children を包む div の外に出る。
  // フレーバーの CSS は [data-flavor] の配下にしか当たらないので、
  // body の末尾に同じフレーバーの要素を置き、そこへ描画させる
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null)
  const getPortalContainer = useCallback(() => portalContainer, [portalContainer])

  // サーバーには body が無いので、ブラウザで表示されてから描画先を置く
  const [isMounted, setIsMounted] = useState(false)
  useBrowserLayoutEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <>
      <div data-flavor={flavor} style={{ display: 'contents' }}>
        <AriaPortalProvider getContainer={getPortalContainer}>{children}</AriaPortalProvider>
      </div>
      {isMounted &&
        createPortal(
          // display: contents で箱を作らず、中の要素を body の直下にあるのと同じ配置にする
          <div ref={setPortalContainer} data-flavor={flavor} style={{ display: 'contents' }} />,
          document.body
        )}
    </>
  )
}

export type { Props as FlavorProviderProps }
