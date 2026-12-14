// biome-ignore lint/style/noRestrictedImports: composeRenderProps を直接使ってよいのは、このファイルだけ
import { composeRenderProps } from 'react-aria-components'

import { type ClassValue, cx } from './cx'

type ClassNameFunction<T> = (values: T) => string

// react-aria-components の className は、文字列のほかに、描画時の状態を受け取る関数でも渡せる。
// 関数のときは composeRenderProps で、状態を受け取ってから結合する。
// 文字列・未指定のときは、文字列のまま返す。関数にして渡すと、React Aria が Context（ButtonContext など）の
// クラスと結合できず、親から渡されたクラスが消える
export function composeClassName<T>(
  className: string | ClassNameFunction<T> | undefined,
  ...classes: ClassValue[]
): string | ClassNameFunction<T> {
  if (typeof className === 'function') {
    return composeRenderProps<string, T, string>(className, (value) => cx(classes, value))
  }

  return cx(classes, className)
}
