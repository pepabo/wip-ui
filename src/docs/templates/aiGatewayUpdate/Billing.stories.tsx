import { withAiGatewaySurface } from '../aiGatewayShell'
import * as current from '../Billing.stories'

import type { Meta, StoryObj } from '@storybook/react-vite'

/**
 * AI ゲートウェイの「アップデート」の Billing。画面の中身と動きは「現状」（../Billing.stories.tsx）と同じで、
 * 枠と面の載せ方だけが違う（aiGatewayShell.tsx の「面の載せ方」）
 */
const meta = {
  ...current.default,
  // 読み込んだ meta の parameters と tags は Storybook の索引に反映されないので、ここにも書く
  globals: { flavor: 'lolipop' },
  parameters: { layout: 'fullscreen' },
  tags: ['!manifest'],
  title: 'Templates/AiGateway Update/Billing',
  decorators: [withAiGatewaySurface('update')],
} satisfies Meta

export default meta
type Story = StoryObj

export const Default = current.Default as unknown as Story
export const Loading = current.Loading as unknown as Story
export const CreditError = current.CreditError as unknown as Story
export const CardChallengeReturn = current.CardChallengeReturn as unknown as Story
export const ChargeCredit = current.ChargeCredit as unknown as Story
export const AutoChargeSettings = current.AutoChargeSettings as unknown as Story
export const LowBalanceNotification = current.LowBalanceNotification as unknown as Story
export const AddCard = current.AddCard as unknown as Story
export const ComplimentaryCreditGranted = current.ComplimentaryCreditGranted as unknown as Story
export const WelcomeCreditGranted = current.WelcomeCreditGranted as unknown as Story
