import { Stack } from '../Stack'
import { SegmentedControl, SegmentedControlItem } from './index'

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Navigation/SegmentedControl',
  component: SegmentedControl,
  subcomponents: { SegmentedControlItem },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    width: {
      control: 'select',
      options: ['auto', 'full'],
    },
  },
  args: {
    'aria-label': '期間',
    defaultSelectedKey: 'day',
    children: null,
  },
  render: (args) => (
    <SegmentedControl {...args}>
      <SegmentedControlItem id="day">日</SegmentedControlItem>
      <SegmentedControlItem id="week">週</SegmentedControlItem>
      <SegmentedControlItem id="month">月</SegmentedControlItem>
    </SegmentedControl>
  ),
} satisfies Meta<typeof SegmentedControl>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: {
    width: 'auto',
    isDisabled: false,
  },
}

export const Width: Story = {
  name: 'width',
  render: () => (
    <div style={{ width: 400 }}>
      <Stack gap="m">
        <SegmentedControl aria-label="期間" defaultSelectedKey="day" width="auto">
          <SegmentedControlItem id="day">日</SegmentedControlItem>
          <SegmentedControlItem id="week">週</SegmentedControlItem>
          <SegmentedControlItem id="month">月</SegmentedControlItem>
        </SegmentedControl>
        <SegmentedControl aria-label="期間" defaultSelectedKey="day" width="full">
          <SegmentedControlItem id="day">日</SegmentedControlItem>
          <SegmentedControlItem id="week">週</SegmentedControlItem>
          <SegmentedControlItem id="month">月</SegmentedControlItem>
        </SegmentedControl>
      </Stack>
    </div>
  ),
}

export const DefaultSelectedKey: Story = {
  name: 'defaultSelectedKey',
  args: {
    defaultSelectedKey: 'month',
  },
}

export const IsDisabled: Story = {
  name: 'isDisabled',
  args: {
    isDisabled: true,
  },
}

export const SegmentedControlItemIsDisabled: Story = {
  name: 'SegmentedControlItem isDisabled',
  render: () => (
    <SegmentedControl aria-label="期間" defaultSelectedKey="day">
      <SegmentedControlItem id="day">日</SegmentedControlItem>
      <SegmentedControlItem id="week">週</SegmentedControlItem>
      <SegmentedControlItem id="month" isDisabled>
        月
      </SegmentedControlItem>
    </SegmentedControl>
  ),
}
