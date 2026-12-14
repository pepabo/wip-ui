'use client'

import {
  RadioGroup as AriaRadioGroup,
  type RadioGroupProps as AriaRadioGroupProps,
  composeRenderProps,
} from 'react-aria-components'
import clsx from 'clsx'

export type RadioGroupProps = AriaRadioGroupProps

export const RadioGroup = ({ className, ...props }: RadioGroupProps) => {
  return (
    <AriaRadioGroup
      className={composeRenderProps(className, (className) => clsx('wip-radio-group', className))}
      {...props}
    />
  )
}
