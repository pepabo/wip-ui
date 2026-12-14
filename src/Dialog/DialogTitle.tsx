'use client'

import {
  Heading as AriaHeading,
  type HeadingProps as AriaHeadingProps,
} from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

export type DialogTitleProps = AriaHeadingProps

export const DialogTitle = ({ className, ...props }: DialogTitleProps) => {
  return (
    <AriaHeading
      slot="title"
      className={composeClassName('wip-dialog-title', className)}
      {...props}
    />
  )
}
