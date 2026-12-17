'use client'

import { Link as AriaLink, type LinkProps as AriaLinkProps } from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

import type { ReactNode } from 'react'

export type CardElevation = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type CardPadding = 'none' | 'xxs' | 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl'

export interface CardProps
  extends Omit<AriaLinkProps, 'children' | 'className' | 'style' | 'href'> {
  /** 遷移先の URL */
  href: string
  /** true で枠線、false で影（elevation）で面を区切る */
  outlined?: boolean
  /** 影の強さ（0-6）。outlined が false のときだけ効く */
  elevation?: CardElevation
  /** 面の余白 */
  padding?: CardPadding
  /** 追加するクラス */
  className?: string
  children: ReactNode
}

export const Card = ({
  outlined = true,
  elevation = 0,
  padding = 'l',
  className,
  children,
  ...props
}: CardProps) => {
  return (
    <AriaLink
      className={composeClassName(
        'wip-card',
        outlined ? '-outlined' : `-elevation-${elevation}`,
        `-padding-${padding}`,
        className
      )}
      {...props}
    >
      {children}
    </AriaLink>
  )
}
