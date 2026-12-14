import { createElement } from 'react'
import { ButtonContext } from 'react-aria-components'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Button } from '../Button'
import { composeClassName } from './composeClassName'

describe('composeClassName', () => {
  it('文字列の className を、部品のクラスの後ろに結合する', () => {
    expect(composeClassName('custom', 'wip-button', '-size-m')).toBe('wip-button -size-m custom')
  })

  it('className が未指定なら、部品のクラスだけを返す', () => {
    expect(composeClassName(undefined, 'wip-button', '-size-m')).toBe('wip-button -size-m')
  })

  it('偽の値のクラスは読み飛ばす', () => {
    expect(composeClassName('custom', 'wip-accordion', false, undefined, null)).toBe(
      'wip-accordion custom'
    )
  })

  it('関数の className は、描画時の状態を渡して呼び、部品のクラスの後ろに結合する', () => {
    const className = ({ isFocused }: { isFocused: boolean }) => (isFocused ? 'focused' : '')

    const composed = composeClassName(className, 'wip-button', '-size-m')

    expect(typeof composed).toBe('function')
    if (typeof composed !== 'function') return
    expect(composed({ isFocused: true })).toBe('wip-button -size-m focused')
    expect(composed({ isFocused: false })).toBe('wip-button -size-m')
  })

  it('文字列・未指定のときは、Context から渡されたクラスが残る', () => {
    const renderClass = (className?: string) =>
      renderToStaticMarkup(
        createElement(
          ButtonContext.Provider,
          { value: { className: 'toolbar-action' } },
          createElement(Button, { className }, 'ラベル')
        )
      ).match(/class="([^"]*)"/)?.[1]

    expect(renderClass()).toContain('toolbar-action')
    expect(renderClass()).toContain('wip-button')
    expect(renderClass('custom')).toContain('toolbar-action')
    expect(renderClass('custom')).toContain('custom')
  })
})
