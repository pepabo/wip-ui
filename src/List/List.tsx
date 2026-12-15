import { composeClassName } from '../utils/composeClassName'

import type { HTMLAttributes, ReactNode } from 'react'

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  /** 行の間に区切り線を引く */
  divider?: boolean
  /** ListItem */
  children: ReactNode
}

export const List = ({ divider = true, className, children, ...props }: ListProps) => {
  return (
    // biome-ignore lint/a11y/useSemanticElements: list-style: none の ul を Safari の VoiceOver にリストとして読ませる
    // biome-ignore lint/a11y/noRedundantRoles: 同上
    <ul
      className={composeClassName('wip-list', divider && '-divider', className)}
      role="list"
      {...props}
    >
      {children}
    </ul>
  )
}
