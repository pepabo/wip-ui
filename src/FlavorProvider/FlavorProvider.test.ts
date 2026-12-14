import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../Dialog'
import { Select, SelectItem } from '../Select'
import { FlavorProvider, useFlavor } from './index'

// body に出る部品と同じ形で、useFlavor() の値を自分の要素の data-flavor に付ける
const Overlay = () => createElement('section', { 'data-flavor': useFlavor() })

describe('FlavorProvider', () => {
  it('サーバーでの描画で、data-flavor の付いた display: contents の要素を出す', () => {
    const html = renderToStaticMarkup(
      createElement(FlavorProvider, { flavor: 'minne' }, createElement('p', null, '内容'))
    )

    expect(html).toBe('<div data-flavor="minne" style="display:contents"><p>内容</p></div>')
  })

  it('flavor を省略すると pepper になる', () => {
    const html = renderToStaticMarkup(createElement(FlavorProvider, null, createElement(Overlay)))

    expect(html).toContain('<section data-flavor="pepper">')
  })

  it('useFlavor は、いちばん近い FlavorProvider のフレーバーを返す', () => {
    const html = renderToStaticMarkup(
      createElement(
        FlavorProvider,
        { flavor: 'lolipop' },
        createElement(FlavorProvider, { flavor: 'minne' }, createElement(Overlay))
      )
    )

    expect(html).toContain('<section data-flavor="minne">')
  })

  it('FlavorProvider の外では、data-flavor を付けない', () => {
    expect(renderToStaticMarkup(createElement(Overlay))).toBe('<section></section>')
  })

  it('FlavorProvider の外でも中でも、Select と開いた Dialog をサーバーで描画できる', () => {
    const parts = [
      createElement(
        Select,
        { key: 'select', 'aria-label': '種類' },
        createElement(SelectItem, { id: 'a' }, 'A')
      ),
      createElement(Dialog, { key: 'dialog', isOpen: true }, '内容'),
    ]

    expect(() => renderToStaticMarkup(createElement('div', null, parts))).not.toThrow()
    expect(() =>
      renderToStaticMarkup(createElement(FlavorProvider, { flavor: 'minne' }, parts))
    ).not.toThrow()
  })
})
