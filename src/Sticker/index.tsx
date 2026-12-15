'use client'

import { composeClassName } from '../utils/composeClassName'

import type { FC, HTMLAttributes, ReactNode } from 'react'
import './_index.scss'

type StickerColor = 'neutral' | 'informative' | 'positive' | 'negative' | 'notice' | 'attention'
type StickerSize = 's' | 'm' | 'l'

interface Props extends HTMLAttributes<HTMLDivElement> {
  /** ステッカーのセマンティックカラー */
  color?: StickerColor
  /** ステッカーのサイズ */
  size?: StickerSize
  children: ReactNode
}

export const Sticker: FC<Props> = ({
  color = 'neutral',
  size = 'm',
  children,
  className,
  ...props
}) => {
  const classNames = composeClassName('wip-sticker', `-color-${color}`, `-size-${size}`, className)

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  )
}

export type { StickerColor, Props as StickerProps, StickerSize }
