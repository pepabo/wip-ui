import clsx, { type ClassValue } from 'clsx'

type ClassNameFunction<T> = (values: T) => string

// react-aria-components の className は、文字列のほかに、描画時の状態を受け取る関数でも渡せる。
// clsx は関数を読み飛ばすので、関数のときは状態を受け取ってから結合する
export function composeClassName<T>(
  className: string | ClassNameFunction<T> | undefined,
  ...classes: ClassValue[]
): string | ClassNameFunction<T> {
  if (typeof className === 'function') {
    return (values) => clsx(classes, className(values))
  }

  return clsx(classes, className)
}
