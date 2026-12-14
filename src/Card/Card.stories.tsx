import { Stack } from '../Stack'
import { Typography } from '../Typography'
import { Card } from './index'

import type { Meta, StoryObj } from '@storybook/react-vite'

const body = (name: string) => (
  <Stack gap="s">
    <Typography component="span" size="l" fontWeight="bold">
      {name}
    </Typography>
    <Typography component="span" size="s" color="medium_emphasis">
      メンバー 1 ・ キー 2
    </Typography>
  </Stack>
)

const meta = {
  title: 'Components/Surfaces/Card',
  component: Card,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    outlined: {
      control: 'boolean',
    },
    elevation: {
      control: 'select',
      options: [0, 1, 2, 3, 4, 5, 6],
    },
    padding: {
      control: 'select',
      options: ['none', 'xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl'],
    },
    href: {
      control: 'text',
    },
    isDisabled: {
      control: 'boolean',
    },
  },
  args: {
    href: '#',
    children: body('prod-gateway'),
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: {
    outlined: true,
    elevation: 1,
    padding: 'l',
    isDisabled: false,
  },
}

export const Outlined: Story = {
  name: 'outlined',
  render: () => (
    <Stack flexDirection="row" gap="m">
      <Card href="#" outlined>
        {body('outlined')}
      </Card>
      <Card href="#" outlined={false}>
        {body('outlined={false}')}
      </Card>
    </Stack>
  ),
}

export const Elevation: Story = {
  name: 'elevation',
  render: () => (
    <Stack flexDirection="row" gap="m">
      {([0, 1, 2, 3, 4, 5, 6] as const).map((elevation) => (
        <Card key={elevation} href="#" outlined={false} elevation={elevation}>
          {body(String(elevation))}
        </Card>
      ))}
    </Stack>
  ),
}

export const Padding: Story = {
  name: 'padding',
  render: () => (
    <Stack flexDirection="row" alignItems="flex-start" gap="m">
      {(['m', 'l', 'xl'] as const).map((padding) => (
        <Card key={padding} href="#" padding={padding}>
          {body(padding)}
        </Card>
      ))}
    </Stack>
  ),
}

export const Href: Story = {
  name: 'href',
  render: () => (
    <Stack flexDirection="row" gap="m">
      <Card href="#">{body('href（リンク）')}</Card>
      <Card onPress={() => {}}>{body('onPress（ボタン）')}</Card>
    </Stack>
  ),
}

export const IsDisabled: Story = {
  name: 'isDisabled',
  render: () => (
    <Card href="#" isDisabled>
      {body('isDisabled')}
    </Card>
  ),
}
