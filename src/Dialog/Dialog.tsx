'use client'

import {
  Dialog as AriaDialog,
  type DialogProps as AriaDialogProps,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  type ModalOverlayProps,
} from 'react-aria-components'

import { useFlavor } from '../FlavorProvider'
import { composeClassName } from '../utils/composeClassName'

export type DialogProps = Omit<ModalOverlayProps, 'children'> & {
  children?: AriaDialogProps['children']
  role?: AriaDialogProps['role']
}

export const Dialog = ({
  className,
  isDismissable = true,
  children,
  role,
  ...props
}: DialogProps) => {
  // Dialog は body の直下に描画されるので、フレーバーを自分の要素に付ける
  const flavor = useFlavor()

  return (
    <AriaModalOverlay
      isDismissable={isDismissable}
      className={composeClassName(className, 'wip-dialog-overlay')}
      data-flavor={flavor}
      {...props}
    >
      <AriaModal className="wip-dialog-modal">
        <AriaDialog className="wip-dialog" role={role}>
          {children}
        </AriaDialog>
      </AriaModal>
    </AriaModalOverlay>
  )
}
