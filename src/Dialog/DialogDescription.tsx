import { cx } from '../utils/cx'

import type { HTMLAttributes } from 'react'

export type DialogDescriptionProps = HTMLAttributes<HTMLParagraphElement>

export const DialogDescription = ({ className, ...props }: DialogDescriptionProps) => {
  return <p className={cx('wip-dialog-description', className)} {...props} />
}
