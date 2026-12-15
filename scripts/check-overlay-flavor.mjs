// body の直下に描画される react-aria-components の部品に、data-flavor が付いているかを確かめる
//
// Popover や Modal は body の直下に描画され、FlavorProvider が出す要素の外に出る。
// フレーバーの CSS を当てるには、部品が useFlavor() の値を自分の要素の data-flavor に付ける必要がある。
// 付け忘れても型チェックは通るので、ここで検出する
import * as path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const ROOT = path.resolve(import.meta.dirname, '..')

// react-aria-components の部品のうち、body の直下に描画されるもの
const PORTALED = new Set(['Popover', 'ModalOverlay', 'Modal', 'Tooltip', 'ToastRegion'])

export const formatMessage = (name) =>
  `react-aria-components の ${name} は body の直下に描画されます。FlavorProvider のフレーバーが当たるように、data-flavor={useFlavor()} を付けてください。`

export function findOverlayFlavorProblems({ rootNames, options, include = () => true }) {
  const program = ts.createProgram({ rootNames, options: { ...options, noEmit: true } })
  const checker = program.getTypeChecker()
  const problems = []

  // タグが react-aria-components から import した部品なら、その名前を返す（別名や UNSTABLE_ は外す）
  const portaledNameOf = (tagName) => {
    if (!ts.isIdentifier(tagName)) return null
    const specifier = checker.getSymbolAtLocation(tagName)?.declarations?.[0]
    if (!specifier || !ts.isImportSpecifier(specifier)) return null
    const source = specifier.parent.parent.parent.moduleSpecifier
    if (!ts.isStringLiteral(source) || source.text !== 'react-aria-components') return null
    const name = (specifier.propertyName ?? specifier.name).text.replace(/^UNSTABLE_/, '')
    return PORTALED.has(name) ? name : null
  }

  const hasFlavor = (element) =>
    element.attributes.properties.some(
      (attribute) => ts.isJsxAttribute(attribute) && attribute.name.getText() === 'data-flavor'
    )

  // ModalOverlay の中の Modal は、ModalOverlay の要素の中に描画される
  const isInsideModalOverlay = (element) => {
    for (let node = element.parent; node; node = node.parent) {
      if (ts.isJsxElement(node) && portaledNameOf(node.openingElement.tagName) === 'ModalOverlay') {
        return node.openingElement !== element
      }
    }
    return false
  }

  for (const sourceFile of program.getSourceFiles()) {
    if (sourceFile.isDeclarationFile || !include(sourceFile.fileName)) continue

    const visit = (node) => {
      if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
        const name = portaledNameOf(node.tagName)
        if (name && !hasFlavor(node) && !(name === 'Modal' && isInsideModalOverlay(node))) {
          const { line, character } = sourceFile.getLineAndCharacterOfPosition(
            node.getStart(sourceFile)
          )
          problems.push({
            file: sourceFile.fileName,
            line: line + 1,
            column: character + 1,
            name,
            message: formatMessage(name),
          })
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
  const problems = findOverlayFlavorProblems({
    rootNames,
    options,
    include: (fileName) => path.resolve(fileName).startsWith(srcDir),
  })

  for (const { file, line, column, message } of problems) {
    console.error(`${path.relative(ROOT, file)}:${line}:${column} ${message}`)
  }

  if (problems.length > 0) {
    console.error(`\ndata-flavor の付け忘れが ${problems.length} 件あります。`)
    process.exit(1)
  }

  console.log('body に描画される部品の data-flavor に問題はありません。')
}
