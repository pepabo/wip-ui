import { withAiGatewaySurface } from '../aiGatewayShell'
import * as current from '../Members.stories'

import type { Meta, StoryObj } from '@storybook/react-vite'

/**
 * AI ゲートウェイの「アップデート」の Members。画面の中身と動きは「現状」（../Members.stories.tsx）と同じで、
 * 枠と面の載せ方だけが違う（aiGatewayShell.tsx の「面の載せ方」）
 */
const meta = {
  ...current.default,
  // 読み込んだ meta の parameters と tags は Storybook の索引に反映されないので、ここにも書く
  globals: { flavor: 'lolipop' },
  parameters: { layout: 'fullscreen' },
  tags: ['!manifest'],
  title: 'Templates/AiGateway Update/Members',
  decorators: [withAiGatewaySurface('update')],
} satisfies Meta

export default meta
type Story = StoryObj

export const Default = current.Default as unknown as Story
export const MembersLoading = current.MembersLoading as unknown as Story
export const MembersError = current.MembersError as unknown as Story
export const InviteMember = current.InviteMember as unknown as Story
export const InviteUrlIssued = current.InviteUrlIssued as unknown as Story
export const MakeOwner = current.MakeOwner as unknown as Story
export const RemoveMember = current.RemoveMember as unknown as Story
export const MemberProjects = current.MemberProjects as unknown as Story
