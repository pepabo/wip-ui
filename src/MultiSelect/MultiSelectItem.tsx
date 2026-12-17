'use client'

import {
  ListBoxItem as AriaListBoxItem,
  type ListBoxItemProps as AriaListBoxItemProps,
  type Key,
} from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

import type { ReactNode } from 'react'

export interface MultiSelectItemProps
  extends Omit<AriaListBoxItemProps, 'id' | 'children' | 'className' | 'style' | 'href'> {
  /** MultiSelect の中で一意の id。選択の値になる */
  id: Key
  children: ReactNode
}

interface MultiSelectItemContentProps {
  isSelected: boolean
  isIndeterminate?: boolean
  isDisabled: boolean
  children: ReactNode
}

export const MultiSelectItemContent = ({
  isSelected,
  isIndeterminate = false,
  isDisabled,
  children,
}: MultiSelectItemContentProps) => {
  return (
    <>
      <span
        aria-hidden="true"
        className={composeClassName('wip-checkbox', '_checkbox', {
          '--selected': isSelected,
          '--mixed': isIndeterminate,
          '--disabled': isDisabled,
        })}
      />
      <span className="_item-label">{children}</span>
    </>
  )
}

export const MultiSelectItem = ({ children, ...props }: MultiSelectItemProps) => {
  return (
    <AriaListBoxItem
      className="_item"
      textValue={typeof children === 'string' ? children : props.textValue}
      {...props}
    >
      {({ isSelected, isDisabled }) => (
        <MultiSelectItemContent isSelected={isSelected} isDisabled={isDisabled}>
          {children}
        </MultiSelectItemContent>
      )}
    </AriaListBoxItem>
  )
}
