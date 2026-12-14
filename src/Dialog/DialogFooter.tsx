import { cx } from '../utils/cx'

import type { HTMLAttributes } from 'react'

export type DialogFooterProps = HTMLAttributes<HTMLDivElement>

export const DialogFooter = ({ className, ...props }: DialogFooterProps) => {
  return <div className={cx('wip-dialog-footer', className)} {...props} />
}
