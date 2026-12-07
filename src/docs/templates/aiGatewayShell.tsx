import { createContext, useContext, useState } from 'react'

import { AppBar, AppBarLeading } from '../../AppBar'
import { Button, LinkButton } from '../../Button'
import { Container } from '../../Container'
import { Dialog, DialogFooter, DialogHeader, DialogTitle } from '../../Dialog'
import { Divider } from '../../Divider'
import { Icon } from '../../Icon'
import { Menu, MenuDivider, MenuItem, MenuSection, MenuTrigger } from '../../Menu'
import { Paper } from '../../Paper'
import { SideNavigation, SideNavigationItem, SideNavigationSection } from '../../SideNavigation'
import { Stack } from '../../Stack'
import { TextField } from '../../TextField'
import { Typography } from '../../Typography'
import { InviteDialog } from './aiGatewayInvite'
import logo from './assets/ai-gateway/logo.svg'
import { openStory, TemplateRouter } from './storyLink'

import type { CSSProperties, ReactNode } from 'react'
import type { IconName } from '../../Icon'
import type { StoryRoute } from './storyLink'

/**
 * AI ゲートウェイ（octane/admin-ui）の顧客コンソールの枠。
 * 写したもの:
 * - app/AppShell.tsx（ログイン後の枠）・app/globals.css（.app-root / .app-body / .app-main / .page-section-y）
 *   左に Sidebar、右の列の上に TopBar、その下に白い本文の面（左上だけ角丸 12px、左と上に罫線）
 * - shared/ui/Sidebar（幅 264px・地は gray[50]）: 上から ロゴ（高さ 56px の行の中央）→ ナビ → クレジット残高（前払いのみ）
 *   → 罫線の下にユーザーメニュー。ナビはプロジェクトの画面ならプロジェクトの項目だけ、組織の画面なら組織の項目と「管理」の見出しの項目。
 *   どちらも末尾（下寄せ）に ドキュメント・ヘルプ（別タブ）
 * - shared/ui/TopBar: AppBar transparent。組織の画面では（600px 以上）ロゴとユーザーメニューを Sidebar に任せて出さず、
 *   パンくず「組織の切り替え / プロジェクトの切り替え / 手前のページ / 現在のページ」だけを置く
 * - shared/ui/ProjectSwitcher・TopBar の AccountSwitcher: 名前のリンク＋切り替えの iconOnly ボタン（Menu）
 * - shared/ui/UserMenu（variant="sidebar"）・shared/ui/Sidebar/SidebarCredit
 * - shared/ui/PageContainer（Container size="l"、上下 24px）・shared/ui/PageHeader（xl の h1・xs の説明・右に操作・左に戻る）
 *
 * onNavigate に渡す行き先の名前（実物の URL）:
 * - 'projects'（/accounts/:id プロジェクト一覧）/ 'usage'（…/usage）/ 'members'（…/members）/ 'billing'（…/billing クレジット）
 *   / 'models'（…/models）/ 'tokens'（…/tokens）/ 'account-settings'（…/settings）
 * - 'project'（…/projects/:pid 概要）/ 'project-usage' / 'keys' / 'playground' / 'rules' / 'byok' / 'project-members'
 *   / 'project-settings'（いずれも …/projects/:pid/<名前>）
 * - 'logout'（ログアウト。実物は認証のログアウト URL か / へ移り、アプリの外に出る）
 * - 各画面の中の行き先（'key-detail' など）は、それぞれのストーリーファイルの冒頭に書く
 * - onNavigate を渡さない（画面ごとのストーリー）ときは、行き先の画面のストーリーへ Storybook の中で移る
 *   （aiGatewayStoryRoutes）。画面が無い行き先は何もしない
 *
 * どの要素を押すとどこへ移るか（枠の中の分）:
 * | 押す要素 | 行き先 | 実物 |
 * | Sidebar のロゴ | 'projects' | Logo は / へ。/ は最初の組織の /accounts/:id へ replace する（app/page.tsx） |
 * | Sidebar の各項目 | 項目の行き先（上の一覧） | Sidebar の navItem の href |
 * | Sidebar のドキュメント・ヘルプ | 呼ばない（別タブで /docs・ヘルプセンター） | newTab |
 * | SidebarCredit の「追加」 | 'billing' | SidebarCredit の onNavigate |
 * | ユーザーメニュー「表示名を変更する」 | ダイアログ（表示名を変更） | DisplayNameDialog |
 * | ユーザーメニュー「ユーザー設定」 | 呼ばない（user.lolipop.jp へ） | href={userPageUrl} |
 * | ユーザーメニュー「組織へ招待する」 | ダイアログ（招待） | AccountMembers dialogOnly openInviteOnLoad |
 * | ユーザーメニュー「お知らせを受け取る」 | 移らない（オン・オフを切り替える） | changeAnnouncementOptIn |
 * | ユーザーメニュー「ログアウト」 | 'logout' | logout |
 * | パンくずの組織名 | 'projects' | AccountSwitcher の Link |
 * | 組織の切り替えメニューの組織 | 'projects'（選んだ組織の） | onNavigate(`/accounts/${id}`) |
 * | 組織の切り替えメニュー「組織を作成する」 | ダイアログ（組織を作成する） | AddAccountDialog |
 * | パンくずのプロジェクト名 | 'project' | ProjectSwitcher の Link |
 * | プロジェクトの切り替えメニューのプロジェクト | 'project'。APIキー・プレイグラウンドの画面では 'keys' / 'playground' | projectPathSuffix |
 * | プロジェクトの切り替えメニュー「プロジェクトを作成する」 | ダイアログ（プロジェクトを作成する） | ProjectCreationDialog |
 * | パンくずの手前のページ | 呼び出し側が渡した to | usePageTitle の breadcrumbs |
 *
 * 表せず残した違い:
 * - GAP: 600px 未満の切り替え（Sidebar を隠し、TopBar の下の「メニュー」ボタンから同じナビを Dialog で開く。
 *   TopBar にロゴとユーザーメニュー（iconOnly）が戻る）。この枠は常に 600px 以上の並びで描く
 * - GAP: 枠（.app-root・Sidebar の列・本文の面）と PageContainer の上下余白は wip-ui に部品が無く、素の div に style を当てている
 * - GAP: アイコンセットに 棒グラフ（使用状況）・鍵（APIキー・マネジメントトークン）・重なり（ルール・利用可能モデル）・
 *   ページ（ドキュメント）・建物（組織）・上下の山（切り替え）・右上の矢印（別タブ）が無い。
 *   parameters / lock / multi_pane / note / people / arrow_order / launch で代用している
 * - GAP: 実物のナビの項目は高さ 36px・文字 14px・アイコン 18px・現在地は gray[100] の地と太字。SideNavigation の見た目のまま
 * - GAP: 実物の別タブの矢印は hover したときだけ出る。ここでは常に出している
 * - GAP: 切り替えメニューの「組織を作成する」「プロジェクトを作成する」は実物では accent（強調色）の項目。MenuItem に色の口が無い
 * - GAP: ユーザーメニューの「お知らせを受け取る」は実物では右にスイッチの絵を出す。ここではオンのとき check を出す
 * - GAP: 実物は「お知らせを受け取る」を切り替えてもメニューを閉じない（shouldCloseOnSelect={false}）。wip-ui の MenuItem・MenuSection はこの prop を受けない
 * - GAP: ユーザーメニューのアバターは実物では丸い地の上の人のアイコン。Icon だけを置いている
 * - GAP: 本文の面の表示時のフェードイン（content-fade-in 300ms）は無い
 * - GAP: Sidebar の下のユーザーメニューのボタンは、実物は幅いっぱいで中身が左寄せ。Button width="full" は中身が中央に寄る
 * - パンくずは実物も手組み（素の ol / li ＋ CSS module）なので、同じく素の要素に style を当てて再現している。
 *   GAP: hover（gray[900]・下線）、切り替えボタンの 24×28px、AppBar の透明な地は出せない（TopBar の節のコメントを参照）
 * - GAP: 実物の PageHeader の h1 は margin 0。Typography の h1 には UA の margin が残り、見出しの上下が実物より開く
 * - ダイアログの送信中（Loader・保存中…）と失敗の Callout、作成後の Snackbar は入れていない。作成・保存を押すと閉じる
 */

// ─── データ（値はダミー）───

export const accountName = '開発チーム'
const otherAccounts = ['個人の組織']
export const viewerName = '山田 太郎'

export const projects = ['production', 'staging', 'デプロイ用', '社内チャットbot']

/** SidebarCredit の残高（formatMicroJpy） */
const creditBalance = '￥12,345.6789'

// ─── ナビの項目（Sidebar の createProjectNavItems・createAccountNavItems・createSupportNavItems）───

export type AiGatewayDestination =
  | 'projects'
  | 'usage'
  | 'members'
  | 'billing'
  | 'models'
  | 'tokens'
  | 'account-settings'
  | 'project'
  | 'project-usage'
  | 'keys'
  | 'playground'
  | 'rules'
  | 'byok'
  | 'project-members'
  | 'project-settings'
  | 'logout'

// Storybook の 2 つのまとまり。「現状」は実物の構造、「アップデート」は面の載せ方を変えた版（下の「面の載せ方」）
const AI_GATEWAY_CURRENT = 'Templates/AiGateway Current'
const AI_GATEWAY_UPDATE = 'Templates/AiGateway Update'
// いま描いているストーリーのまとまり。withAiGatewaySurface が描画のたびに入れる。画面の中のリンクは同じまとまりの画面へ移る
let AI_GATEWAY = AI_GATEWAY_CURRENT

/**
 * 行き先 → その画面のストーリー（title と export 名）。表に無い行き先は、テンプレートに画面が無い。
 * AiGatewayApp も、この表にある行き先の画面に切り替える（画面の描き方は AiGatewayApp の screens）
 */
const aiGatewayStoryRoutesFor = (group: string) =>
  ({
    usage: { title: `${group}/Usage`, story: 'Default' },
    'project-usage': { title: `${group}/Usage`, story: 'ProjectUsageStory' },
    members: { title: `${group}/Members`, story: 'Default' },
    billing: { title: `${group}/Billing`, story: 'Default' },
    'card-challenge-return': { title: `${group}/Billing`, story: 'CardChallengeReturn' },
    keys: { title: `${group}/ApiKeys`, story: 'Default' },
    'key-detail': { title: `${group}/ApiKeys`, story: 'KeyDetailPage' },
    'key-limits': { title: `${group}/ApiKeys`, story: 'Limits' },
    'key-models': { title: `${group}/ApiKeys`, story: 'Models' },
    'key-guardrails': { title: `${group}/ApiKeys`, story: 'Guardrails' },
  }) satisfies Record<string, StoryRoute>

/** 「現状」のまとまりの、行き先 → ストーリー */
export const aiGatewayStoryRoutes = aiGatewayStoryRoutesFor(AI_GATEWAY_CURRENT)

export type AiGatewayScreen = keyof typeof aiGatewayStoryRoutes

/**
 * onNavigate を渡さない（AiGatewayApp の外で画面ごとのストーリーを開いた）ときの既定。
 * 行き先の画面のストーリーへ Storybook の中で移る。画面が無い行き先は何もしない
 */
export const navigateToAiGatewayStory = (to: string) => {
  const routes = aiGatewayStoryRoutesFor(AI_GATEWAY)
  openStory(to in routes ? routes[to as AiGatewayScreen] : undefined)
}

type NavItem = { to: AiGatewayDestination; label: string; icon: IconName }

const projectNavItems: NavItem[] = [
  { to: 'project', label: '概要', icon: 'folder' },
  { to: 'project-usage', label: '使用状況', icon: 'parameters' },
  { to: 'keys', label: 'APIキー', icon: 'lock' },
  { to: 'playground', label: 'プレイグラウンド', icon: 'balloon' },
  { to: 'rules', label: 'ルール', icon: 'multi_pane' },
  { to: 'byok', label: 'BYOK', icon: 'lock' },
  { to: 'project-members', label: 'メンバー', icon: 'person' },
  // プロジェクトを管理できるロール（canManageProjectNavigation）のときだけ出る
  { to: 'project-settings', label: 'プロジェクト設定', icon: 'gear' },
]

const accountNavItems: NavItem[] = [
  { to: 'projects', label: 'プロジェクト一覧', icon: 'folder' },
  { to: 'usage', label: '使用状況', icon: 'parameters' },
  { to: 'members', label: 'メンバー', icon: 'person' },
]

// クレジットは支払いを管理できる人（canViewBilling）、マネジメントトークンはロールとメンバーを管理できる人だけに出る。
// 見ている人はオーナーなので、すべて出す
const accountBottomNavItems: NavItem[] = [
  { to: 'billing', label: 'クレジット', icon: 'bill' },
  { to: 'models', label: '利用可能モデル', icon: 'multi_pane' },
  { to: 'tokens', label: 'マネジメントトークン', icon: 'lock' },
  { to: 'account-settings', label: '組織設定', icon: 'gear' },
]

const supportNavItems: { label: string; href: string; icon: IconName }[] = [
  { label: 'ドキュメント', href: '/docs', icon: 'note' },
  { label: 'ヘルプ', href: 'https://support.ai-gateway.lolipop.jp/', icon: 'question_on_circle' },
]

// ─── 枠の寸法（globals.css・Sidebar/styles.module.css）。wip-ui に枠の部品が無いので素の div に当てる ───

const rootStyle: CSSProperties = {
  display: 'flex',
  height: '100dvh',
  overflow: 'hidden',
  // 地の色は wip-ui のページの地（lolipop では brown 50）に任せる。実物は lolipopColors.gray[50]（#f2f3f7）
}
const sidebarStyle: CSSProperties = {
  width: 264,
  flexShrink: 0,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
}
const logoRowStyle: CSSProperties = {
  display: 'flex',
  minHeight: 56,
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
}
const navigationStyle: CSSProperties = {
  flex: 1,
  minHeight: 0,
  overflow: 'auto',
  display: 'flex',
  flexDirection: 'column',
  padding: '8px 8px 0',
}
const supportStyle: CSSProperties = { marginTop: 'auto', paddingTop: 8, paddingBottom: 4 }
const footerStyle: CSSProperties = { flexShrink: 0, padding: 8 }
const bodyStyle: CSSProperties = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  minWidth: 0,
}
const mainStyle: CSSProperties = {
  flex: 1,
  minHeight: 0,
  minWidth: 0,
  overflow: 'auto',
  scrollbarGutter: 'stable',
  borderTop: '1px solid #c4c9d8', // lolipopColors.gray[200]
  borderLeft: '1px solid #c4c9d8',
  borderTopLeftRadius: 12,
}

// ─── 面の載せ方 ───
// 「現状」は実物の構造。サイドバー（ロゴ付き）が左に立ち、その右にヘッダーと本文。本文の面が白で、カードは枠線の Paper。
// 「アップデート」は決めた形（2026-12-02）。ヘッダーが画面の幅いっぱいで上に乗り、その下にサイドバーと本文が横に並ぶ。
// サイドバーもヘッダーも本文の面も、ページの地（lolipop では brown 50）のままで色を付けない。白いのはカード（Paper）だけ。
// 見出しもセクションも地の上に直接置き、セクションを Paper に載せない。
// ヘッダーの下とサイドバーの右に brown 100 の 1px の罫線を引いて骨組みにする（本文の角丸と上の罫線は無し）。
export type AiGatewaySurface = 'current' | 'update'

const SurfaceContext = createContext<AiGatewaySurface>('current')

/** App のストーリーから、面の載せ方を全画面に配る */
export const AiGatewaySurfaceProvider = SurfaceContext.Provider

/**
 * ストーリーの decorator。面の載せ方を配り、画面の中のリンクの行き先を同じまとまり（現状 / アップデート）にする
 */
export const withAiGatewaySurface = (surface: AiGatewaySurface) => (Story: () => ReactNode) => {
  AI_GATEWAY = surface === 'current' ? AI_GATEWAY_CURRENT : AI_GATEWAY_UPDATE
  return <SurfaceContext.Provider value={surface}>{Story()}</SurfaceContext.Provider>
}

// アップデートの骨組みの罫線。仕切りの既定 border mid_emphasis = brown 200 #cfc4c2（lolipop）。Paper の枠や Divider と同じ色。
// GAP: トークンの罫線（border low_emphasis）が neutral 100 になれば、同じ色をトークンから取れる
const frameLineBrown = '1px solid #cfc4c2'

// アップデートの枠。ヘッダーが上に乗るので、ルートは縦に積む
const rootColumnStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  height: '100dvh',
  overflow: 'hidden',
}
// アップデートのヘッダーの列割り。本文と同じく「サイドバー 264px ＋ 残り」に分け、残りの列に本文と同じ Container を置く。
// こうするとパンくずの頭が本文の左端（Container の余白の内側）にそろい、画面幅が変わっても追従する。
// AppBar の中身（._content）は左右 16px の余白を持つので、その分を打ち消して列を画面の端から数える
const headerGridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '264px minmax(0, 1fr)',
  alignItems: 'center',
  width: 'calc(100% + 32px)',
  margin: '0 -16px',
}
// ロゴの列。サイドバーのロゴと同じく左 16px から置く
const logoCellStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  paddingLeft: 16,
}
// アップデートの本文。ページの地のままで、角丸と上の罫線は持たず、サイドバーとの境の罫線だけ
const mainUpdateStyle: CSSProperties = {
  flex: 1,
  minHeight: 0,
  minWidth: 0,
  overflow: 'auto',
  scrollbarGutter: 'stable',
  borderLeft: frameLineBrown,
}

// 現状は実物と同じく本文の面が白で、罫線あり
const mainCurrentStyle: CSSProperties = { ...mainStyle, background: '#fff' }
// 本文の余白。上下 24px。左右は Container の余白（1200px 以上で 24px）に任せる
const pageSectionStyle: CSSProperties = { paddingTop: 24, paddingBottom: 24 }
const headerCrumbsCellStyle: CSSProperties = { minWidth: 0 }

// ─── 枠から開くダイアログ ───

/**
 * shared/ui/FormDialog。見出し・（失敗の Callout）・本文・キャンセル（transparent）と送信（neutral）。
 * DisplayNameDialog も同じ並びで、送信が「保存する」
 */
const FormDialog = ({
  isOpen,
  title,
  submitLabel,
  submitDisabled,
  onClose,
  children,
}: {
  isOpen: boolean
  title: string
  submitLabel: string
  submitDisabled: boolean
  onClose: () => void
  children: ReactNode
}) => (
  <Dialog isOpen={isOpen} onOpenChange={(open) => !open && onClose()}>
    <DialogHeader>
      <DialogTitle>{title}</DialogTitle>
    </DialogHeader>
    {children}
    <DialogFooter>
      <Button appearance="transparent" color="neutral" onPress={onClose}>
        キャンセル
      </Button>
      <Button color="neutral" isDisabled={submitDisabled} onPress={onClose}>
        {submitLabel}
      </Button>
    </DialogFooter>
  </Dialog>
)

/** features/UserSettings の DisplayNameDialog。開くと今の表示名が入っている */
const DisplayNameDialog = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [name, setName] = useState(viewerName)
  const tooLong = name.trim().length > 100
  return (
    <FormDialog
      isOpen={isOpen}
      title="表示名を変更"
      submitLabel="保存する"
      submitDisabled={name.trim().length === 0 || tooLong}
      onClose={onClose}
    >
      <TextField
        label="表示名"
        value={name}
        onChange={setName}
        width="full"
        isRequired
        isInvalid={tooLong}
        caption={tooLong ? '表示名は100文字以内で入力してください。' : undefined}
      />
    </FormDialog>
  )
}

/** features/AddAccountDialog */
const AddAccountDialog = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [name, setName] = useState('')
  const tooLong = name.length > 100
  return (
    <FormDialog
      isOpen={isOpen}
      title="組織を作成する"
      submitLabel="組織を作成する"
      submitDisabled={name.trim().length === 0 || tooLong}
      onClose={onClose}
    >
      <TextField
        label="組織名"
        value={name}
        onChange={setName}
        width="full"
        isRequired
        autoFocus
        isInvalid={tooLong}
        caption={tooLong ? '100文字以内で入力してください。' : undefined}
      />
    </FormDialog>
  )
}

/** shared/ui/ProjectSwitcher/ProjectCreationDialog */
const ProjectCreationDialog = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [name, setName] = useState('')
  return (
    <FormDialog
      isOpen={isOpen}
      title="プロジェクトを作成する"
      submitLabel="作成する"
      submitDisabled={name.trim().length === 0}
      onClose={onClose}
    >
      <TextField
        label="プロジェクト名"
        value={name}
        onChange={setName}
        width="full"
        isRequired
        autoFocus
      />
    </FormDialog>
  )
}

// ─── Sidebar ───

type Navigate = ((to: string) => void) | undefined

/** Sidebar の navItem を SideNavigationItem にする。押すと href へは移らず onNavigate を呼ぶ（TemplateRouter） */
const navItemsOf = (
  items: NavItem[],
  current: AiGatewayDestination | undefined,
  onNavigate: Navigate
) =>
  items.map((item) => (
    <SideNavigationItem
      key={item.to}
      href="#"
      onPress={() => onNavigate?.(item.to)}
      isCurrent={item.to === current}
      leading={<Icon name={item.icon} />}
    >
      {item.label}
    </SideNavigationItem>
  ))

const NavList = ({
  label,
  items,
  current,
  onNavigate,
}: {
  label: string
  items: NavItem[]
  current?: AiGatewayDestination
  onNavigate: Navigate
}) => <SideNavigation aria-label={label}>{navItemsOf(items, current, onNavigate)}</SideNavigation>

/** shared/ui/Sidebar/SidebarCredit。枠線の面の左に「クレジット」と残高、右下に「追加」 */
const SidebarCredit = ({ onNavigate }: { onNavigate: Navigate }) => (
  <section aria-label="クレジット残高">
    <Paper outlined padding="s">
      <Stack flexDirection="row" gap="xs" alignItems="flex-end" justifyContent="space-between">
        {/* .creditBody は縦積みで間 0。Stack は gap 0 を持たないので素の div で 2 行を積む */}
        <div>
          <Typography component="div" size="xs" color="medium_emphasis" fontWeight="bold">
            クレジット
          </Typography>
          <Typography component="div" size="m" fontWeight="bold">
            {creditBalance}
          </Typography>
        </div>
        <Button
          appearance="outlined"
          color="neutral"
          size="s"
          aria-label="クレジットを追加する"
          onPress={() => onNavigate?.('billing')}
        >
          追加
        </Button>
      </Stack>
    </Paper>
  </section>
)

const userPageUrl = 'https://user.lolipop.jp/?mode=dashboard&exec=account&return_to=ai_gateway'

/** shared/ui/UserMenu（variant="sidebar"）。上に開き、幅はトリガーに合わせる */
const UserMenu = ({ onNavigate }: { onNavigate: Navigate }) => {
  const [nameOpen, setNameOpen] = useState(false)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [announcement, setAnnouncement] = useState(true)
  return (
    <>
      <MenuTrigger>
        <Button
          color="neutral"
          appearance="transparent"
          size="s"
          width="full"
          leading={<Icon name="person" />}
          trailing={<Icon name="arrow_order" />}
          aria-label={`ユーザーメニュー。${viewerName}でログイン中です`}
        >
          {viewerName}
        </Button>
        <Menu aria-label="ユーザー" placement="top start">
          <MenuSection title={viewerName}>
            <MenuItem leading={<Icon name="pencil" />} onAction={() => setNameOpen(true)}>
              表示名を変更する
            </MenuItem>
            <MenuItem leading={<Icon name="gear" />} href={userPageUrl}>
              ユーザー設定
            </MenuItem>
            <MenuItem leading={<Icon name="person_plus" />} onAction={() => setInviteOpen(true)}>
              組織へ招待する
            </MenuItem>
          </MenuSection>
          <MenuSection title="メール">
            <MenuItem
              leading={<Icon name="mail" />}
              trailing={announcement ? <Icon name="check" /> : undefined}
              onAction={() => setAnnouncement((on) => !on)}
            >
              お知らせを受け取る
            </MenuItem>
          </MenuSection>
          <MenuDivider />
          <MenuItem leading={<Icon name="out" />} onAction={() => onNavigate?.('logout')}>
            ログアウト
          </MenuItem>
        </Menu>
      </MenuTrigger>
      <DisplayNameDialog isOpen={nameOpen} onClose={() => setNameOpen(false)} />
      <InviteDialog isOpen={inviteOpen} onClose={() => setInviteOpen(false)} />
    </>
  )
}

/** shared/ui/Logo。ホームへのリンク */
const LogoLink = ({ onNavigate }: { onNavigate: Navigate }) => (
  <a
    href="/"
    aria-label="ホームへ移動する"
    style={{ display: 'flex', flexShrink: 0 }}
    onClick={(event) => {
      event.preventDefault()
      onNavigate?.('projects')
    }}
  >
    <img src={logo} alt="ロリポップ！AIゲートウェイ" width={226} height={24} />
  </a>
)

const Sidebar = ({
  scope,
  current,
  onNavigate,
}: {
  scope: 'account' | 'project'
  current?: AiGatewayDestination
  onNavigate: Navigate
}) => {
  const surface = useContext(SurfaceContext)
  return (
    <aside style={sidebarStyle} aria-label="メインナビゲーション">
      {/* 現状はロゴがサイドバーの上。アップデートではヘッダーが上に乗るので、ロゴはヘッダー（TopBar）に移る */}
      {surface === 'current' && (
        <div style={logoRowStyle}>
          <LogoLink onNavigate={onNavigate} />
        </div>
      )}
      <div style={navigationStyle}>
        {scope === 'project' ? (
          <NavList
            label="プロジェクト内ナビゲーション"
            items={projectNavItems}
            current={current}
            onNavigate={onNavigate}
          />
        ) : (
          // 組織の項目のあとに「管理」の見出しの項目（Sidebar の NavigationContent）。1 つの nav の中で SideNavigationSection に分ける。
          // 実物の見出し（.sectionTitle）は xs・gray[600]・太字で、左右 20px・下 4px の余白で項目の文字の頭に揃う。
          // GAP: SideNavigationSection の見出しは左右 s（12px）・上下 xs（8px）の余白で、前の項目との間は s（12px）
          <SideNavigation aria-label="組織ナビゲーション">
            {navItemsOf(accountNavItems, current, onNavigate)}
            <SideNavigationSection title="管理">
              {navItemsOf(accountBottomNavItems, current, onNavigate)}
            </SideNavigationSection>
          </SideNavigation>
        )}
        <div style={supportStyle}>
          <SideNavigation aria-label="サポートナビゲーション">
            {supportNavItems.map((item) => (
              <SideNavigationItem
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                leading={<Icon name={item.icon} />}
              >
                {item.label}
              </SideNavigationItem>
            ))}
          </SideNavigation>
        </div>
      </div>
      {/* 前払いで、支払いを管理できる人だけに出る */}
      <div style={footerStyle}>
        <SidebarCredit onNavigate={onNavigate} />
      </div>
      <Divider />
      <div style={footerStyle}>
        <UserMenu onNavigate={onNavigate} />
      </div>
    </aside>
  )
}

// ─── TopBar（shared/ui/TopBar・ProjectSwitcher）───
// 実物のパンくずは wip-ui の Breadcrumbs ではなく、素の ol / li と next/link に CSS module を当てた手組み。
// ここも同じく素の要素で組む（Breadcrumbs に置き換えない）。
// GAP: hover（gray[900]・下線）と focus の輪（orange[500]）は inline style では出せない
// GAP: 切り替えボタンは実物が Button に className で 24×28px・角丸 6px・gray[600]、hover で gray[100] の地にしている。
//      wip-ui の Button に className は当てないので、size="s" の iconOnly（32px）のまま
// GAP: AppBar の地は実物が className で透明（ページの地が見える）にしている。lolipop の AppBar は appearance="transparent" でも
//      地が白のままなので、ここでは白い帯になる

export type Crumb = { label: string; to?: string }

const breadcrumbListStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  minWidth: 0,
  margin: 0,
  padding: 0,
  listStyle: 'none',
  fontSize: 14,
  lineHeight: '20px',
}
const breadcrumbItemStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  minWidth: 0,
}
// .scopeLink：アイコンと組織名を 1 つのリンクに入れる
const scopeLinkStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  minWidth: 0,
  maxWidth: 'min(240px, 32vw)',
  marginLeft: -4,
  padding: 4,
  borderRadius: 4,
  color: '#535c78', // lolipopColors.gray[600]
  fontWeight: 500,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
}
// .projectLink
const projectLinkStyle: CSSProperties = {
  padding: '4px 2px',
  borderRadius: 4,
  color: '#535c78',
  fontWeight: 500,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
}
// .breadcrumbLink（途中の画面）
const breadcrumbLinkStyle: CSSProperties = {
  color: '#535c78',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
}
// .breadcrumbSeparator
const separatorStyle: CSSProperties = { flexShrink: 0, color: '#6c7798' } // lolipopColors.gray[500]
// .breadcrumbTitle（現在のページ）
const breadcrumbTitleStyle: CSSProperties = {
  color: '#10131c', // lolipopColors.gray[900]
  fontWeight: 500,
  whiteSpace: 'nowrap',
}

const Separator = () => (
  <span aria-hidden="true" style={separatorStyle}>
    /
  </span>
)

/** 押すと href へは移らず onPress を呼ぶ、素の a */
const CrumbAnchor = ({
  href,
  style,
  onPress,
  children,
}: {
  href: string
  style: CSSProperties
  onPress: () => void
  children: ReactNode
}) => (
  <a
    href={href}
    style={style}
    onClick={(event) => {
      event.preventDefault()
      onPress()
    }}
  >
    {children}
  </a>
)

/** TopBar の AccountSwitcher。組織名のリンク（アイコン入り）と、組織を切り替えるメニュー */
const AccountSwitcher = ({ onNavigate }: { onNavigate: Navigate }) => {
  const [createOpen, setCreateOpen] = useState(false)
  return (
    <>
      <span style={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
        <CrumbAnchor
          href="/accounts/1"
          style={scopeLinkStyle}
          onPress={() => onNavigate?.('projects')}
        >
          {/* GAP: 実物は BuildingIcon（16px）。wip-ui に建物のアイコンが無いので people */}
          <Icon name="people" size="s" aria-hidden="true" />
          <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {accountName}
          </span>
        </CrumbAnchor>
        <MenuTrigger>
          <Button
            iconOnly
            color="neutral"
            appearance="transparent"
            size="s"
            aria-label={`組織を切り替える。現在は${accountName}です`}
          >
            {/* GAP: 実物は UnfoldMoreIcon（16px） */}
            <Icon name="arrow_order" size="s" />
          </Button>
          <Menu aria-label="組織の切り替え" placement="bottom start">
            <MenuSection title="組織">
              {[accountName, ...otherAccounts].map((name) => (
                <MenuItem
                  key={name}
                  leading={<Icon name="people" size="s" />}
                  trailing={name === accountName ? <Icon name="check" /> : undefined}
                  onAction={() => onNavigate?.('projects')}
                >
                  {name}
                </MenuItem>
              ))}
              {/* GAP: 実物は accent の項目 */}
              <MenuItem leading={<Icon name="plus" />} onAction={() => setCreateOpen(true)}>
                組織を作成する
              </MenuItem>
            </MenuSection>
          </Menu>
        </MenuTrigger>
      </span>
      <AddAccountDialog isOpen={createOpen} onClose={() => setCreateOpen(false)} />
    </>
  )
}

/** shared/ui/ProjectSwitcher */
const ProjectSwitcher = ({
  project,
  current,
  onNavigate,
}: {
  project: string
  current?: AiGatewayDestination
  onNavigate: Navigate
}) => {
  // projectPathSuffix: APIキー・プレイグラウンドの画面では、切り替え先でも同じ画面を開く
  const to: AiGatewayDestination =
    current === 'keys' || current === 'playground' ? current : 'project'
  const [createOpen, setCreateOpen] = useState(false)
  return (
    <>
      <span style={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
        <CrumbAnchor
          href="/accounts/1/projects/1"
          style={projectLinkStyle}
          onPress={() => onNavigate?.('project')}
        >
          {project}
        </CrumbAnchor>
        <MenuTrigger>
          <Button
            iconOnly
            color="neutral"
            appearance="transparent"
            size="s"
            aria-label={`プロジェクトを切り替える。現在は${project}です`}
          >
            <Icon name="arrow_order" size="s" />
          </Button>
          <Menu aria-label="プロジェクトの切り替え" placement="bottom start">
            <MenuSection title="プロジェクト">
              {projects.map((name) => (
                <MenuItem key={name} onAction={() => onNavigate?.(to)}>
                  {name}
                </MenuItem>
              ))}
            </MenuSection>
            {/* GAP: 実物は accent の項目 */}
            <MenuItem leading={<Icon name="plus" size="s" />} onAction={() => setCreateOpen(true)}>
              プロジェクトを作成する
            </MenuItem>
          </Menu>
        </MenuTrigger>
      </span>
      <ProjectCreationDialog isOpen={createOpen} onClose={() => setCreateOpen(false)} />
    </>
  )
}

const TopBar = ({
  project,
  breadcrumbs,
  title,
  current,
  onNavigate,
}: {
  project?: string
  breadcrumbs: Crumb[]
  title?: string
  current?: AiGatewayDestination
  onNavigate: Navigate
}) => {
  const surface = useContext(SurfaceContext)
  const crumbs = (
    <nav aria-label="パンくず" style={{ minWidth: 0 }}>
      <ol style={breadcrumbListStyle}>
        <li style={breadcrumbItemStyle}>
          <AccountSwitcher onNavigate={onNavigate} />
          <Separator />
        </li>
        {project && (
          <li style={breadcrumbItemStyle}>
            <ProjectSwitcher project={project} current={current} onNavigate={onNavigate} />
            <Separator />
          </li>
        )}
        {breadcrumbs.map((item) => (
          <li key={item.label} style={breadcrumbItemStyle}>
            <CrumbAnchor
              href={`#${item.to ?? ''}`}
              style={breadcrumbLinkStyle}
              onPress={() => item.to && onNavigate?.(item.to)}
            >
              {item.label}
            </CrumbAnchor>
            <Separator />
          </li>
        ))}
        {title !== undefined && (
          <li style={{ flexShrink: 0 }}>
            <span aria-current="page" style={breadcrumbTitleStyle}>
              {title}
            </span>
          </li>
        )}
      </ol>
    </nav>
  )
  // 現状は実物の構造。サイドバーの右に乗るヘッダーで、パンくずだけを置く
  if (surface === 'current') {
    return (
      <div>
        <AppBar appearance="transparent" position="relative">
          <AppBarLeading>{crumbs}</AppBarLeading>
        </AppBar>
      </div>
    )
  }
  // アップデートではヘッダーが画面の幅いっぱいで上に乗る。ロゴとパンくずを本文と同じ列割りに置き、下に骨組みの罫線を引く。
  // AppBar は transparent なので、ページの地がそのまま見える
  return (
    <div style={{ borderBottom: frameLineBrown, flexShrink: 0 }}>
      <AppBar appearance="transparent" position="relative">
        <div style={headerGridStyle}>
          <div style={logoCellStyle}>
            <LogoLink onNavigate={onNavigate} />
          </div>
          <div style={headerCrumbsCellStyle}>
            <Container size="l">{crumbs}</Container>
          </div>
        </div>
      </AppBar>
    </div>
  )
}

// ─── 枠 ───

/**
 * 顧客コンソールの枠。project を渡すとプロジェクトの画面（Sidebar はプロジェクトの項目、パンくずにプロジェクトの切り替え）
 * になり、渡さなければ組織の画面になる。
 */
export const AiGatewayShell = ({
  current,
  project,
  breadcrumbs = [],
  title,
  onNavigate = navigateToAiGatewayStory,
  children,
}: {
  /** Sidebar で現在地にする項目 */
  current?: AiGatewayDestination
  /** プロジェクトの画面のときの、開いているプロジェクト */
  project?: string
  /** パンくずの、切り替えメニューより後ろで現在のページより手前（usePageTitle の breadcrumbs） */
  breadcrumbs?: Crumb[]
  /** パンくずの末尾に出す現在のページ名（usePageTitle の title） */
  title?: string
  /** サイドナビ・パンくず・メニューの項目を押したとき。省略すると行き先の画面のストーリーへ移る */
  onNavigate?: (to: string) => void
  children: ReactNode
}) => {
  const surface = useContext(SurfaceContext)
  const topBar = (
    <TopBar
      project={project}
      breadcrumbs={breadcrumbs}
      title={title}
      current={current}
      onNavigate={onNavigate}
    />
  )
  const sidebar = (
    <Sidebar scope={project ? 'project' : 'account'} current={current} onNavigate={onNavigate} />
  )
  // 現状は実物の構造。サイドバー（ロゴ付き）が左に立ち、その右にヘッダーと本文が縦に並ぶ
  if (surface === 'current') {
    return (
      <TemplateRouter>
        <div style={rootStyle}>
          {sidebar}
          <div style={bodyStyle}>
            {topBar}
            <main style={mainCurrentStyle} aria-labelledby="page-title">
              {children}
            </main>
          </div>
        </div>
      </TemplateRouter>
    )
  }
  // アップデートはヘッダーが画面の幅いっぱいで上に乗り、その下にサイドバーと本文が横に並ぶ。本文の角丸と上の罫線は無し
  return (
    <TemplateRouter>
      <div style={rootColumnStyle}>
        {topBar}
        <div style={rootStyle}>
          {sidebar}
          <main style={mainUpdateStyle} aria-labelledby="page-title">
            {children}
          </main>
        </div>
      </div>
    </TemplateRouter>
  )
}

// ─── 本文の部品 ───

/** shared/ui/PageContainer。Container size="l"（1200px）、上下 24px。見出しと本文の間は PageHeader の margin-bottom 24px */
export const PageContainer = ({ children }: { children: ReactNode }) => (
  <div style={pageSectionStyle}>
    <Container size="l">
      <Stack gap="l">{children}</Stack>
    </Container>
  </div>
)

/**
 * shared/ui/PageHeader。見出し行の左に（あれば）戻るボタンと h1（xl・太字）、右端に操作。その下に xs の説明。
 * 見出しは .app-main の aria-labelledby から指される（id="page-title"）
 */
export const PageHeader = ({
  title,
  description,
  actions,
  back,
  leading,
}: {
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
  back?: { label: string; onPress?: () => void }
  leading?: ReactNode
}) => {
  // アップデートでは、ページの見出し（h1）をセクションの見出し（h2・xl）より 1 段大きい xxl にして階層を付ける。現状は実物と同じ xl
  const surface = useContext(SurfaceContext)
  const titleSize = surface === 'current' ? 'xl' : 'xxl'
  return (
    <Stack gap="xxs">
      <Stack flexDirection="row" gap="m" alignItems="center" justifyContent="space-between">
        <Stack flexDirection="row" gap="xs" alignItems="center">
          {back && (
            <LinkButton
              iconOnly
              appearance="transparent"
              color="neutral"
              size="s"
              href="#"
              aria-label={back.label}
              onPress={back.onPress}
            >
              <Icon name="chevron_left" size="s" />
            </LinkButton>
          )}
          {leading}
          <Typography id="page-title" component="h1" size={titleSize} fontWeight="bold">
            {title}
          </Typography>
        </Stack>
        {actions !== undefined && (
          <Stack flexDirection="row" gap="xs" alignItems="center">
            {actions}
          </Stack>
        )}
      </Stack>
      {description !== undefined && (
        // 実物は <p> の margin を 0 にしている。Typography の <p> は UA の margin が残るので div にする
        <Typography component="div" size="xs" color="medium_emphasis">
          {description}
        </Typography>
      )}
    </Stack>
  )
}
