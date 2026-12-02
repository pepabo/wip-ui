import { AiGatewayApp } from './aiGatewayApp'
import { withAiGatewaySurface } from './aiGatewayShell'

import type { Meta, StoryObj } from '@storybook/react-vite'

/**
 * AI ゲートウェイ（octane/admin-ui）の顧客コンソールを 1 つのアプリとして動かす。
 * 行き先の名前と、どの要素を押すとどこへ移るかは aiGatewayShell.tsx と各ストーリーファイルの冒頭に書いてある。
 *
 * 画面がある行き先:
 * - 'usage'（組織の使用状況）/ 'project-usage'（production の使用状況）
 * - 'members'（組織のメンバー）
 * - 'billing'（クレジット）/ 'card-challenge-return'（カード認証。開くとすぐ 'billing' へ戻る）
 * - 'keys'（APIキー一覧）/ 'key-detail' / 'key-limits' / 'key-models' / 'key-guardrails'
 *
 * 画面が無い行き先（押しても今の画面のまま）:
 * - 'projects'（プロジェクト一覧）/ 'models' / 'tokens' / 'account-settings'
 * - 'project'（プロジェクトの概要）/ 'playground' / 'rules' / 'rule-detail' / 'byok' / 'project-members' / 'project-settings'
 * - 'logout'
 *
 * 実物はログイン後に最初の組織のプロジェクト一覧（'projects'）を開くが、その画面が無いので組織の使用状況から始める。
 */

const meta = {
  title: 'Templates/AiGateway Current/App',
  decorators: [withAiGatewaySurface('current')],
  // テンプレートはロリポップのトンマナを確かめる場所なので、フレーバーを lolipop に固定する
  globals: { flavor: 'lolipop' },
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['!manifest'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <AiGatewayApp />,
}
