import { describe, expect, it } from 'vitest'

import { cx } from './cx'

type ClassNameFunction = (values: { isHovered: boolean }) => string

describe('cx', () => {
  it('文字列・配列・オブジェクトのクラスを結合し、偽の値は読み飛ばす', () => {
    expect(cx('wip-button', false, null, undefined, ['-size-m', 0], { '-disabled': true })).toBe(
      'wip-button -size-m -disabled'
    )
  })

  // 下の @ts-expect-error は、型エラーにならなくなると npm run typecheck が失敗する
  it('関数でありうる className は、型エラーになる', () => {
    const fn = (({ isHovered }) => (isHovered ? 'hovered' : '')) as ClassNameFunction
    const either = fn as string | ClassNameFunction | undefined

    // @ts-expect-error 関数は渡せない
    cx('wip-button', fn)
    // @ts-expect-error 文字列か関数のものも渡せない
    cx('wip-button', either)
    // @ts-expect-error 配列の中でも渡せない
    cx(['wip-button', either])

    // 型エラーを無視して渡すと、clsx と同じく読み飛ばされる
    // @ts-expect-error 関数は渡せない
    expect(cx('wip-button', fn)).toBe('wip-button')
  })
})
