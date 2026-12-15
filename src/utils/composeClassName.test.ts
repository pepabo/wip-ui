import { createElement } from 'react'
import { ButtonContext } from 'react-aria-components'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Button } from '../Button'
import { composeClassName } from './composeClassName'

type ClassNameFunction = (values: { isFocused: boolean }) => string

describe('composeClassName', () => {
  it('文字列・配列・オブジェクトのクラスを、渡した順に結合する', () => {
    expect(
      composeClassName('wip-button', ['-size-m'], { '-disabled': true, '-hidden': false }, 'custom')
    ).toBe('wip-button -size-m -disabled custom')
  })

  it('偽の値のクラスは読み飛ばす', () => {
    expect(composeClassName('wip-accordion', false, undefined, null, 0, '')).toBe('wip-accordion')
  })

  it('関数が無ければ、文字列を返す', () => {
    const className: string | undefined = undefined

    const composed: string = composeClassName('wip-button', '-size-m', className)

    expect(composed).toBe('wip-button -size-m')
  })

  it('関数の className は、描画時の状態を渡して呼び、渡した位置で結合する', () => {
    const className: ClassNameFunction = ({ isFocused }) => (isFocused ? 'focused' : '')

    const composed = composeClassName('wip-button', '-size-m', className)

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

  // 下の @ts-expect-error は、型エラーにならなくなると npm run typecheck が失敗する
  it('関数を呼べない渡し方は、型エラーになる', () => {
    const className = (() => 'focused') as string | ClassNameFunction | undefined

    // @ts-expect-error 配列の中の関数は呼ばれないので、渡せない
    composeClassName(['wip-button', className])
    // @ts-expect-error 関数でありうる className を結合した結果は、文字列として扱えない
    const composed: string = composeClassName('wip-button', className)

    expect(typeof composed).toBe('function')
  })
})
