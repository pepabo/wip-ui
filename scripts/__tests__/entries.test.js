import { describe, expect, it } from 'vitest'

import * as fs from 'node:fs'
import * as path from 'node:path'

const SRC_DIR = path.resolve(import.meta.dirname, '../../src')

const read = (file) => fs.readFileSync(path.join(SRC_DIR, file), 'utf8')
const foldersIn = (scss) => [...read(scss).matchAll(/@use '\.\/(\w+)'/g)].map(([, f]) => f)

const mainFolders = foldersIn('_all.scss')
const dataFolders = foldersIn('_data.scss')

// file から相対パスの import をたどり、届くファイルをすべて返す
const reachableFrom = (file, seen = new Set()) => {
  if (seen.has(file)) return seen
  seen.add(file)
  for (const [, specifier] of fs.readFileSync(file, 'utf8').matchAll(/from '(\.[^']+)'/g)) {
    const base = path.resolve(path.dirname(file), specifier)
    const resolved = [`${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`].find(
      (candidate) => fs.existsSync(candidate)
    )
    if (resolved) reachableFrom(resolved, seen)
  }
  return seen
}

describe('配布の入口', () => {
  it('スタイルを持つフォルダは、styles.css と data.css のどちらか一方に入る', () => {
    const styled = fs
      .readdirSync(SRC_DIR, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .filter((folder) => fs.existsSync(path.join(SRC_DIR, folder, '_index.scss')))

    expect([...mainFolders, ...dataFolders].sort()).toEqual(styled.sort())
  })

  it('本体の入口からは、data.css の部品に届かない', () => {
    const reached = [...reachableFrom(path.join(SRC_DIR, 'index.ts'))].map(
      (file) => path.relative(SRC_DIR, file).split(path.sep)[0]
    )

    expect(reached).toContain('Table')
    expect(reached.filter((folder) => dataFolders.includes(folder))).toEqual([])
  })
})
