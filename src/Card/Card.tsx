'use client'

import { Link as AriaLink, type LinkProps as AriaLinkProps } from 'react-aria-components'

import { Paper } from '../Paper'
import { composeClassName } from '../utils/composeClassName'

import type { ReactNode } from 'react'
import type { PaperProps } from '../Paper'

// Paper の padding と同じ段
export type CardPadding = 'none' | 'xxs' | 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl'

// Card は常にリンク（<a>）
export interface CardProps
  extends Omit<AriaLinkProps, 'children' | 'className' | 'style' | 'href'> {
  /** 遷移先の URL */
  href: string
  /** true で枠線、false で影（elevation）で面を区切る */
  outlined?: boolean
  /** 影の強さ（0-6）。outlined が false のときだけ効く */
  elevation?: PaperProps['elevation']
  /** 面の余白。Paper の padding と同じ段 */
  padding?: CardPadding
  /** 追加するクラス */
  className?: string
  children: ReactNode
}

export const Card = ({
  outlined = true,
  elevation,
  padding = 'l',
  className,
  children,
  ...props
}: CardProps) => {
  return (
    <Paper
      outlined={outlined}
      elevation={elevation}
      className={composeClassName('wip-card', `-padding-${padding}`, className)}
    >
      <AriaLink className="_action-area" {...props}>
        {children}
      </AriaLink>
    </Paper>
  )
}
