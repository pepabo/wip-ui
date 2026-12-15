// check-overlay-flavor.test.js の例。検出される行に「expect: 部品の名前」を書く
import {
  Dialog as AriaDialog,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  Popover as AriaPopover,
  Tooltip as AriaTooltip,
  UNSTABLE_ToastRegion as AriaToastRegion,
  type UNSTABLE_ToastQueue as AriaToastQueue,
} from 'react-aria-components'

import type { ReactNode } from 'react'

export const PopoverWithoutFlavor = ({ children }: { children: ReactNode }) => (
  <AriaPopover className="wip-a">{children}</AriaPopover> // expect: Popover
)

// spread に入っているかは分からないので、明示的に書かせる
export const PopoverWithSpread = (props: { children: ReactNode }) => (
  <AriaPopover {...props} /> // expect: Popover
)

export const OverlayWithoutFlavor = ({ children }: { children: ReactNode }) => (
  <AriaModalOverlay className="wip-b"> {/* expect: ModalOverlay */}
    <AriaModal>
      <AriaDialog>{children}</AriaDialog>
    </AriaModal>
  </AriaModalOverlay>
)

// ModalOverlay で包んでいない Modal は、自分が body の直下に描画される
export const ModalWithoutOverlay = ({ children }: { children: ReactNode }) => (
  <AriaModal className="wip-c"> {/* expect: Modal */}
    <AriaDialog>{children}</AriaDialog>
  </AriaModal>
)

export const TooltipWithoutFlavor = ({ children }: { children: ReactNode }) => (
  <AriaTooltip>{children}</AriaTooltip> // expect: Tooltip
)

export const ToastRegionWithoutFlavor = ({ queue }: { queue: AriaToastQueue<string> }) => (
  <AriaToastRegion queue={queue}>{() => null}</AriaToastRegion> // expect: ToastRegion
)
