'use client'

import {
  DisclosureGroup as AriaDisclosureGroup,
  type DisclosureGroupProps as AriaDisclosureGroupProps,
} from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

export interface AccordionProps extends AriaDisclosureGroupProps {
  /** セクションの間に区切り線を入れるか */
  divided?: boolean
}

export const Accordion = ({
  // 別のセクションを開いたときに、見ていたセクションが勝手に閉じないよう、複数開けるのを初期値にする
  allowsMultipleExpanded = true,
  divided = false,
  className,
  ...props
}: AccordionProps) => {
  return (
    <AriaDisclosureGroup
      className={composeClassName('wip-accordion', divided && '-divided', className)}
      allowsMultipleExpanded={allowsMultipleExpanded}
      {...props}
    />
  )
}
