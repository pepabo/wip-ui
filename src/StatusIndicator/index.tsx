'use client'

import { VisuallyHidden } from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

import type { FC, HTMLAttributes } from 'react'
import './_index.scss'

type StatusIndicatorColor = 'neutral' | 'informative' | 'positive' | 'negative' | 'notice'

interface Props extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** 状態を表す色 */
  color?: StatusIndicatorColor
  /** 処理中であることを、丸の代わりに回る印で示す */
  isPending?: boolean
  /** 状態の文言。指定しない場合は丸だけを表示する */
  label?: string
}

export const StatusIndicator: FC<Props> = ({
  color = 'neutral',
  isPending = false,
  label,
  className,
  'aria-label': ariaLabel,
  ...props
}) => {
  return (
    <span
      className={composeClassName('wip-status-indicator', `-color-${color}`, className)}
      {...props}
    >
      <span className={isPending ? '_spinner' : '_dot'} aria-hidden="true" />
      {label ? (
        <span className="_label">{label}</span>
      ) : (
        // 丸だけのときは、文言を見えない文字として置き、前後の文字とつながって読まれるようにする
        ariaLabel && <VisuallyHidden elementType="span">{ariaLabel}</VisuallyHidden>
      )}
    </span>
  )
}

export type { StatusIndicatorColor, Props as StatusIndicatorProps }
