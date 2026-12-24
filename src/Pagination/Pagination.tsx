'use client'

import { Button, LinkButton } from '../Button'
import { Icon } from '../Icon'
import { composeClassName } from '../utils/composeClassName'
import { pageItems } from './pageItems'

import type { ComponentProps, ReactNode } from 'react'
import type { PressEvent } from 'react-aria-components'

interface BaseProps extends Omit<ComponentProps<'nav'>, 'children' | 'onChange'> {
  /** 現在のページ。1 始まり */
  page: number
  /** ページの総数 */
  pageCount: number
  /** ページ送りの、支援技術向けの名前 */
  'aria-label': string
}

interface ButtonModeProps {
  /** ページを選んだときに呼ばれる関数。選んだページの番号を受け取る */
  onChange: (page: number) => void
  getHref?: never
}

interface LinkModeProps {
  onChange?: never
  /** ページの番号からリンク先の URL を返す関数。指定すると、各ページがリンクになる */
  getHref: (page: number) => string
}

export type PaginationProps = BaseProps & (ButtonModeProps | LinkModeProps)

const pageLabel = (page: number) => `${page} ページ目`

export const Pagination = ({
  page,
  pageCount,
  onChange,
  getHref,
  className,
  ...props
}: PaginationProps) => {
  if (pageCount <= 1) return null

  // 削除などで総数が減り、現在のページが範囲の外になっても、戻れるようにする
  const current = Math.min(Math.max(page, 1), pageCount)

  // 前後のボタンは、端のページに着くと無効になりフォーカスを失う。
  // 無効になる前に、行き先のページの番号へ移しておく
  const keepFocus = (target: number, { target: pressed }: PressEvent) => {
    if (target !== 1 && target !== pageCount) return
    pressed
      .closest('._list')
      ?.querySelector<HTMLElement>(`[aria-label="${pageLabel(target)}"]`)
      ?.focus()
  }

  const renderControl = (
    target: number,
    label: string,
    content: ReactNode,
    { isCurrent = false, iconOnly = false } = {}
  ) => {
    const buttonProps = {
      appearance: isCurrent ? 'flat' : 'transparent',
      size: 's',
      iconOnly,
      'aria-label': label,
      'aria-current': isCurrent ? 'page' : undefined,
    } as const

    // リンクは無効にできないので、行き先が無いときはリンクの場合もボタンで出す
    if (target < 1 || target > pageCount) {
      return (
        <Button {...buttonProps} isDisabled>
          {content}
        </Button>
      )
    }
    if (getHref) {
      return (
        <LinkButton
          {...buttonProps}
          href={getHref(target)}
          onPress={(event) => keepFocus(target, event)}
        >
          {content}
        </LinkButton>
      )
    }
    return (
      <Button
        {...buttonProps}
        onPress={(event) => {
          keepFocus(target, event)
          onChange?.(target)
        }}
      >
        {content}
      </Button>
    )
  }

  return (
    <nav className={composeClassName('wip-pagination', className)} {...props}>
      <ul className="_list">
        <li>
          {renderControl(
            current - 1,
            '前のページ',
            <Icon name="chevron_left" size="s" aria-hidden="true" />,
            { iconOnly: true }
          )}
        </li>
        {pageItems(current, pageCount).map((item, index) =>
          item === 'gap' ? (
            <li key={index === 1 ? 'gap-start' : 'gap-end'} className="_gap" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item}>
              {renderControl(item, pageLabel(item), item, { isCurrent: item === current })}
            </li>
          )
        )}
        <li>
          {renderControl(
            current + 1,
            '次のページ',
            <Icon name="chevron_right" size="s" aria-hidden="true" />,
            { iconOnly: true }
          )}
        </li>
      </ul>
    </nav>
  )
}
