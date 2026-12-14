// scripts/check-overlay-flavor.mjs が、data-flavor の付け忘れだけを検出することを確かめる
// 例は fixtures の tsx に書く。検出される行には「expect: 部品の名前」のコメントが付いている
import * as fs from 'node:fs'
import * as path from 'node:path'
import { describe, expect, it } from 'vitest'

import { findOverlayFlavorProblems, readProjectConfig } from '../check-overlay-flavor.mjs'

const FIXTURES = path.join(import.meta.dirname, 'fixtures')

const check = (name) => {
  const file = path.join(FIXTURES, name)
  const { options } = readProjectConfig()
  return findOverlayFlavorProblems({
    rootNames: [file],
    options,
    include: (fileName) => path.resolve(fileName) === file,
  }).map(({ line, name }) => ({ line, name }))
}

const expectedOf = (name) =>
  fs
    .readFileSync(path.join(FIXTURES, name), 'utf8')
    .split('\n')
    .flatMap((text, index) => {
      const component = text.match(/expect: ([A-Za-z]+)/)?.[1]
      return component ? [{ line: index + 1, name: component }] : []
    })

describe('check-overlay-flavor', () => {
  it('data-flavor の無い Popover・ModalOverlay・Modal・Tooltip・ToastRegion を検出する', () => {
    const expected = expectedOf('overlay-flavor-bad.tsx')

    expect(expected).toHaveLength(6)
    expect(check('overlay-flavor-bad.tsx')).toEqual(expected)
  })

  it('data-flavor のある部品、ModalOverlay の中の Modal、body に描画されない部品は検出しない', () => {
    expect(check('overlay-flavor-good.tsx')).toEqual([])
  })
})
