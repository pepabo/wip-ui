// react-aria-components の部品に渡す className の結合の間違いを、型を見て検出する
//
// react-aria-components の className は、文字列のほかに、描画時の状態を受け取る関数でも渡せる。
// 次の 2 つは型チェックを通るが、クラスが消える。結合には src/utils/composeClassName.ts を使う
// - clsx-function: 関数でありうる値を clsx に渡す。clsx は関数を読み飛ばすので、関数の className が消える
// - compose-render-props: 文字列・未指定でありうる className を composeRenderProps に渡す。
//   常に関数になり、React Aria が Context（ButtonContext など）のクラスと結合できず、親のクラスが消える
import * as path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const ROOT = path.resolve(import.meta.dirname, '..')

export const MESSAGES = {
  'clsx-function':
    '関数でありうる値を clsx に渡しています。clsx は関数を読み飛ばすので、composeClassName(className, ...) で結合してください。',
  'compose-render-props':
    '文字列・未指定でありうる className を composeRenderProps に渡しています。常に関数になり、Context から渡されたクラスが消えるので、composeClassName(className, ...) で結合してください。',
}

const constituentsOf = (type) => (type.isUnion() ? type.types : [type])
const isFunctionType = (type) => type.getCallSignatures().length > 0

// 配列で渡した引数は、中の要素を見る
const flattenArguments = (args) =>
  args.flatMap((arg) =>
    ts.isArrayLiteralExpression(arg) ? flattenArguments([...arg.elements]) : [arg]
  )

const isClassNameExpression = (node) =>
  (ts.isIdentifier(node) && node.text === 'className') ||
  (ts.isPropertyAccessExpression(node) && node.name.text === 'className')

export function findClassNameProblems({ rootNames, options, include = () => true }) {
  const program = ts.createProgram({ rootNames, options: { ...options, noEmit: true } })
  const checker = program.getTypeChecker()
  const problems = []

  for (const sourceFile of program.getSourceFiles()) {
    if (sourceFile.isDeclarationFile || !include(sourceFile.fileName)) continue

    const report = (node, rule) => {
      const { line, character } = sourceFile.getLineAndCharacterOfPosition(
        node.getStart(sourceFile)
      )
      problems.push({
        file: sourceFile.fileName,
        line: line + 1,
        column: character + 1,
        rule,
        message: MESSAGES[rule],
      })
    }

    const typesOf = (node) => constituentsOf(checker.getTypeAtLocation(node))

    const visit = (node) => {
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
        if (node.expression.text === 'clsx') {
          for (const arg of flattenArguments([...node.arguments])) {
            if (typesOf(arg).some(isFunctionType)) report(arg, 'clsx-function')
          }
        }

        if (node.expression.text === 'composeRenderProps') {
          const [value] = node.arguments
          // 関数だと分かっている className（typeof で絞った後など）は、関数のままでよい
          if (
            value &&
            isClassNameExpression(value) &&
            typesOf(value).some((type) => !isFunctionType(type))
          ) {
            report(value, 'compose-render-props')
          }
        }
      }

      ts.forEachChild(node, visit)
    }

    visit(sourceFile)
  }

  return problems
}

export function readProjectConfig() {
  const configPath = path.join(ROOT, 'tsconfig.json')
  const { config } = ts.readConfigFile(configPath, ts.sys.readFile)
  const { fileNames, options } = ts.parseJsonConfigFileContent(config, ts.sys, ROOT)
  return { rootNames: fileNames, options }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { rootNames, options } = readProjectConfig()
  const srcDir = path.join(ROOT, 'src') + path.sep
  const problems = findClassNameProblems({
    rootNames,
    options,
    include: (fileName) => path.resolve(fileName).startsWith(srcDir),
  })

  for (const { file, line, column, message } of problems) {
    console.error(`${path.relative(ROOT, file)}:${line}:${column} ${message}`)
  }

  if (problems.length > 0) {
    console.error(`\nclassName の結合に ${problems.length} 件の問題があります。`)
    process.exit(1)
  }

  console.log('className の結合に問題はありません。')
}
