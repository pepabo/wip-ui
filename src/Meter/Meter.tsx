'use client'

import { useId } from 'react'
import {
  Label as AriaLabel,
  Meter as AriaMeter,
  type MeterProps as AriaMeterProps,
} from 'react-aria-components'

import { Icon } from '../Icon'
import { composeClassName } from '../utils/composeClassName'

import type { ReactNode } from 'react'

export type MeterColor = 'neutral' | 'notice' | 'negative'

export type MeterSize = 's' | 'm'

export interface MeterProps extends Omit<AriaMeterProps, 'children'> {
  /** メーターのラベル。指定すると、名前と値の文字をバーの上に出す */
  label?: string
  /** バーの下に表示する補足の文 */
  description?: ReactNode
  /** 値の状態を表す色 */
  color?: MeterColor
  /** バーの太さ */
  size?: MeterSize
}

export const Meter = ({
  label,
  description,
  color = 'neutral',
  size = 'm',
  className,
  'aria-describedby': ariaDescribedby,
  ...props
}: MeterProps) => {
  const descriptionId = useId()
  const describedby =
    [ariaDescribedby, description ? descriptionId : undefined].filter(Boolean).join(' ') ||
    undefined

  return (
    <AriaMeter
      className={composeClassName('wip-meter', `-color-${color}`, `-size-${size}`, className)}
      aria-describedby={describedby}
      {...props}
    >
      {({ percentage, valueText }) => (
        <>
          {label && (
            <div className="_header">
              <AriaLabel className="_label">{label}</AriaLabel>
              <span className="_value">
                {color !== 'neutral' && (
                  <Icon name="exclamation_on_triangle" className="_icon" aria-hidden="true" />
                )}
                {valueText}
              </span>
            </div>
          )}
          <div className="_track">
            <div className="_fill" style={{ width: `${percentage}%` }} />
          </div>
          {description && (
            <span id={descriptionId} className="_description">
              {description}
            </span>
          )}
        </>
      )}
    </AriaMeter>
  )
}
