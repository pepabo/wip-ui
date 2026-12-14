'use client'

import {
  Breadcrumb as AriaBreadcrumb,
  type LinkProps as AriaLinkProps,
  composeRenderProps,
  Link,
} from 'react-aria-components'
import clsx from 'clsx'

export type BreadcrumbProps = AriaLinkProps

export const Breadcrumb = ({ className, ...props }: BreadcrumbProps) => {
  return (
    <AriaBreadcrumb className="_item">
      <Link
        className={composeRenderProps(className, (className) => clsx('_link', className))}
        {...props}
      />
    </AriaBreadcrumb>
  )
}
