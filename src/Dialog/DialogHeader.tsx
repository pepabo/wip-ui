import { composeClassName } from '../utils/composeClassName'

import type { HTMLAttributes } from 'react'

export type DialogHeaderProps = HTMLAttributes<HTMLDivElement>

export const DialogHeader = ({ className, ...props }: DialogHeaderProps) => {
  return <div className={composeClassName('wip-dialog-header', className)} {...props} />
}
