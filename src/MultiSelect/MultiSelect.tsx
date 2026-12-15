'use client'

import {
  Children,
  Fragment,
  isValidElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import {
  Autocomplete as AriaAutocomplete,
  Button as AriaButton,
  Checkbox as AriaCheckbox,
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Input as AriaInput,
  Label as AriaLabel,
  ListBox as AriaListBox,
  Popover as AriaPopover,
  SearchField as AriaSearchField,
  type Key,
  type Selection,
  useFilter,
} from 'react-aria-components'

import { useFlavor } from '../FlavorProvider'
import { Icon } from '../Icon'
import { composeClassName } from '../utils/composeClassName'
import {
  MultiSelectItem,
  MultiSelectItemContent,
  type MultiSelectItemProps,
} from './MultiSelectItem'
import { MultiSelectSection, type MultiSelectSectionProps } from './MultiSelectSection'

type MultiSelectSize = 's' | 'm' | 'l'

export interface MultiSelectProps {
  /** ラベルテキスト */
  label?: string
  /** ラベル下部の補足説明テキスト */
  caption?: string
  /** 未選択時のプレースホルダーテキスト */
  placeholder?: string
  /** 選ばれている MultiSelectItem の id（制御する場合） */
  selectedKeys?: Iterable<Key>
  /** 初期に選ばれている MultiSelectItem の id */
  defaultSelectedKeys?: Iterable<Key>
  /** 選ばれている項目が変わったときに、その id の集合を受け取る */
  onSelectionChange?: (keys: Set<Key>) => void
  /** 検索で表示中の選択肢をまとめて選ぶ「すべて選択」を出す */
  allowsSelectAll?: boolean
  /** 操作できない状態にする */
  isDisabled?: boolean
  /** フォームで送信するときの名前。選ばれた id ごとに hidden input になる */
  name?: string
  /** サイズ */
  size?: MultiSelectSize
  /** label を省略するときの、支援技術向けの名前 */
  'aria-label'?: string
  /** 追加するクラス */
  className?: string
  children: ReactNode
}

interface ItemEntry {
  id: Key
  label: string
  isDisabled: boolean
}

const collectItems = (children: ReactNode): ItemEntry[] => {
  const entries: ItemEntry[] = []
  for (const child of Children.toArray(children)) {
    if (!isValidElement(child)) continue
    if (child.type === Fragment) {
      entries.push(...collectItems((child.props as { children?: ReactNode }).children))
      continue
    }
    if (child.type === MultiSelectSection) {
      entries.push(...collectItems((child.props as MultiSelectSectionProps).children))
      continue
    }
    if (child.type === MultiSelectItem) {
      const { id, textValue, children: label, isDisabled } = child.props as MultiSelectItemProps
      entries.push({
        id,
        label: textValue ?? (typeof label === 'string' ? label : String(id)),
        isDisabled: isDisabled === true,
      })
    }
  }
  return entries
}

export const MultiSelect = ({
  label,
  caption,
  placeholder,
  selectedKeys,
  defaultSelectedKeys,
  onSelectionChange,
  allowsSelectAll = false,
  isDisabled = false,
  name,
  size = 'm',
  'aria-label': ariaLabel,
  className,
  children,
}: MultiSelectProps) => {
  const labelId = useId()
  const captionId = useId()
  const valueId = useId()
  const buttonId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const defaultKeys = useRef(new Set(defaultSelectedKeys ?? []))
  const [inputValue, setInputValue] = useState('')
  const [internalKeys, setInternalKeys] = useState<Set<Key>>(() => new Set(defaultKeys.current))

  // フォームのリセットで、非制御の選択を初期値に戻す
  useEffect(() => {
    const form = rootRef.current?.closest('form')
    if (!form) return
    const reset = () => setInternalKeys(new Set(defaultKeys.current))
    form.addEventListener('reset', reset)
    return () => form.removeEventListener('reset', reset)
  }, [])
  const { contains } = useFilter({ sensitivity: 'base' })

  const items = collectItems(children)
  const selected = selectedKeys !== undefined ? new Set(selectedKeys) : internalKeys

  const updateSelection = (next: Set<Key>) => {
    if (selectedKeys === undefined) setInternalKeys(next)
    onSelectionChange?.(next)
  }

  // ListBox の Ctrl+A などで 'all' が渡ることがあるため、常に id の集合にそろえる
  const handleListSelection = (keys: Selection) => {
    updateSelection(
      keys === 'all'
        ? new Set(items.filter((item) => !item.isDisabled).map((item) => item.id))
        : new Set(keys)
    )
  }

  // 「すべて選択」の対象は、検索で表示中かつ選べる（isDisabled でない）選択肢
  const visibleItems = items.filter((item) => !item.isDisabled && contains(item.label, inputValue))
  const visibleSelectedCount = visibleItems.filter((item) => selected.has(item.id)).length
  const allVisibleSelected = visibleItems.length > 0 && visibleSelectedCount === visibleItems.length

  const toggleVisible = (select: boolean) => {
    const next = new Set(selected)
    for (const item of visibleItems) {
      if (select) next.add(item.id)
      else next.delete(item.id)
    }
    updateSelection(next)
  }

  const valueText = items
    .filter((item) => selected.has(item.id))
    .map((item) => item.label)
    .join('、')

  const classNames = composeClassName('wip-multi-select', `-size-${size}`, className)
  const popoverClassNames = composeClassName('wip-multi-select-popover', `-size-${size}`)
  const flavor = useFlavor()
  // 欄の名前は「ラベル + 選んだ値」。label が無いときは aria-label を自分の id で参照して値を続ける
  const labelledBy = label
    ? `${labelId} ${valueId}`
    : ariaLabel
      ? `${buttonId} ${valueId}`
      : undefined

  return (
    <div ref={rootRef} className={classNames} data-disabled={isDisabled || undefined}>
      {(label || caption) && (
        <span className="_label-container">
          {label && (
            <AriaLabel id={labelId} htmlFor={buttonId} className="_label">
              {label}
            </AriaLabel>
          )}
          {caption && (
            <span id={captionId} className="_caption">
              {caption}
            </span>
          )}
        </span>
      )}
      <AriaDialogTrigger onOpenChange={(isOpen) => !isOpen && setInputValue('')}>
        <AriaButton
          id={buttonId}
          className="_select"
          isDisabled={isDisabled}
          aria-label={label ? undefined : ariaLabel}
          aria-labelledby={labelledBy}
          aria-describedby={caption ? captionId : undefined}
        >
          <span className="_value" data-placeholder={!valueText || undefined}>
            <span id={valueId} className="_value-text" title={valueText || undefined}>
              {valueText || placeholder}
            </span>
            <span aria-hidden="true" className="_value-sizer">
              {placeholder && <span>{placeholder}</span>}
              {items.map((item) => (
                <span key={String(item.id)}>{item.label}</span>
              ))}
            </span>
          </span>
          <span aria-hidden="true" className="_icon">
            ▼
          </span>
        </AriaButton>
        <AriaPopover className={popoverClassNames} placement="bottom start" data-flavor={flavor}>
          <AriaDialog
            className="_dialog"
            aria-label={label ? undefined : ariaLabel}
            aria-labelledby={label ? labelId : undefined}
          >
            <AriaAutocomplete
              filter={contains}
              inputValue={inputValue}
              onInputChange={setInputValue}
            >
              <AriaSearchField className="_search" aria-label="選択肢を検索" autoFocus>
                <Icon name="magnifying_glass" size="s" aria-hidden className="_search-icon" />
                <AriaInput className="_search-input" placeholder="検索" />
              </AriaSearchField>
              {allowsSelectAll && (
                <div className="_select-all">
                  <AriaCheckbox
                    className="_item"
                    isSelected={allVisibleSelected}
                    isIndeterminate={visibleSelectedCount > 0 && !allVisibleSelected}
                    isDisabled={visibleItems.length === 0}
                    onChange={toggleVisible}
                  >
                    {({ isSelected, isIndeterminate, isDisabled: isCheckboxDisabled }) => (
                      <MultiSelectItemContent
                        isSelected={isSelected}
                        isIndeterminate={isIndeterminate}
                        isDisabled={isCheckboxDisabled}
                      >
                        すべて選択
                      </MultiSelectItemContent>
                    )}
                  </AriaCheckbox>
                </div>
              )}
              <AriaListBox
                className="_listbox"
                selectionMode="multiple"
                escapeKeyBehavior="none"
                selectedKeys={selected}
                onSelectionChange={handleListSelection}
                renderEmptyState={() => <div className="_empty">一致する選択肢はありません</div>}
              >
                {children}
              </AriaListBox>
            </AriaAutocomplete>
          </AriaDialog>
        </AriaPopover>
      </AriaDialogTrigger>
      {name &&
        [...selected].map((key) => (
          <input
            key={String(key)}
            type="hidden"
            name={name}
            value={String(key)}
            disabled={isDisabled}
          />
        ))}
    </div>
  )
}

export type { MultiSelectSize }
