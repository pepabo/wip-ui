'use client'

import {
  ToggleButton as AriaToggleButton,
  type ToggleButtonProps as AriaToggleButtonProps,
  type Key,
} from 'react-aria-components'

import type { ReactNode } from 'react'

export interface SegmentedControlItemProps
  extends Omit<AriaToggleButtonProps, 'id' | 'children' | 'className' | 'style'> {
  /** SegmentedControl の中で一意の id。選択の値になる */
  id: Key
  children: ReactNode
}

export const SegmentedControlItem = ({ children, ...props }: SegmentedControlItemProps) => {
  return (
    <AriaToggleButton className="_item" {...props}>
      {/* data-label は、選択中に太字になっても段の幅が動かないよう、見えない太字で幅を確保するために使う */}
      <span className="_label" data-label={typeof children === 'string' ? children : undefined}>
        {children}
      </span>
    </AriaToggleButton>
  )
}
