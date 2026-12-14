'use client'

import { Radio as AriaRadio, type RadioProps as AriaRadioProps } from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

export type RadioProps = AriaRadioProps

export const Radio = ({ className, ...props }: RadioProps) => {
  return <AriaRadio className={composeClassName(className, 'wip-radio')} {...props} />
}
