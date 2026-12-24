import type { Decorator, Preview } from '@storybook/react-vite'
import { createElement } from 'react'
import { useEffect, useGlobals } from 'storybook/preview-api'

import apolloTokens from '@pepabo-inhouse/tokens/build/apollo/javascript/tokens.js'
import flippersTokens from '@pepabo-inhouse/tokens/build/flippers/javascript/tokens.js'
import kungPuTokens from '@pepabo-inhouse/tokens/build/kung-pu/javascript/tokens.js'
import lolipopTokens from '@pepabo-inhouse/tokens/build/lolipop/javascript/tokens.js'
import minneTokens from '@pepabo-inhouse/tokens/build/minne/javascript/tokens.js'
import nachiguroTokens from '@pepabo-inhouse/tokens/build/nachiguro/javascript/tokens.js'
import pepperTokens from '@pepabo-inhouse/tokens/build/pepper/javascript/tokens.js'

import { type Flavor, FlavorProvider } from '../src/FlavorProvider'
import { ComponentDocsPage } from './ComponentDocsPage'

// Import icon font override for Storybook
import './icon-font-override.scss'
// Import docs page spacing overrides
import './docs-spacing.scss'

// Import pre-built flavor CSS files
import './flavors/pepper.css'
import './flavors/minne.css'
import './flavors/apollo.css'
import './flavors/nachiguro.css'
import './flavors/flippers.css'
import './flavors/kung-pu.css'
import './flavors/lolipop.css'
import './flavors/data/pepper.css'
import './flavors/data/minne.css'
import './flavors/data/apollo.css'
import './flavors/data/nachiguro.css'
import './flavors/data/flippers.css'
import './flavors/data/kung-pu.css'
import './flavors/data/lolipop.css'

type Rgba = { r: number; g: number; b: number; a: number }
type FlavorTokens = {
  theme?: { brightness?: { default?: { value: 'light' | 'dark' } } }
  color: {
    background: { base: { dark: { base: { value: Rgba } } } }
    text: { base: { dark: { high_emphasis: { value: Rgba } } } }
  }
}

const flavorTokens: Record<Flavor, FlavorTokens> = {
  pepper: pepperTokens,
  minne: minneTokens,
  apollo: apolloTokens,
  nachiguro: nachiguroTokens,
  flippers: flippersTokens,
  'kung-pu': kungPuTokens,
  lolipop: lolipopTokens,
}

const toCss = ({ r, g, b, a }: Rgba) => `rgba(${r}, ${g}, ${b}, ${a})`

// フレーバーを切り替えたときに、そのフレーバーの既定の明るさに合わせて背景を選び直す
let lastFlavor: Flavor | undefined

// FlavorProvider で包み、Select の一覧や Dialog のように body に出る部品にもフレーバーを渡す
const flavorDecorator: Decorator = (Story, context) => {
  const [globals, updateGlobals] = useGlobals()
  const flavor = (globals.flavor as Flavor | undefined) ?? 'pepper'
  const tokens = flavorTokens[flavor]
  const defaultBrightness = tokens.theme?.brightness?.default?.value ?? 'light'
  const background = (globals.backgrounds as { value?: string } | undefined)?.value

  useEffect(() => {
    if (lastFlavor === flavor) return
    const isFirst = lastFlavor === undefined
    lastFlavor = flavor
    // 初回に URL などで背景が指定されていれば、それを優先する
    if (isFirst && background) return
    updateGlobals({ backgrounds: { value: defaultBrightness } })
  }, [flavor])

  // 暗い背景の色と文字色は、フレーバーの暗い面用のトークンを使う
  const root = document.documentElement
  root.style.setProperty('--wip-storybook-dark-background', toCss(tokens.color.background.base.dark.base.value))
  const isDark = (background ?? defaultBrightness) === 'dark'
  document.body.style.color = isDark ? toCss(tokens.color.text.base.dark.high_emphasis.value) : ''
  root.style.colorScheme = isDark ? 'dark' : ''

  return createElement(FlavorProvider, { flavor }, createElement(Story))
}

const preview: Preview = {
  globalTypes: {
    flavor: {
      description: 'Design token flavor / theme',
      toolbar: {
        title: 'Flavor',
        icon: 'paintbrush',
        items: [
          { value: 'pepper', title: 'Pepper' },
          { value: 'minne', title: 'Minne' },
          { value: 'apollo', title: 'Apollo' },
          { value: 'nachiguro', title: 'Nachiguro' },
          { value: 'flippers', title: 'Flippers' },
          { value: 'kung-pu', title: 'Kung-pu' },
          { value: 'lolipop', title: 'Lolipop' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    flavor: 'pepper',
  },
  decorators: [flavorDecorator],
  parameters: {
    // 暗い背景は、選んでいるフレーバーの暗い面の色（decorator が CSS 変数で渡す）
    backgrounds: {
      options: {
        light: { name: 'Light', value: '#ffffff' },
        dark: { name: 'Dark', value: 'var(--wip-storybook-dark-background, #333333)' },
      },
    },
    docs: {
      page: ComponentDocsPage,
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          ['Overview', 'Getting Started', 'FlavorProvider', 'Changelog'],
          'Foundations',
          ['Colors', 'Typography', 'Spacing', 'Elevation', 'Breakpoints', 'Icons'],
          'Components',
          [
            'Layout',
            'Actions',
            'Forms',
            'Data Display',
            'Surfaces',
            'Feedback',
            'Navigation',
          ],
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
