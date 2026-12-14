'use client'

import {
  Dialog as AriaDialog,
  type DialogProps as AriaDialogProps,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  type ModalOverlayProps,
} from 'react-aria-components'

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
  return (
    <AriaModalOverlay
      isDismissable={isDismissable}
      className={composeClassName(className, 'wip-dialog-overlay')}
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
