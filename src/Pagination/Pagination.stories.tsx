import { useArgs } from 'storybook/preview-api'

import { Stack } from '../Stack'
import { Pagination } from './index'

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Navigation/Pagination',
  component: Pagination,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  args: {
    page: 1,
    pageCount: 10,
    'aria-label': 'メンバーのページ',
    onChange: () => {},
  },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: {
    page: 5,
    pageCount: 20,
  },
  render: function Render({ page, pageCount, 'aria-label': ariaLabel }) {
    const [, updateArgs] = useArgs()
    return (
      <Pagination
        page={page}
        pageCount={pageCount}
        aria-label={ariaLabel}
        onChange={(next) => updateArgs({ page: next })}
      />
    )
  },
}

export const Page: Story = {
  name: 'page',
  render: () => (
    <Stack gap="m">
      {[1, 10, 20].map((page) => (
        <Pagination
          key={page}
          page={page}
          pageCount={20}
          aria-label={`メンバーのページ（page=${page}）`}
          onChange={() => {}}
        />
      ))}
    </Stack>
  ),
}

export const PageCount: Story = {
  name: 'pageCount',
  render: () => (
    <Stack gap="m">
      {[2, 7, 8, 120].map((pageCount) => (
        <Pagination
          key={pageCount}
          page={1}
          pageCount={pageCount}
          aria-label={`メンバーのページ（pageCount=${pageCount}）`}
          onChange={() => {}}
        />
      ))}
    </Stack>
  ),
}

export const GetHref: Story = {
  name: 'getHref',
  render: () => (
    <Pagination
      page={1}
      pageCount={5}
      aria-label="記事のページ"
      getHref={(page) => `?page=${page}`}
    />
  ),
}
