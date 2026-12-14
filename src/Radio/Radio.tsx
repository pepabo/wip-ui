'use client'

import {
  Radio as AriaRadio,
  type RadioProps as AriaRadioProps,
  composeRenderProps,
} from 'react-aria-components'
import clsx from 'clsx'

export type RadioProps = AriaRadioProps

export const Radio = ({ className, ...props }: RadioProps) => {
  return (
    <AriaRadio
      className={composeRenderProps(className, (className) => clsx('wip-radio', className))}
      {...props}
    />
  )
}
