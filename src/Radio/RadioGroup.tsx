'use client'

import {
  RadioGroup as AriaRadioGroup,
  type RadioGroupProps as AriaRadioGroupProps,
} from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

export type RadioGroupProps = AriaRadioGroupProps

export const RadioGroup = ({ className, ...props }: RadioGroupProps) => {
  return <AriaRadioGroup className={composeClassName('wip-radio-group', className)} {...props} />
}
