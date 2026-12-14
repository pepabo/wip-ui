import type { Decorator, Preview } from '@storybook/react-vite'
import { createElement } from 'react'

import { FlavorProvider } from '../src/FlavorProvider'
import { ComponentDocsPage } from './ComponentDocsPage'

import type { Flavor } from '../src/FlavorProvider'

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

// FlavorProvider で包み、Select の一覧や Dialog のように body に出る部品にもフレーバーを当てる
const flavorDecorator: Decorator = (Story, context) => {
  const flavor = (context.globals.flavor as Flavor | undefined) ?? 'pepper'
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
