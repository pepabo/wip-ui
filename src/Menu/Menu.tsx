'use client'

import {
  Menu as AriaMenu,
  type MenuProps as AriaMenuProps,
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps,
} from 'react-aria-components'

import { useFlavor } from '../FlavorProvider'
import { composeClassName } from '../utils/composeClassName'

export { MenuTrigger, type MenuTriggerProps } from 'react-aria-components'

export interface MenuProps<T extends object> extends AriaMenuProps<T> {
  /** トリガーに対してメニューを表示する位置 */
  placement?: AriaPopoverProps['placement']
}

export const Menu = <T extends object>({
  placement = 'bottom start',
  className,
  ...props
}: MenuProps<T>) => {
  const flavor = useFlavor()

  return (
    <AriaPopover className="wip-menu-popover" placement={placement} offset={4} data-flavor={flavor}>
      <AriaMenu className={composeClassName('wip-menu', className)} {...props} />
    </AriaPopover>
  )
}
