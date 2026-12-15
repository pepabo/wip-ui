import { composeClassName } from '../utils/composeClassName'
import { responsiveClasses } from '../utils/responsiveClasses'

import type { ComponentProps } from 'react'
import type { Responsive } from '../types/responsive'

export type PaperPadding = 'none' | 'xxs' | 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl'

const DEFAULT_PADDING: Responsive<PaperPadding> = { xxs: 'm', m: 'l' }

export interface PaperProps extends ComponentProps<'div'> {
  /** 影の強さ（0-6）。値が大きいほど浮き上がって見える */
  elevation?: 0 | 1 | 2 | 3 | 4 | 5 | 6
  /** trueにするとボーダー表示になり影が無効化される。elevation が 0 のときの既定は true */
  outlined?: boolean
  /** trueにすると角丸を無効化する */
  square?: boolean
  /** 面の内側の余白。レスポンシブ対応。既定は 900px 未満で m、それ以上で l */
  padding?: Responsive<PaperPadding>
}

export function Paper({
  // 既定は影なしの線あり。フラットが原則で、浮かせたいときだけ elevation を渡す（渡すと線は消える）
  elevation = 0,
  outlined = elevation === 0,
  square = false,
  padding = DEFAULT_PADDING,
  className,
  ...props
}: PaperProps) {
  const effectiveElevation = outlined ? 0 : elevation
  const classes = composeClassName(
    'wip-paper',
    `wip-paper--elevation-${effectiveElevation}`,
    outlined && 'wip-paper--outlined',
    square && 'wip-paper--square',
    responsiveClasses('padding', padding, 'm'),
    className
  )

  return <div className={classes} {...props} />
}
