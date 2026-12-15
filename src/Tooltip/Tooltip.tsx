'use client'

import {
  Tooltip as AriaTooltip,
  type TooltipProps as AriaTooltipProps,
} from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

export type TooltipProps = Omit<AriaTooltipProps, 'offset' | 'crossOffset'>

export const Tooltip = ({ className, ...props }: TooltipProps) => {
  return (
    <AriaTooltip className={composeClassName('wip-tooltip', className)} offset={4} {...props} />
  )
}
