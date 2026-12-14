---
summary: 一覧に並ぶ 1 件を表す、押して遷移や選択ができる面
category: Surfaces
---

# Card

同じ種類のオブジェクトが複数並ぶ一覧で、1 件のオブジェクトを表す押せる面のコンポーネントです。
面の見た目（枠線・影・角丸）は Paper と同じで、中身の全体が 1 つのリンクまたはボタンになります。
素の `<a>` や `<button>` で箱を囲み、hover やフォーカスの見た目を自分で書く代わりに使います。
押さない面には Paper を使ってください。

## 基本の使い方

```tsx
import { Card, Stack, Typography } from 'wip-ui'

<Card href="/projects/prod-gateway">
  <Stack gap="s">
    <Typography component="span" size="l" fontWeight="bold">prod-gateway</Typography>
    <Typography component="span" size="s" color="medium_emphasis">メンバー 1 ・ キー 2</Typography>
  </Stack>
</Card>
```

## 使う場面

- 同じ種類のものが複数並び、1 件を押すと次の画面へ進む一覧
- 複数の候補を見比べて、1 つを押して選ぶ一覧

## 使い方

### 面の見た目

- Card 自身は幅を持たない。並べ方と幅は Grid や Stack など親で決める
- 中身の間隔は持たない。複数の要素を並べるときは Stack などで間隔を決める
- padding は面の余白を変える。段は Paper の padding と同じで、既定は l。狭い幅に多くの件数を並べて見比べる一覧では m、1 件ずつに目を留めてほしい一覧では xl にする
- [should] 同じ一覧に並べる Card は同じ padding にする
- [should] Paper の中に Card を置く場合は outlined にする。同じ白い面が重なるため、影だけでは境界が見えない

### 押す動き

- href があればリンク、なければボタンになる。面のどこを押しても同じ 1 つの操作が起きる
- [must] Card の中に Button やリンクなど押せる要素を置かない。中身の全体が 1 つのリンクまたはボタンになるため、押せるものの中に押せるものが入る。Card に対する別の操作は、Card の外に兄弟として置く
- hover と押下は、面の高さ（影）を変えずに、面の上に色を重ねて示す
- 選んだ状態（選択中の見た目）は持たない。押した瞬間に次へ進む選び方に使い、選んだままにして別の操作で確定する一覧には Radio や Checkbox を使う

## アクセシビリティ

- Card は、href があれば `<a>`、なければ `<button>` として読み上げられる。名前は中の文字全体になるため、長い説明を入れると読み上げも長くなる
- [must] Card の中で対象の名前を最初に書く。読み上げの名前が対象の名前から始まるようにするため
- [must] Card に重ねる Button には、どの Card の操作かが分かる aria-label を付ける（例：「prod-gateway のその他の操作」）。一覧では同じボタンが並ぶため
- [must] 一覧に並べる Card は `<li>` に入れ、親の `<ul>` に aria-label で一覧の名前を付ける（例：「プロジェクト一覧」）

## 実装

- [must] href か onPress のどちらかを渡す。どちらも渡さない面は Card ではなく Paper を使う
- [should] 一覧の見出しの階層を崩さないよう、Card の中では見出し要素（h1〜h6）を使わない。対象の名前は Typography の component="span" で太字にする

例：右上にメニューを重ねる

```tsx
<ul aria-label="プロジェクト一覧">
  <li className="project-item">
    <Card href="/projects/prod-gateway">
      <Stack gap="s">
        <Typography component="span" size="l" fontWeight="bold">prod-gateway</Typography>
        <Typography component="span" size="s" color="medium_emphasis">メンバー 1 ・ キー 2</Typography>
      </Stack>
    </Card>
    <Button className="project-item-menu" iconOnly appearance="transparent" color="neutral" size="s" aria-label="prod-gateway のその他の操作">
      <Icon name="ellipsis_vertical" />
    </Button>
  </li>
</ul>
```

```scss
.project-item { position: relative; }
.project-item-menu { position: absolute; top: 0.5rem; right: 0.5rem; }
```
