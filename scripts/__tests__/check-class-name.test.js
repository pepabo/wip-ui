// scripts/check-class-name.mjs が、className の結合の間違いだけを検出することを確かめる
// 例は fixtures の tsx に書く。検出される行には「expect: 規則の名前」のコメントが付いている
import * as fs from 'node:fs'
import * as path from 'node:path'
import { describe, expect, it } from 'vitest'

import { findClassNameProblems, readProjectConfig } from '../check-class-name.mjs'

const FIXTURES = path.join(import.meta.dirname, 'fixtures')

const check = (name) => {
  const file = path.join(FIXTURES, name)
  const { options } = readProjectConfig()
  return findClassNameProblems({
    rootNames: [file],
    options,
    include: (fileName) => path.resolve(fileName) === file,
  }).map(({ line, rule }) => ({ line, rule }))
}

const expectedOf = (name) =>
  fs
    .readFileSync(path.join(FIXTURES, name), 'utf8')
    .split('\n')
    .flatMap((text, index) => {
      const rule = text.match(/expect: ([a-z-]+)/)?.[1]
      return rule ? [{ line: index + 1, rule }] : []
    })

describe('check-class-name', () => {
  it('関数でありうる値を渡した clsx と、文字列でありうる className を渡した composeRenderProps を検出する', () => {
    const expected = expectedOf('class-name-bad.tsx')

    expect(expected).toHaveLength(7)
    expect(check('class-name-bad.tsx')).toEqual(expected)
  })

  it('composeClassName や、文字列だけの className の clsx は検出しない', () => {
    expect(check('class-name-good.tsx')).toEqual([])
  })
})
