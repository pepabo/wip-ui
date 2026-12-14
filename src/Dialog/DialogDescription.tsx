import { composeClassName } from '../utils/composeClassName'

import type { HTMLAttributes } from 'react'

export type DialogDescriptionProps = HTMLAttributes<HTMLParagraphElement>

export const DialogDescription = ({ className, ...props }: DialogDescriptionProps) => {
  return <p className={composeClassName('wip-dialog-description', className)} {...props} />
}
