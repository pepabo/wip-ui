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

// onClick は型から外す。押せる行にするのは href か onPress（onClick は react-aria では使わない）
export interface ListItemProps
  extends Omit<AriaLinkProps, 'children' | 'className' | 'style' | 'onClick'> {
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

  // 押せない行にも id・aria-*・data-* は渡す（行をページ内リンクで指す、名前を付けるなど）
  const staticProps = Object.fromEntries(
    Object.entries(props).filter(
      ([key]) => key === 'id' || key.startsWith('aria-') || key.startsWith('data-')
    )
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
    <div className="_row" {...staticProps}>
      {content}
    </div>
  )

  return <li className={composeClassName('wip-list-item', className)}>{row}</li>
}
