'use client'

import {
  ToggleButtonGroup as AriaToggleButtonGroup,
  type ToggleButtonGroupProps as AriaToggleButtonGroupProps,
  type Key,
} from 'react-aria-components'

import { composeClassName } from '../utils/composeClassName'

import type { ReactNode } from 'react'

type SegmentedControlWidth = 'auto' | 'full'

interface SegmentedControlBaseProps
  extends Omit<
    AriaToggleButtonGroupProps,
    | 'selectionMode'
    | 'disallowEmptySelection'
    | 'selectedKeys'
    | 'defaultSelectedKeys'
    | 'onSelectionChange'
    | 'orientation'
    | 'children'
    | 'className'
    | 'style'
  > {
  /** 幅。full で親の幅いっぱいに広がる */
  width?: SegmentedControlWidth
  /** 追加するクラス */
  className?: string
  children: ReactNode
}

interface UncontrolledProps {
  /** 初期に選ばれている SegmentedControlItem の id */
  defaultSelectedKey: Key
  selectedKey?: never
  /** 選ばれている項目が変わったときに、その id を受け取る */
  onSelectionChange?: (key: Key) => void
}

interface ControlledProps {
  defaultSelectedKey?: never
  /** 選ばれている SegmentedControlItem の id */
  selectedKey: Key
  /** 選ばれている項目が変わったときに、その id を受け取る */
  onSelectionChange: (key: Key) => void
}

// 常にどれか 1 つが選ばれている部品なので、初期値か選択中の id のどちらかを必ず渡す
export type SegmentedControlProps = SegmentedControlBaseProps &
  (UncontrolledProps | ControlledProps)

export const SegmentedControl = ({
  selectedKey,
  defaultSelectedKey,
  onSelectionChange,
  width = 'auto',
  className,
  children,
  ...props
}: SegmentedControlProps) => {
  return (
    <AriaToggleButtonGroup
      className={composeClassName('wip-segmented-control', `-width-${width}`, className)}
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={selectedKey !== undefined ? [selectedKey] : undefined}
      defaultSelectedKeys={defaultSelectedKey !== undefined ? [defaultSelectedKey] : undefined}
      onSelectionChange={(keys) => {
        // disallowEmptySelection のため、keys は常に 1 つの id を持つ
        const [key] = keys
        if (key !== undefined) onSelectionChange?.(key)
      }}
      {...props}
    >
      {children}
    </AriaToggleButtonGroup>
  )
}

export type { SegmentedControlWidth }
