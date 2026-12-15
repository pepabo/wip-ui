'use client'

import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
} from 'react-aria-components'

import { Icon } from '../Icon'
import { composeClassName } from '../utils/composeClassName'

import type { ReactNode } from 'react'

export interface ListItemProps extends Omit<AriaLinkProps, 'children' | 'className' | 'style'> {
  /** 行の先頭に表示するアイコンや Avatar */
  leading?: ReactNode
  /** ラベルの下に表示する補足の文 */
  description?: ReactNode
  /** 行の右端に表示する要素 */
  trailing?: ReactNode
  /** 追加するクラス */
  className?: string
  children: ReactNode
}

export const ListItem = ({
  leading,
  description,
  trailing,
  className,
  children,
  href,
  ...props
}: ListItemProps) => {
  const content = (
    <>
      {leading && (
        <span className="_leading" aria-hidden="true">
          {leading}
        </span>
      )}
      <span className="_body">
        <span className="_label">{children}</span>
        {description && <span className="_description">{description}</span>}
      </span>
      {trailing && <span className="_trailing">{trailing}</span>}
      {href && <Icon name="chevron_right" size="s" className="_chevron" aria-hidden="true" />}
    </>
  )

  const row = href ? (
    <AriaLink className="_row -interactive" href={href} {...props}>
      {content}
    </AriaLink>
  ) : props.onPress ? (
    <AriaButton className="_row -interactive" {...(props as unknown as AriaButtonProps)}>
      {content}
    </AriaButton>
  ) : (
    <div className="_row">{content}</div>
  )

  return <li className={composeClassName('wip-list-item', className)}>{row}</li>
}
