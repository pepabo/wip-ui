'use client'

import {
  Breadcrumb as AriaBreadcrumb,
  type LinkProps as AriaLinkProps,
  Link,
} from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

export type BreadcrumbProps = AriaLinkProps

export const Breadcrumb = ({ className, ...props }: BreadcrumbProps) => {
  return (
    <AriaBreadcrumb className="_item">
      <Link className={composeClassName(className, '_link')} {...props} />
    </AriaBreadcrumb>
  )
}
