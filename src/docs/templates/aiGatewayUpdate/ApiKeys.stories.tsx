import * as current from '../ApiKeys.stories'
import { withAiGatewaySurface } from '../aiGatewayShell'

import type { Meta, StoryObj } from '@storybook/react-vite'

/**
 * AI ゲートウェイの「アップデート」の ApiKeys。画面の中身と動きは「現状」（../ApiKeys.stories.tsx）と同じで、
 * 枠と面の載せ方だけが違う（aiGatewayShell.tsx の「面の載せ方」）
 */
const meta = {
  ...current.default,
  // 読み込んだ meta の parameters と tags は Storybook の索引に反映されないので、ここにも書く
  globals: { flavor: 'lolipop' },
  parameters: { layout: 'fullscreen' },
  tags: ['!manifest'],
  title: 'Templates/AiGateway Update/ApiKeys',
  decorators: [withAiGatewaySurface('update')],
} satisfies Meta

export default meta
type Story = StoryObj

export const Default = current.Default as unknown as Story
export const Empty = current.Empty as unknown as Story
export const LoadError = current.LoadError as unknown as Story
export const IssueDialog = current.IssueDialog as unknown as Story
export const ConfirmDelete = current.ConfirmDelete as unknown as Story
export const KeyDetailPage = current.KeyDetailPage as unknown as Story
export const Limits = current.Limits as unknown as Story
export const Models = current.Models as unknown as Story
export const Guardrails = current.Guardrails as unknown as Story
