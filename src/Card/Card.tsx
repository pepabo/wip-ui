'use client'

import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
} from 'react-aria-components'
import clsx from 'clsx'

import { Paper } from '../Paper'

import type { ReactNode } from 'react'
import type { PaperProps } from '../Paper'

export type CardSize = 's' | 'm' | 'l'

export interface CardProps extends Omit<AriaLinkProps, 'children' | 'className' | 'style'> {
  /** true で枠線、false で影（elevation）で面を区切る */
  outlined?: boolean
  /** 影の強さ（0-6）。outlined が false のときだけ効く */
  elevation?: PaperProps['elevation']
  /** 面の余白の大きさ */
  size?: CardSize
  /** 追加するクラス */
  className?: string
  children: ReactNode
}

export const Card = ({
  outlined = true,
  elevation,
  size = 'm',
  className,
  children,
  ...props
}: CardProps) => {
  const actionArea = props.href ? (
    <AriaLink className="_action-area" {...props}>
      {children}
    </AriaLink>
  ) : (
    // Link と Button の props は、onClick などの DOM のイベントの要素の型だけが違う。動きは同じなので読み替える
    <AriaButton className="_action-area" {...(props as unknown as AriaButtonProps)}>
      {children}
    </AriaButton>
  )

  return (
    <Paper
      outlined={outlined}
      elevation={elevation}
      className={clsx('wip-card', `-size-${size}`, className)}
    >
      {actionArea}
    </Paper>
  )
}
