import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Pagination } from './index'
import { pageItems } from './pageItems'

const noop = () => {}

describe('pageItems', () => {
  it('7 ページまでは、すべてのページを出す', () => {
    expect(pageItems(1, 2)).toEqual([1, 2])
    expect(pageItems(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('8 ページ以上は、先頭・末尾・現在のページの周りだけを出す', () => {
    expect(pageItems(1, 20)).toEqual([1, 2, 3, 4, 5, 'gap', 20])
    expect(pageItems(10, 20)).toEqual([1, 'gap', 9, 10, 11, 'gap', 20])
    expect(pageItems(20, 20)).toEqual([1, 'gap', 16, 17, 18, 19, 20])
  })

  it('どのページでも、項目の数が変わらず、現在のページと前後のページを含み、2 ページ以上だけを省く', () => {
    for (const pageCount of [8, 9, 10, 50]) {
      for (let page = 1; page <= pageCount; page++) {
        const items = pageItems(page, pageCount)
        expect(items).toHaveLength(7)
        for (const near of [page - 1, page, page + 1]) {
          if (near >= 1 && near <= pageCount) expect(items).toContain(near)
        }
        items.forEach((item, index) => {
          if (item !== 'gap') return
          const skipped = Number(items[index + 1]) - Number(items[index - 1]) - 1
          expect(skipped).toBeGreaterThanOrEqual(2)
        })
      }
    }
  })
})

describe('Pagination', () => {
  it('現在のページだけに aria-current を付ける', () => {
    const html = renderToStaticMarkup(
      <Pagination page={2} pageCount={3} aria-label="記事のページ" onChange={noop} />
    )

    expect(html).toContain('<nav class="wip-pagination" aria-label="記事のページ">')
    expect(html.match(/aria-current="page"/g)).toHaveLength(1)
    expect(html).toMatch(/aria-label="2 ページ目"[^>]*aria-current="page"/)
  })

  it('getHref を渡すとリンクになり、行き先の無い「前のページ」は無効なボタンになる', () => {
    const html = renderToStaticMarkup(
      <Pagination page={1} pageCount={3} aria-label="記事のページ" getHref={(p) => `?page=${p}`} />
    )

    expect([...html.matchAll(/href="([^"]*)"/g)].map(([, href]) => href)).toEqual([
      '?page=1',
      '?page=2',
      '?page=3',
      '?page=2',
    ])
    expect(html.match(/<button[^>]*disabled=""[^>]*>/g)).toHaveLength(1)
  })

  it('ページが 1 つ以下なら、何も出さない', () => {
    for (const pageCount of [0, 1]) {
      expect(
        renderToStaticMarkup(
          <Pagination page={1} pageCount={pageCount} aria-label="記事のページ" onChange={noop} />
        )
      ).toBe('')
    }
  })

  it('現在のページが総数を超えていたら、末尾のページとして扱う', () => {
    const html = renderToStaticMarkup(
      <Pagination page={9} pageCount={3} aria-label="記事のページ" onChange={noop} />
    )

    expect(html).toMatch(/aria-label="3 ページ目"[^>]*aria-current="page"/)
  })
})
