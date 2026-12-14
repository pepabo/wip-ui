// biome-ignore lint/style/noRestrictedImports: clsx を直接 import してよいのは、このファイルだけ
import clsx from 'clsx'

type ClassDictionary = Record<string, boolean | null | undefined>

// clsx の ClassValue から、関数を受け取れる部分（Record<string, any>）を除いた型
type ClassValue =
  | string
  | number
  | bigint
  | boolean
  | null
  | undefined
  | ClassDictionary
  | ClassValue[]

type ClassNameFunction<T> = (values: T) => string

const isFunction = <T>(value: ClassValue | ClassNameFunction<T>): value is ClassNameFunction<T> =>
  typeof value === 'function'

// クラスを結合する。使い方は clsx と同じ。
// react-aria-components の className は、文字列のほかに、描画時の状態を受け取る関数でも渡せる。
// clsx は関数を読み飛ばすので、関数が渡されたときは、状態を受け取ってから結合する関数を返す。
// 関数が無いときは、文字列を返す。関数にして渡すと、React Aria が Context（ButtonContext など）の
// クラスと結合できず、親から渡されたクラスが消える
export function composeClassName(...classes: ClassValue[]): string
export function composeClassName<T>(
  ...classes: (ClassValue | ClassNameFunction<T>)[]
): string | ClassNameFunction<T>
export function composeClassName<T>(
  ...classes: (ClassValue | ClassNameFunction<T>)[]
): string | ClassNameFunction<T> {
  if (!classes.some(isFunction)) {
    return clsx(classes as ClassValue[])
  }

  return (values) => clsx(classes.map((value) => (isFunction(value) ? value(values) : value)))
}
