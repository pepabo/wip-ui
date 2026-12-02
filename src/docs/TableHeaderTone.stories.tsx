// 【検討用・コミットしない】Table の見出し行（th）のトーンを、ロリポップの地の上の Paper で見比べる
import { Paper } from '../Paper'
import { Cell, Column, Row, Table, TableBody, TableHeader } from '../Table'
import { Typography } from '../Typography'

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Tone/Table header',
  globals: { flavor: 'lolipop' },
  parameters: { layout: 'padded' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const variants = [
  {
    key: 'b',
    label: 'B. 地を brown 50、14px 太字、下罫線 brown 100',
    ref: '≒ Ant Design / SmartHR / Chakra UI v3（地を塗り、文字は本文と同じ濃さ、薄い罫線）',
    css: 'background:#f5f3f3;font-size:.875rem;line-height:1.25rem;font-weight:bold;color:inherit;border-bottom:1px solid #e2dbda;padding:12px 16px',
  },
  {
    key: 'b2',
    label: 'B-2. B の文字を中間の強さに落とす',
    ref: '≒ Primer DataTable（地を塗り、12px の太字、文字は muted）',
    css: 'background:#f5f3f3;font-size:.875rem;line-height:1.25rem;font-weight:bold;color:rgba(16,19,28,.6);border-bottom:1px solid #e2dbda;padding:12px 16px',
  },
  {
    key: 'b3',
    label: 'B-3. B の下罫線をなくし、地の色だけで見出しを分ける',
    ref: '≒ Carbon（罫線なし。ただし Carbon の地は gray 20 ではっきり濃い）',
    css: 'background:#f5f3f3;font-size:.875rem;line-height:1.25rem;font-weight:bold;color:inherit;border-bottom:none;padding:12px 16px',
  },
  {
    key: 'c',
    label: 'C. 地なし、14px 太字、文字を中間の強さ、下罫線 黒 10%',
    ref: '≒ shadcn/ui / Atlassian / Chakra UI v2（地なし、小さい太字、文字は薄い）。MUI / Polaris / Radix は地なしで文字は本文と同じ濃さ',
    css: 'background:none;font-size:.875rem;line-height:1.25rem;font-weight:bold;color:rgba(16,19,28,.6);border-bottom:1px solid rgba(20,20,20,.1);padding:12px 16px',
  },
] as const

const rows = [
  { name: 'Octane User', email: 'octane-user@example.test', role: 'オーナー', projects: 'すべて' },
  {
    name: '山田 太郎',
    email: 'taro.yamada@example.test',
    role: 'メンバー',
    projects: '2 プロジェクト',
  },
  { name: '佐藤 花子', email: 'hanako.sato@example.test', role: 'メンバー', projects: '参加なし' },
]

const Sample = () => (
  <Table aria-label="メンバー">
    <TableHeader>
      <Column isRowHeader>表示名</Column>
      <Column>ロール</Column>
      <Column>参加プロジェクト</Column>
      <Column align="end">利用額</Column>
    </TableHeader>
    <TableBody>
      {rows.map((row) => (
        <Row key={row.email}>
          <Cell>
            <Typography component="span" size="m">
              {row.name}
            </Typography>
            <br />
            <Typography component="span" size="s" color="medium_emphasis">
              {row.email}
            </Typography>
          </Cell>
          <Cell>{row.role}</Cell>
          <Cell>{row.projects}</Cell>
          <Cell align="end">¥1,234</Cell>
        </Row>
      ))}
    </TableBody>
  </Table>
)

export const Compare: Story = {
  render: () => (
    <>
      <style>
        {variants
          .map(
            (v) =>
              `[data-flavor] .th-tone-${v.key} .wip-table th, [data-flavor] .th-tone-${v.key} .wip-table th.wip-table-column { ${v.css} }`
          )
          .join('\n')}
        {'[data-flavor] [class^="th-tone-"] .wip-paper { overflow: hidden }'}
      </style>
      <div style={{ marginBottom: 24, maxWidth: 1392 }}>
        <Typography component="p" size="s">
          参考にしたライブラリの傾向：地を塗る場合はページの薄い地と同じトークンを使う（Primer、Ant）。文字は本文と同じ大きさなら太さで、小さくするなら太字で分ける。16px
          のまま罫線だけで分ける例はない。下罫線はほぼ全部にあり、なくしているのは地が濃い Carbon
          だけ
        </Typography>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, maxWidth: 1392 }}>
        {variants.map((v) => (
          <div key={v.key} className={`th-tone-${v.key}`}>
            <div style={{ marginBottom: 8, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography component="span" size="s" fontWeight="bold">
                {v.label}
              </Typography>
              <Typography component="span" size="xs" color="medium_emphasis">
                {v.ref}
              </Typography>
            </div>
            <Paper outlined padding="none">
              <Sample />
            </Paper>
          </div>
        ))}
      </div>
    </>
  ),
}
