'use client'

import {
  DisclosureGroup as AriaDisclosureGroup,
  type DisclosureGroupProps as AriaDisclosureGroupProps,
} from 'react-aria-components'
import clsx from 'clsx'

import type { ReactNode } from 'react'

export interface AccordionProps extends Omit<AriaDisclosureGroupProps, 'children'> {
  /** セクションの間に区切り線を入れるか */
  divided?: boolean
  /** AccordionItem */
  children: ReactNode
}

export const Accordion = ({
  // 別のセクションを開いたときに、見ていたセクションが勝手に閉じないよう、複数開けるのを初期値にする
  allowsMultipleExpanded = true,
  divided = false,
  className,
  children,
  ...props
}: AccordionProps) => {
  return (
    <AriaDisclosureGroup
      className={clsx('wip-accordion', divided && '-divided', className)}
      allowsMultipleExpanded={allowsMultipleExpanded}
      {...props}
    >
      {children}
    </AriaDisclosureGroup>
  )
}
