import { useState } from 'react'

import { ApiKeysScreen } from './ApiKeys.stories'
import { BillingScreen } from './Billing.stories'
import { MembersScreen } from './Members.stories'
import { productionUsage, UsageScreen } from './Usage.stories'

import type { ReactElement } from 'react'
import type { AiGatewayScreen } from './aiGatewayShell'

// 画面がある行き先は aiGatewayShell.tsx の aiGatewayStoryRoutes と同じ（画面ごとのストーリーの linkTo と共有）。
// ここではそれぞれの画面を、App の中で切り替える navigate を渡して描く
const screens: Record<AiGatewayScreen, (navigate: (to: string) => void) => ReactElement> = {
  usage: (navigate) => <UsageScreen onNavigate={navigate} />,
  'project-usage': (navigate) => (
    <UsageScreen initialProject={productionUsage} onNavigate={navigate} />
  ),
  members: (navigate) => <MembersScreen onNavigate={navigate} />,
  billing: (navigate) => <BillingScreen onNavigate={navigate} />,
  'card-challenge-return': (navigate) => (
    <BillingScreen view="cardChallengeReturn" onNavigate={navigate} />
  ),
  keys: (navigate) => <ApiKeysScreen onNavigate={navigate} />,
  'key-detail': (navigate) => <ApiKeysScreen page="detail" onNavigate={navigate} />,
  'key-limits': (navigate) => <ApiKeysScreen page="limits" onNavigate={navigate} />,
  'key-models': (navigate) => <ApiKeysScreen page="models" onNavigate={navigate} />,
  'key-guardrails': (navigate) => <ApiKeysScreen page="guardrails" onNavigate={navigate} />,
}

export const AiGatewayApp = () => {
  const [current, setCurrent] = useState<AiGatewayScreen>('usage')
  // 画面が無い行き先は今の画面のまま
  const navigate = (to: string) => {
    if (to in screens) setCurrent(to as AiGatewayScreen)
  }
  // 行き先が変わったら画面の中の状態（開いているダイアログなど）を初めからにする
  return <div key={current}>{screens[current](navigate)}</div>
}

/**
 * サイドナビ・パンくず・一覧の行・ボタンを押して、実物と同じ順で画面をたどれる。
 *
 * @summary AI ゲートウェイのアプリ
 */
