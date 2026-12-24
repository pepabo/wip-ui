import { useState } from 'react'

import { Button } from '../Button'
import { Stack } from '../Stack'
import { DataTable, type DataTableColumn } from './index'

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { SortDescriptor } from 'react-aria-components'

interface Bill {
  id: string
  paidOn: string
  service: string
  amount: number
}

const bills: Bill[] = [
  { id: '1', paidOn: '2026-12-01', service: 'ロリポップ！', amount: 1320 },
  { id: '2', paidOn: '2026-11-15', service: 'ムームードメイン', amount: 980 },
  { id: '3', paidOn: '2026-11-01', service: 'ロリポップ！', amount: 13200 },
]

const columns: DataTableColumn<Bill>[] = [
  { id: 'service', header: 'サービス', isRowHeader: true },
  { id: 'paidOn', header: 'お支払い日' },
  {
    id: 'amount',
    header: '金額（税込）',
    type: 'number',
    cell: (bill) => `${bill.amount.toLocaleString('ja-JP')}円`,
  },
]

const meta = {
  title: 'Components/Data Display/DataTable',
  component: DataTable<Bill>,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  args: {
    'aria-label': 'お支払い履歴',
    columns,
    rows: bills,
    getRowId: (bill) => bill.id,
  },
  argTypes: {
    selectionMode: {
      control: 'select',
      options: ['none', 'multiple'],
    },
    nowrap: { control: 'boolean' },
  },
} satisfies Meta<typeof DataTable<Bill>>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: {
    selectionMode: 'none',
    isLoading: false,
    emptyState: 'お支払い履歴はありません',
  },
}

export const Columns: Story = {
  name: 'columns',
  args: {
    columns: [
      ...columns,
      {
        id: 'actions',
        header: '操作',
        isHeaderHidden: true,
        cell: (bill) => (
          <Button
            appearance="outlined"
            size="s"
            aria-label={`${bill.paidOn} の領収書をダウンロード`}
          >
            領収書
          </Button>
        ),
      },
    ],
  },
}

export const SelectionMode: Story = {
  name: 'selectionMode',
  args: {
    selectionMode: 'multiple',
    defaultSelectedKeys: ['2'],
  },
}

export const SortDescriptorStory: Story = {
  name: 'sortDescriptor',
  render: function Render(args) {
    const [sort, setSort] = useState<SortDescriptor>({ column: 'paidOn', direction: 'descending' })
    const key = sort.column as 'paidOn' | 'amount'
    const sign = sort.direction === 'ascending' ? 1 : -1
    const rows = [...bills].sort((a, b) => (a[key] < b[key] ? -sign : a[key] > b[key] ? sign : 0))

    return (
      <DataTable
        {...args}
        columns={columns.map((column) => ({
          ...column,
          allowsSorting: column.id !== 'service',
        }))}
        rows={rows}
        sortDescriptor={sort}
        onSortChange={setSort}
      />
    )
  },
}

export const IsLoading: Story = {
  name: 'isLoading',
  render: (args) => (
    <Stack gap="l">
      <DataTable {...args} rows={[]} isLoading />
      <DataTable {...args} isLoading />
    </Stack>
  ),
}

export const EmptyState: Story = {
  name: 'emptyState',
  args: {
    rows: [],
    emptyState: 'お支払い履歴はありません',
  },
}
