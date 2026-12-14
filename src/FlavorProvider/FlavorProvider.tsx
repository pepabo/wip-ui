'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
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

const OVERLAY_SELECTOR = '[data-wip-flavor-portal], [role="dialog"], [role="alertdialog"]'

export const FlavorProvider: FC<Props> = ({ flavor = 'pepper', children }) => {
  // Select の一覧や Dialog は body の直下に描画され、children を包む div の外に出る。
  // フレーバーの CSS は [data-flavor] の配下にしか当たらないので、
  // body の末尾に同じフレーバーの要素を置き、そこへ描画させる
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null)
  const getPortalContainer = useCallback(() => portalContainer, [portalContainer])

  const wrapperRef = useRef<HTMLDivElement>(null)
  const [isInOverlay, setIsInOverlay] = useState(false)

  // サーバーには body が無いので、ブラウザで表示されてから描画先を置く
  const [isMounted, setIsMounted] = useState(false)
  useBrowserLayoutEffect(() => {
    // 別の FlavorProvider の描画先の中か、Dialog の中にあれば、重なりの中に置かれている。
    // 外側に FlavorProvider が無いと Dialog は body の直下に出るので、role でも見分ける
    setIsInOverlay(wrapperRef.current?.closest(OVERLAY_SELECTOR) != null)
    setIsMounted(true)
  }, [])

  // Dialog の中に置いた FlavorProvider の描画先は、Dialog が開いた後で、Dialog の外にできる。
  // React Aria はモーダルの外を inert にするので、そのままだと、そこに出た一覧を選べない。
  // React Aria が対象から外す目印（data-react-aria-top-layer）を、描画先ができた直後だけ付ける。
  // 開いている Dialog は、描画先ができた時点の目印を見て対象から外し、その後も外したままにする。
  // 付けたままにすると、この描画先の中に重ねた Dialog が、さらに上を開いても inert にならない
  const [isNewPortalContainer, setIsNewPortalContainer] = useState(true)
  useEffect(() => {
    if (!portalContainer) return
    const timer = setTimeout(() => setIsNewPortalContainer(false))
    return () => clearTimeout(timer)
  }, [portalContainer])

  return (
    <>
      <div ref={wrapperRef} data-flavor={flavor} style={{ display: 'contents' }}>
        <AriaPortalProvider getContainer={getPortalContainer}>{children}</AriaPortalProvider>
      </div>
      {isMounted &&
        createPortal(
          // display: contents で箱を作らず、中の要素を body の直下にあるのと同じ配置にする
          <div
            data-wip-flavor-portal=""
            ref={setPortalContainer}
            data-flavor={flavor}
            data-react-aria-top-layer={isInOverlay && isNewPortalContainer ? 'true' : undefined}
            style={{ display: 'contents' }}
          />,
          document.body
        )}
    </>
  )
}

export type { Props as FlavorProviderProps }
