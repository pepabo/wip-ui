'use client'

import {
  Children,
  type ComponentProps,
  createContext,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useContext,
} from 'react'

import { composeClassName } from '../utils/composeClassName'
import { responsiveClasses } from '../utils/responsiveClasses'

import type { Responsive } from '../types/responsive'

type StepperOrientation = 'horizontal' | 'vertical'
type StepState = 'completed' | 'current' | 'upcoming'

export interface StepperProps extends Omit<ComponentProps<'ol'>, 'children'> {
  /** 現在のステップの位置。0 始まり */
  activeIndex: number
  /** 並べる向き。レスポンシブ対応 */
  orientation?: Responsive<StepperOrientation>
  /** 手順全体の、支援技術向けの名前 */
  'aria-label': string
  children: ReactNode
}

interface StepContextValue {
  number: number
  state: StepState
}

const StepContext = createContext<StepContextValue>({ number: 1, state: 'upcoming' })

export const useStepContext = () => useContext(StepContext)

const stateOf = (index: number, activeIndex: number): StepState => {
  if (index < activeIndex) return 'completed'
  if (index === activeIndex) return 'current'
  return 'upcoming'
}

// Fragment で包まれた StepperItem も 1 つずつ数える
const flattenItems = (children: ReactNode): ReactElement[] =>
  Children.toArray(children)
    .filter(isValidElement)
    .flatMap((child) =>
      child.type === Fragment
        ? flattenItems((child.props as { children?: ReactNode }).children)
        : [child]
    )

export const Stepper = ({
  activeIndex,
  orientation = 'horizontal',
  className,
  children,
  ...props
}: StepperProps) => {
  const items = flattenItems(children)

  return (
    <ol
      className={composeClassName(
        'wip-stepper',
        responsiveClasses('orientation', orientation, 'horizontal'),
        className
      )}
      {...props}
    >
      {items.map((child, index) => (
        <StepContext.Provider
          key={child.key}
          value={{ number: index + 1, state: stateOf(index, activeIndex) }}
        >
          {child}
        </StepContext.Provider>
      ))}
    </ol>
  )
}

export type { StepperOrientation }
