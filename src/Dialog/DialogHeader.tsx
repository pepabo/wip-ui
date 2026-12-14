import { cx } from '../utils/cx'

import type { HTMLAttributes } from 'react'

export type DialogHeaderProps = HTMLAttributes<HTMLDivElement>

export const DialogHeader = ({ className, ...props }: DialogHeaderProps) => {
  return <div className={cx('wip-dialog-header', className)} {...props} />
}
