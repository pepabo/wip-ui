import { composeClassName } from '../utils/composeClassName'

import type { ComponentProps, ReactNode } from 'react'

export interface SideNavigationProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /** ナビゲーションの名前。読み上げで、ほかのナビゲーションと区別するために使う */
  'aria-label': string
  /** SideNavigationItem と SideNavigationSection */
  children: ReactNode
}

export const SideNavigation = ({ children, className, ...props }: SideNavigationProps) => {
  return (
    <nav className={composeClassName('wip-side-navigation', className)} {...props}>
      <ul className="_list">{children}</ul>
    </nav>
  )
}
