import { composeClassName } from '../utils/composeClassName'

import type { HTMLAttributes } from 'react'

export type DialogFooterProps = HTMLAttributes<HTMLDivElement>

export const DialogFooter = ({ className, ...props }: DialogFooterProps) => {
  return <div className={composeClassName('wip-dialog-footer', className)} {...props} />
}
