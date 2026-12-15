import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../Dialog'
import { Select, SelectItem } from '../Select'
import { FlavorProvider, useFlavor } from './index'

// body に出る部品と同じ形で、useFlavor() の値を自分の要素の data-flavor に付ける
const Overlay = () => <section data-flavor={useFlavor()} />

const Parts = () => (
  <>
    <Select aria-label="種類">
      <SelectItem id="a">A</SelectItem>
    </Select>
    <Dialog isOpen>内容</Dialog>
  </>
)

describe('FlavorProvider', () => {
  it('サーバーでの描画で、data-flavor の付いた display: contents の要素を出す', () => {
    const html = renderToStaticMarkup(
      <FlavorProvider flavor="minne">
        <p>内容</p>
      </FlavorProvider>
    )

    expect(html).toBe('<div data-flavor="minne" style="display:contents"><p>内容</p></div>')
  })

  it('flavor を省略すると pepper になる', () => {
    const html = renderToStaticMarkup(
      <FlavorProvider>
        <Overlay />
      </FlavorProvider>
    )

    expect(html).toContain('<section data-flavor="pepper">')
  })

  it('useFlavor は、いちばん近い FlavorProvider のフレーバーを返す', () => {
    const html = renderToStaticMarkup(
      <FlavorProvider flavor="lolipop">
        <FlavorProvider flavor="minne">
          <Overlay />
        </FlavorProvider>
      </FlavorProvider>
    )

    expect(html).toContain('<section data-flavor="minne">')
  })

  it('FlavorProvider の外では、data-flavor を付けない', () => {
    expect(renderToStaticMarkup(<Overlay />)).toBe('<section></section>')
  })

  it('FlavorProvider の外でも中でも、Select と開いた Dialog をサーバーで描画できる', () => {
    expect(() => renderToStaticMarkup(<Parts />)).not.toThrow()
    expect(() =>
      renderToStaticMarkup(
        <FlavorProvider flavor="minne">
          <Parts />
        </FlavorProvider>
      )
    ).not.toThrow()
  })
})
