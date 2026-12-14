// check-class-name.test.js の例。どの行も検出されない
import {
  Button as AriaButton,
  type ButtonProps,
  composeRenderProps,
  Heading as AriaHeading,
  ListBoxItem as AriaListBoxItem,
  type ListBoxItemProps,
} from 'react-aria-components'
import clsx from 'clsx'

import { composeClassName } from '../../../src/utils/composeClassName'

import type { ReactNode } from 'react'

export const WithHelper = ({ className, ...props }: ButtonProps) => (
  <AriaButton className={composeClassName(className, 'wip-a', '-size-m')} {...props} />
)

// className の型が文字列だけなら、clsx で結合してよい
export const StringOnly = ({ className, children }: { className?: string; children: ReactNode }) => (
  <AriaHeading className={clsx('wip-b', className)}>{children}</AriaHeading>
)

export const WithoutClassName = ({ isDisabled }: { isDisabled: boolean }) => (
  <div className={clsx('wip-c', isDisabled && '-disabled', { '--focused': !isDisabled })} />
)

// 部品が自分で決めるクラスを、状態から関数で作るのはよい
export const OwnFunction = (props: Omit<ListBoxItemProps, 'className'>) => (
  <AriaListBoxItem
    className={({ isSelected }) => clsx('_item', isSelected && '-selected')}
    {...props}
  />
)

// 関数だと分かっている className は、composeRenderProps に渡してよい
export const narrowed = <T,>(className: string | ((values: T) => string) | undefined) => {
  if (typeof className === 'function') {
    return composeRenderProps<string, T, string>(className, (value) => clsx('wip-d', value))
  }

  return clsx('wip-d', className)
}

// className 以外（children など）は対象にしない
export const Children = ({ children, ...props }: ButtonProps) => (
  <AriaButton {...props}>
    {composeRenderProps(children, (value) => (
      <span>{value}</span>
    ))}
  </AriaButton>
)
