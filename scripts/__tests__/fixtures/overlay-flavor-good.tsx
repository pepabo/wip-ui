// check-overlay-flavor.test.js の例。どの行も検出されない
import {
  Button as AriaButton,
  Dialog as AriaDialog,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  Popover as AriaPopover,
  Tooltip as AriaTooltip,
} from 'react-aria-components'

import { useFlavor } from '../../../src/FlavorProvider'

import type { ReactNode } from 'react'

export const PopoverWithFlavor = ({ children }: { children: ReactNode }) => {
  const flavor = useFlavor()
  return (
    <AriaPopover className="wip-a" data-flavor={flavor}>
      {children}
    </AriaPopover>
  )
}

// ModalOverlay の中の Modal には要らない
export const OverlayWithFlavor = ({ children }: { children: ReactNode }) => {
  const flavor = useFlavor()
  return (
    <AriaModalOverlay data-flavor={flavor}>
      <AriaModal>
        <AriaDialog>{children}</AriaDialog>
      </AriaModal>
    </AriaModalOverlay>
  )
}

export const TooltipWithFlavor = ({ children }: { children: ReactNode }) => {
  const flavor = useFlavor()
  return <AriaTooltip data-flavor={flavor}>{children}</AriaTooltip>
}

// body に描画されない部品は対象にしない
export const InPlace = ({ children }: { children: ReactNode }) => (
  <AriaButton>{children}</AriaButton>
)

// react-aria-components 以外の、同じ名前の部品は対象にしない
const Popover = ({ children }: { children: ReactNode }) => <div>{children}</div>
export const LocalPopover = () => <Popover>内容</Popover>
