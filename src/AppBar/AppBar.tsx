import { composeClassName } from '../utils/composeClassName'

import type { HTMLAttributes } from 'react'

interface Props extends HTMLAttributes<HTMLElement> {
  /** AppBarの外観スタイル */
  appearance?: 'filled' | 'white' | 'transparent'
  /** AppBarの配置方法 */
  position?: 'fixed' | 'relative'
}

const AppBar = ({
  appearance = 'white',
  position = 'relative',
  className,
  children,
  ...props
}: Props) => {
  const classNames = composeClassName(
    'wip-app-bar',
    `-appearance-${appearance}`,
    `-position-${position}`,
    className
  )

  return (
    <header className={classNames} {...props}>
      <div className="_content">{children}</div>
    </header>
  )
}

export { AppBar }
export type { Props as AppBarProps }
