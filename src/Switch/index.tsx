'use client'

import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from 'react-aria-components'

import { Typography } from '../Typography'
import { composeClassName } from '../utils/composeClassName'
import { cx } from '../utils/cx'

import type { ReactNode } from 'react'
import type { SwitchColor, SwitchSize } from './types'
import './_index.scss'

export type { SwitchColor, SwitchSize }

interface SwitchProps extends AriaSwitchProps {
  /** スイッチのラベルテキスト */
  label?: ReactNode
  /** スイッチのサイズ */
  size?: SwitchSize
  /** スイッチの色テーマ */
  color?: SwitchColor
}

export const Switch = ({
  label,
  size = 'm',
  color = 'neutral',
  className,
  ...props
}: SwitchProps) => {
  return (
    <AriaSwitch {...props} className={composeClassName(className, 'aria-switch')}>
      <div className={cx('wip-switch', `-size-${size}`, `-color-${color}`)}>
        <div className="_thumb" />
      </div>
      {label && (
        <Typography component="span" className="-label">
          {label}
        </Typography>
      )}
    </AriaSwitch>
  )
}

export type { SwitchProps }
