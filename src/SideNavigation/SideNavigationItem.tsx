'use client'

import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
  VisuallyHidden,
} from 'react-aria-components'

import { Icon } from '../Icon'
import { composeClassName } from '../utils/composeClassName'

import type { ReactNode } from 'react'

export interface SideNavigationItemProps extends Omit<AriaLinkProps, 'children'> {
  /** 現在地。true（= 'page'）は今表示しているページの項目、'true' は下の階層のページを表示しているときの親の項目 */
  isCurrent?: boolean | 'page' | 'true'
  /** 項目の先頭に表示するアイコン */
  leading?: ReactNode
  /** 項目の末尾に表示するアイコン */
  trailing?: ReactNode
  children: ReactNode
}

export const SideNavigationItem = ({
  isCurrent = false,
  leading,
  trailing,
  className,
  children,
  ...props
}: SideNavigationItemProps) => {
  const opensInNewTab = props.target === '_blank'

  return (
    <li className="wip-side-navigation-item">
      <AriaLink
        className={composeClassName('_link', className)}
        aria-current={isCurrent === true ? 'page' : isCurrent || undefined}
        {...props}
      >
        {leading && (
          <span className="_leading" aria-hidden="true">
            {leading}
          </span>
        )}
        <span className="_label">
          {children}
          {opensInNewTab && (
            <VisuallyHidden elementType="span">（新しいタブで開く）</VisuallyHidden>
          )}
        </span>
        {(trailing || opensInNewTab) && (
          <span className="_trailing" aria-hidden="true">
            {trailing}
            {opensInNewTab && <Icon name="launch" />}
          </span>
        )}
      </AriaLink>
    </li>
  )
}
