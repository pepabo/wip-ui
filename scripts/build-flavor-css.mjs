import * as sass from 'sass-embedded'
import postcss from 'postcss'
import * as fs from 'node:fs'
import * as path from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = path.resolve(import.meta.dirname, '..')
const NODE_MODULES = path.join(ROOT, 'node_modules')
const OUTPUT_DIR = path.join(ROOT, '.storybook', 'flavors')
const DIST_DIR = path.join(ROOT, 'dist', 'css')
const DIST_ROOT = path.join(ROOT, 'dist')
const ICON_FONT_PATH = path.join(
  NODE_MODULES,
  '@pepabo-inhouse',
  'icon',
  'dist',
  'inhouse-icons.woff2'
)

// data は、使うサービスだけが読み込む CSS。styles.css に入れると、使わないサービスにも
// 全フレーバー分のルールが届くので、別のファイルに出す。
// アイコンのフォントは styles.css 側にだけ埋め込む（data は styles.css と一緒に読み込む前提）
const ENTRIES = [
  { scss: '_all.scss', subDir: '', combined: 'styles.css', fontFace: true },
  { scss: '_data.scss', subDir: 'data', combined: 'data.css', fontFace: false },
]

const FLAVORS = ['pepper', 'minne', 'apollo', 'nachiguro', 'flippers', 'kung-pu', 'lolipop']

// Inline the icon font as a base64 data URL so consumers get icons out of the
// box with a single CSS import. Only woff2 is included (≥97% browser support
// as of 2026). Storybook keeps its own @font-face override in
// .storybook/icon-font-override.scss, so the .storybook/flavors/*.css outputs
// intentionally omit this block to avoid double declarations.
const iconFontFace = (() => {
  const base64 = fs.readFileSync(ICON_FONT_PATH).toString('base64')
  return `@font-face{font-family:"Inhouse Icons";font-weight:400;font-style:normal;src:url("data:font/woff2;base64,${base64}") format("woff2")}\n`
})()

// Inline PostCSS plugin to prefix selectors with [data-flavor="xxx"].
// When `scopeRoot` is true, `:root` selectors are rewritten to the prefix so
// token declarations no longer live at document level. Required for the
// combined (`all.css`) build to avoid the last-flavor-wins cascade conflict
// when multiple flavors' `:root { --token: ... }` blocks are concatenated.
// When `prefix` is an empty string, non-:root selectors are left unchanged
// so the output acts as an unscoped baseline (used to give consumers
// styling even without <FlavorProvider>).
// セレクタの先頭の要素が、prefix の付いた要素の配下にあるか、prefix の付いた要素そのものであるときに当てる。
// Select の一覧や Dialog は body の直下に描画され、自分の要素に data-flavor を付けるので、
// 配下だけでなく、要素そのものにも当たる必要がある。
// 例: `.wip-select-popover ._item` → `:is([data-flavor="x"],[data-flavor="x"] *).wip-select-popover ._item`
// :is() の詳細度は引数のうち最も高いもの（属性 1 つ分）なので、`[data-flavor="x"] .foo` と変わらない。
// 型セレクタ（button、* など）は :is() より前に書く必要がある
function scopeSelector(prefix, sel) {
  const type = sel.match(/^(?:[a-zA-Z][\w-]*|\*)/)?.[0] ?? ''
  return `${type}:is(${prefix},${prefix} *)${sel.slice(type.length)}`
}

function prefixPlugin(prefix, { scopeRoot = false } = {}) {
  return {
    postcssPlugin: 'prefix-flavor',
    Rule(rule) {
      // Skip rules inside @keyframes
      if (rule.parent?.type === 'atrule') {
        const name = rule.parent.name
        if (name === 'keyframes' || name === '-webkit-keyframes') {
          return
        }
      }
      rule.selectors = rule.selectors.map((sel) => {
        // ::view-transition-* selectors must remain at document level
        if (sel.includes('::view-transition')) return sel
        if (sel === ':root') return scopeRoot ? prefix : sel
        if (sel.startsWith(':root')) {
          return scopeRoot ? prefix + sel.slice(':root'.length) : sel
        }
        return prefix ? scopeSelector(prefix, sel) : sel
      })
    },
  }
}
prefixPlugin.postcss = true

// Clean stale CSS outputs so renames/removals don't leave leftovers in dist/
fs.rmSync(DIST_DIR, { recursive: true, force: true })
for (const { combined } of ENTRIES) {
  fs.rmSync(path.join(DIST_ROOT, combined), { force: true })
}

for (const { subDir } of ENTRIES) {
  fs.mkdirSync(path.join(OUTPUT_DIR, subDir), { recursive: true })
  fs.mkdirSync(path.join(DIST_DIR, subDir), { recursive: true })
}

console.log(`Building flavor CSS for ${FLAVORS.length} flavors...`)

for (const { scss, subDir, combined, fontFace } of ENTRIES) {
  const fontCss = fontFace ? iconFontFace : ''
  const combinedParts = []

  for (const flavor of FLAVORS) {
    const flavorVarsPath = path
      .join(NODE_MODULES, '@pepabo-inhouse', 'tokens', 'build', flavor, 'scss', '_variables.scss')
      .replace(/\\/g, '/')

    // Custom importer: intercept @pepabo-inhouse/flavor/tokens
    // and redirect to the target flavor's variables
    const flavorImporter = {
      canonicalize(url) {
        if (
          url === '@pepabo-inhouse/flavor/tokens' ||
          url === '@pepabo-inhouse/flavor/_tokens' ||
          url === '@pepabo-inhouse/flavor/_tokens.scss'
        ) {
          return new URL('flavor-tokens:override')
        }
        return null
      },
      load(canonicalUrl) {
        if (canonicalUrl.href === 'flavor-tokens:override') {
          return {
            contents: `@forward "${flavorVarsPath}";`,
            syntax: 'scss',
          }
        }
        return null
      },
    }

    try {
      const result = sass.compile(path.join(ROOT, 'src', scss), {
        loadPaths: [NODE_MODULES],
        importers: [flavorImporter],
        silenceDeprecations: ['color-functions'],
        style: 'compressed',
      })

      // Remove @font-face blocks (icon-font-override.scss handles this in Storybook)
      let css = result.css.replace(/@font-face\s*\{[^}]*\}/gs, '')

      // Workaround: @pepabo-inhouse/* が生成する不正な CSS を修正。
      // ブラウザは黙って無視するが、lightningcss（Vite 8）がビルドエラーにする。
      // 上流修正先: pepabo/inhouse-components-web

      // 1) icon の style mixin が &::after を内包しており、
      //    breadcrumb・checkbox の ::after 内から呼ばれると ::after::after になる。
      css = css.replace(/::after::after/g, '::after')

      // 2) adapter の mq-boundary(up, xxl) が空の min-width を返し、
      //    @media screen and (min-width: ){...} が生成される。
      css = css.replace(/@media screen and \(min-width: \)\{([^}]*\{[^}]*\})*\s*\}/g, '')

      // Per-flavor file: `:root` remains at document level (unchanged behavior)
      const prefixed = postcss([
        prefixPlugin(`[data-flavor="${flavor}"]`),
      ]).process(css, { from: undefined })

      // Storybook output: no @font-face (Storybook has its own override)
      fs.writeFileSync(path.join(OUTPUT_DIR, subDir, `${flavor}.css`), prefixed.css)
      // Published output: prepend the icon @font-face so consumers get icons
      // when importing a single per-flavor CSS file
      fs.writeFileSync(path.join(DIST_DIR, subDir, `${flavor}.css`), fontCss + prefixed.css)

      // Combined build: `:root` rescoped to [data-flavor="xxx"] so concatenating
      // all flavors does not produce cascade conflicts at :root level
      const scoped = postcss([
        prefixPlugin(`[data-flavor="${flavor}"]`, { scopeRoot: true }),
      ]).process(css, { from: undefined })
      combinedParts.push(scoped.css)

      // Baseline: emit pepper with no prefix at the top of all.css so consumers
      // get styled components even without wrapping with <FlavorProvider>.
      // Specificity of `[data-flavor="xxx"] .foo` (0,0,1,1) beats `.foo`
      // (0,0,1,0), so an explicit FlavorProvider still overrides the baseline.
      if (flavor === 'pepper') {
        const baseline = postcss([prefixPlugin('')]).process(css, {
          from: undefined,
        })
        combinedParts.unshift(baseline.css)
      }

      console.log(`  ✓ ${path.join(subDir, flavor)}.css`)
    } catch (err) {
      console.error(`  ✗ ${path.join(subDir, flavor)}: ${err.message}`)
      process.exit(1)
    }
  }

  // Combined CSS: @font-face + pepper baseline (unscoped) + 7 flavors scoped.
  // The main entry is emitted at dist/styles.css to match modern convention
  // (e.g. Mantine's `@mantine/core/styles.css`, Radix Themes' `@radix-ui/themes/styles.css`)
  // and to signal "this is the default stylesheet consumers should import".
  fs.writeFileSync(path.join(DIST_ROOT, combined), fontCss + combinedParts.join('\n'))
  console.log(`  ✓ ${combined} (pepper baseline + ${FLAVORS.length} flavors scoped)`)
}

console.log('Done!')
