import clsx from 'clsx'

import { Icon } from '../Icon'

import type React from 'react'
import type { HTMLAttributes } from 'react'
import './_index.scss'

type CalloutColor = 'informative' | 'neutral' | 'negative' | 'notice' | 'positive'
type CalloutAppearance = 'flat' | 'outline'

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** コールアウトのセマンティックカラー */
  color?: CalloutColor
  /** コールアウトの外観スタイル */
  appearance?: CalloutAppearance
  children: React.ReactNode
  /** 右側に表示するアクション要素（ボタンやアイコン） */
  action?: React.ReactNode
}

const getIcon = (color: CalloutColor) => {
  switch (color) {
    // 失敗は丸に ×、警告は三角。色だけでなく形でも見分けられるようにする
    case 'negative':
      return 'cross_on_circle'
    case 'notice':
      return 'exclamation_on_triangle'
    case 'positive':
      return 'check_on_circle'
    default:
      return 'info_on_circle'
  }
}

export const Callout = ({
  color = 'informative',
  appearance = 'flat',
  children,
  action,
  className,
  ...props
}: CalloutProps) => {
  const classNames = clsx(
    'wip-callout',
    `-color-${color}`,
    `-appearance-${appearance}`,
    action && '-has-action',
    className
  )

  return (
    <div className={classNames} {...props}>
      <Icon name={getIcon(color)} className="wip-callout-icon" />
      <div className="wip-callout-content">{children}</div>
      {action && <div className="wip-callout-action">{action}</div>}
    </div>
  )
}
