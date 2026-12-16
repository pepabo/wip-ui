'use client'

import {
  Tooltip as AriaTooltip,
  type TooltipProps as AriaTooltipProps,
} from 'react-aria-components'

import { useFlavor } from '../FlavorProvider'
import { composeClassName } from '../utils/composeClassName'

export type TooltipProps = Omit<AriaTooltipProps, 'offset' | 'crossOffset'>

export const Tooltip = ({ className, ...props }: TooltipProps) => {
  const flavor = useFlavor()

  return (
    <AriaTooltip
      className={composeClassName('wip-tooltip', className)}
      offset={4}
      data-flavor={flavor}
      {...props}
    />
  )
}
