'use client'

import { Children, isValidElement, type ReactNode } from 'react'
import {
  Keyboard as AriaKeyboard,
  MenuItem as AriaMenuItem,
  type MenuItemProps as AriaMenuItemProps,
  Text as AriaText,
} from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

export type MenuItemColor = 'neutral' | 'negative'

export interface MenuItemProps extends Omit<AriaMenuItemProps, 'children'> {
  /** 項目の色 */
  color?: MenuItemColor
  /** 項目の先頭に表示するアイコン */
  leading?: ReactNode
  /** 項目の末尾に表示する要素 */
  trailing?: ReactNode
  /** ラベルの下に表示する補足の文 */
  description?: ReactNode
  children: ReactNode
}

export const MenuItem = ({
  color = 'neutral',
  leading,
  trailing,
  description,
  textValue,
  className,
  children,
  ...props
}: MenuItemProps) => {
  // children の中の Keyboard（ショートカット）はラベルから分け、末尾に置く
  const nodes = Children.toArray(children)
  const shortcuts = nodes.filter((node) => isValidElement(node) && node.type === AriaKeyboard)
  const label = nodes.filter((node) => !shortcuts.includes(node))
  const labelText = label.every((node) => typeof node === 'string' || typeof node === 'number')
    ? label.join('')
    : undefined
  return (
    <AriaMenuItem
      className={composeClassName('wip-menu-item', `-color-${color}`, className)}
      textValue={textValue ?? labelText}
      {...props}
    >
      {/* Icon はフォントの文字で描くため、読み上げに文字が混ざらないよう隠す */}
      {leading && (
        <span className="_leading" aria-hidden="true">
          {leading}
        </span>
      )}
      <span className="_body">
        <AriaText slot="label" className="_label">
          {label}
        </AriaText>
        {description && (
          <AriaText slot="description" className="_description">
            {description}
          </AriaText>
        )}
      </span>
      {shortcuts.length > 0 && <span className="_shortcut">{shortcuts}</span>}
      {trailing && (
        <span className="_trailing" aria-hidden="true">
          {trailing}
        </span>
      )}
    </AriaMenuItem>
  )
}
