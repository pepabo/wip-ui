// biome-ignore lint/style/noRestrictedImports: clsx を直接 import してよいのは、このファイルだけ
import clsx from 'clsx'

type ClassDictionary = Record<string, boolean | null | undefined>

// clsx の ClassValue は関数も受け取れる（Record<string, any> に含まれる）。
// react-aria-components の className は関数でも渡せるので、clsx に渡すと型チェックを通ったまま読み飛ばされる。
// ここでは関数を受け取れない型にして、渡した時点で型エラーにする
export type ClassValue =
  | string
  | number
  | bigint
  | boolean
  | null
  | undefined
  | ClassDictionary
  | ClassValue[]

export const cx = (...classes: ClassValue[]): string => clsx(classes)
