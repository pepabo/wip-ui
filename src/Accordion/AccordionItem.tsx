'use client'

import {
  Disclosure as AriaDisclosure,
  type DisclosureProps as AriaDisclosureProps,
  composeRenderProps,
} from 'react-aria-components'
import clsx from 'clsx'

// 開閉の状態は Accordion の expandedKeys で決まり、項目ごとの指定は効かないため外す
export interface AccordionItemProps
  extends Omit<AriaDisclosureProps, 'isExpanded' | 'defaultExpanded' | 'onExpandedChange'> {}

export const AccordionItem = ({ className, ...props }: AccordionItemProps) => {
  return (
    <AriaDisclosure
      className={composeRenderProps(className, (className) =>
        clsx('wip-accordion-item', className)
      )}
      {...props}
    />
  )
}
