import { Button } from '../Button'
import { Icon } from '../Icon'
import { Stack } from '../Stack'
import { AppBar, AppBarLeading, AppBarTrailing } from './index'

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Navigation/AppBar',
  component: AppBar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    appearance: {
      control: 'select',
      options: ['white', 'transparent'],
    },
    position: {
      control: 'select',
      options: ['relative', 'fixed'],
    },
    children: {
      control: false,
    },
  },
} satisfies Meta<typeof AppBar>

export default meta
type Story = StoryObj<typeof meta>

// ロゴの代わりの画像。LOGO の文字だけ。暗い地に重ねる例では白にする
const logoSrc = (color: 'black' | 'white') =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="32"><text x="0" y="23" font-family="sans-serif" font-size="20" font-weight="bold" fill="${color === 'black' ? '#141414' : '#fff'}">LOGO</text></svg>`
  )}`

const childrenOf = (logo: 'black' | 'white') => (
  <>
    <AppBarLeading>
      <a href="/">
        <img src={logoSrc(logo)} alt="サービス名" />
      </a>
    </AppBarLeading>
    <AppBarTrailing>
      <Button iconOnly appearance="transparent" aria-label="メニュー">
        <Icon name="menu" aria-hidden="true" />
      </Button>
    </AppBarTrailing>
  </>
)
const children = childrenOf('black')

export const Playground: Story = {
  args: {
    appearance: 'white',
    position: 'relative',
    children,
  },
}

export const Appearance: Story = {
  name: 'appearance',
  render: () => (
    <Stack gap="s">
      <AppBar appearance="white">{children}</AppBar>
      <div style={{ background: '#333' }}>
        <AppBar appearance="transparent">{childrenOf('white')}</AppBar>
      </div>
    </Stack>
  ),
}

export const Position: Story = {
  name: 'position',
  render: () => (
    <Stack gap="s">
      <div style={{ transform: 'translateZ(0)', height: '160px', overflow: 'auto' }}>
        <AppBar position="relative">{children}</AppBar>
        <div style={{ height: '400px', padding: '16px' }}>relative</div>
      </div>
      <div style={{ transform: 'translateZ(0)', height: '160px', overflow: 'auto' }}>
        <AppBar position="fixed">{children}</AppBar>
        <div style={{ height: '400px', padding: '16px', paddingTop: '80px' }}>fixed</div>
      </div>
    </Stack>
  ),
}
