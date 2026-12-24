type PageItem = number | 'gap'

const MAX_ITEMS = 7

const range = (first: number, last: number): number[] =>
  Array.from({ length: last - first + 1 }, (_, index) => first + index)

// 省略するときも項目の数を変えない。数が変わると、続けて押している「次のページ」の位置が動くため
export const pageItems = (page: number, pageCount: number): PageItem[] => {
  if (pageCount <= MAX_ITEMS) return range(1, pageCount)
  if (page <= 4) return [...range(1, 5), 'gap', pageCount]
  if (page >= pageCount - 3) return [1, 'gap', ...range(pageCount - 4, pageCount)]
  return [1, 'gap', page - 1, page, page + 1, 'gap', pageCount]
}
