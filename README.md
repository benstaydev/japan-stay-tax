# japan-stay-tax

> Japan accommodation tax (宿泊税) calculator for Tokyo, Osaka, Kyoto, Niseko & 50+ municipalities

Calculate Japan's accommodation tax for any municipality. Zero dependencies. Fully typed. Bilingual (EN/JA).

日本の宿泊税を自治体ごとに計算できるTypeScript/JavaScriptライブラリ。依存関係ゼロ、完全型付き、日英バイリンガル対応。

---

Japan's accommodation tax varies by municipality — Tokyo, Osaka, Kyoto, and 50+ other jurisdictions each have different rates, tiers, and rules. This package provides a single, accurate, programmatic source for all of them.

Built for PMS developers, channel managers, booking engines, and accommodation operators who need to calculate 宿泊税 correctly across Japan.

日本の宿泊税は自治体ごとに税率・段階・ルールが異なります。東京、大阪、京都をはじめ50以上の自治体に対応。PMS開発者、チャネルマネージャー、予約エンジン、宿泊事業者向けに、正確な宿泊税データを一元的に提供します。

> ⚠️ **Not tax or legal advice.** This library is a computational aid. Rates change and the data may contain errors — always verify against the relevant municipality's official source before you rely on a figure to collect, remit, or report tax. See the [Disclaimer](#disclaimer--免責事項) below.
>
> ⚠️ **税務・法務上の助言ではありません。** 本ライブラリは計算補助ツールです。税率は改定され、データに誤りが含まれる可能性があります。税の徴収・納付・申告に用いる前に、必ず各自治体の公式情報でご確認ください。詳細は下記の[免責事項](#disclaimer--免責事項)をご覧ください。

## Install / インストール

```bash
npm install japan-stay-tax
```

正規の配布元は npm の [`japan-stay-tax`](https://www.npmjs.com/package/japan-stay-tax)
（発行者: benstaydev）と、下記の正規リポジトリのみです。
The only official distribution channels are the npm package
[`japan-stay-tax`](https://www.npmjs.com/package/japan-stay-tax) (published by benstaydev)
and the canonical repository below.

## ⚠️ 偽リポジトリにご注意ください / Beware of impersonating repositories

**正規のリポジトリは https://github.com/benstaydev/japan-stay-tax だけです。**

本ライブラリは **TypeScript / JavaScript のライブラリ**です。したがって:

- **インストーラも Windows 実行ファイル (.exe) も配布していません**
- **リリース zip も配布していません**
- 「Download for Windows」「.exe をダブルクリック」などと書かれた複製は**当プロジェクトのものではありません**

同名のリポジトリが検索上位に出ることがありますが、実行ファイルのダウンロードを促すものは
**マルウェアの疑いがあります。ダウンロード・実行しないでください。**

**The only canonical repository is https://github.com/benstaydev/japan-stay-tax.**
This is a TypeScript/JavaScript library: it ships **no installer, no Windows executable,
and no release zip**. A copy telling you to download and run an `.exe` is **not ours** —
do not download or run it.

### 確認済みの偽リポジトリ / Known impersonating repositories

- `github.com/Capricious-storage478/japan-stay-tax` — **偽物です。利用しないでください。**
  本リポジトリのソースをそのままコピーし、README を書き換えて Windows ユーザーに
  `japan-stay-tax-win.exe` / `japan-stay-tax-setup.exe` のダウンロードと実行を促しています。
  当プロジェクトとは一切関係がなく、マルウェアの疑いがあります（2026年9月20日確認）。
  ダウンロード・実行せず、GitHub の不正利用報告フォームから通報してください。

- `github.com/Capricious-storage478/japan-stay-tax` — **FRAUDULENT. Do not use it.**
  It is a verbatim copy of this repository's source with a rewritten README that tells
  Windows users to download and run `japan-stay-tax-win.exe` / `japan-stay-tax-setup.exe`
  from its releases page. It is not affiliated with this project and should be treated as
  malware (confirmed 2026-09-20). Do not download or run anything from it; please report it
  through GitHub's abuse form.

Found another copy? Open an issue on the canonical repository. /
他にも複製を見つけた場合は、正規リポジトリの Issue でお知らせください。

## Quick Start / クイックスタート

```typescript
import { calculateTax, searchAreas } from "japan-stay-tax";

// Calculate tax for a guest in Tokyo paying 15,000 yen/person/night
// 東京で1人1泊15,000円の宿泊税を計算
const result = calculateTax({
  areaId: "tokyo",
  ratePerNight: 15000,  // per person, per night
});
// → { total: 200, currency: "JPY", breakdown: [...] }

// Kyoto's 5-tier system (revised March 2026)
// 京都市の5段階制（2026年3月改定）
calculateTax({ areaId: "kyoto", ratePerNight: 75000 });
// → { total: 4000, ... }

// Fukuoka City has dual tax (prefecture + city)
// 福岡市は県税＋市税の二重課税
const fuk = calculateTax({ areaId: "fukuoka_city", ratePerNight: 25000 });
// → { total: 500, breakdown: [
//     { authority: { en: "Fukuoka Prefecture", ja: "福岡県" }, amount: 50 },
//     { authority: { en: "Fukuoka City", ja: "福岡市" }, amount: 450 }
//   ]}

// Kutchan (Niseko) uses percentage-based tax
// 倶知安町（ニセコ）は定率制
calculateTax({ areaId: "kutchan", ratePerNight: 30000, date: "2026-04-15" });
// → { total: 900 } (3% from April 2026 / 2026年4月から3%)

// Search areas by name (English or Japanese)
// エリア名で検索（英語・日本語対応）
searchAreas("hokkaido");
// → [{ id: "kutchan", ... }, { id: "niseko", ... }, { id: "sapporo", ... }, ...]

searchAreas("京都");
// → [{ id: "kyoto", ... }]
```

## Important: Per-Person Pricing / 重要：1人あたりの料金

**In most municipalities, accommodation tax is levied per person per night.** The `ratePerNight` parameter should be the price **per person per night** for these areas.

**ほとんどの自治体では、宿泊税は1人1泊あたりに課税されます。** これらのエリアでは `ratePerNight` に **1人1泊あたりの料金** を指定してください。

Each area exposes this as a `taxBase` field, so you can branch on it programmatically instead of hard-coding the Kutchan exception:

`taxBase` フィールドで課税標準の種類を判別できるため、倶知安の例外をハードコードせずにプログラムで分岐できます：

- `"per_person"` — tax is per guest per night (almost all of Japan); multiply the per-night result by the guest count for a stay total. / 1人1泊あたり（日本のほぼ全域）。1泊分の結果に人数を掛けると宿泊全体の税額になります。
- `"per_unit"` — tax is per room/building regardless of guests (none currently). / 人数に関係なく1室・1棟あたり（現在該当なし）。
- `"variable"` — the facility chooses the base (currently Kutchan and Yamagata City); pass the applicable charge and do **not** auto-multiply by guest count. / 施設が課税標準を選択（現在は倶知安町と山形市）。該当する料金を渡し、人数で自動的に掛けないでください。

### Exception: Kutchan (Niseko) / 例外：倶知安町（ニセコ）

Kutchan is the only municipality that allows the tax base to be **per person, per room, or per building** — whichever matches how the facility prices its accommodation. This is because ~70% of Kutchan's accommodation stock is condominiums and whole-unit rentals that price per room/building, not per person. Pass the applicable unit price as `ratePerNight`.

倶知安町は唯一、課税標準を **1人当たり・1部屋当たり・1棟当たり** のいずれかで計算できる自治体です。これは倶知安の宿泊施設の約70%がコンドミニアムや一棟貸しであり、1室・1棟単位で料金設定されているためです。施設の料金単位に合わせた金額を `ratePerNight` に指定してください。

```typescript
// Kutchan: pass the price per whatever unit the facility uses
// 倶知安：施設の料金単位に合わせた金額を渡す
calculateTax({ areaId: "kutchan", ratePerNight: 50000, date: "2026-04-15" });
// → { total: 1500 } (3% of ¥50,000 — whether that's per person, per room, or per building)
```

### Handling per-room prices from OTAs / OTAの1室あたり料金を扱う場合

Most foreign OTAs (Airbnb, Booking.com, Expedia, etc.) provide per-room prices, not per-person. **For all municipalities except Kutchan**, you must divide by the number of guests before calling `calculateTax`.

Airbnb・Booking.com・Expediaなどの海外OTAは1室あたりの料金を提供します。**倶知安以外の全自治体** では、`calculateTax` を呼ぶ前に宿泊人数で割ってください。

```typescript
// Example: Booking.com sends ¥30,000/room/night for 2 guests in Tokyo
// 例：Booking.comから東京の1室1泊30,000円、2名の場合
const roomRate = 30000;
const guests = 2;
const perPerson = Math.floor(roomRate / guests); // ¥15,000

const tax = calculateTax({
  areaId: "tokyo",
  ratePerNight: perPerson,  // ¥15,000 per person
});
// → { total: 200 } (per person — multiply by guests for total)

const totalTax = tax.total * guests;
// → ¥400 total for the room
```

> **Note:** A ¥30,000 room with 1 guest is taxed differently than the same room with 2 guests — this is how nearly all Japanese municipalities (except the variable-base ones, Kutchan and Yamagata City) define the tax base.
>
> **注意：** 同じ30,000円の部屋でも、1名利用と2名利用では宿泊税が異なります。これは倶知安を除く全自治体共通の課税基準です。

### What the rate includes / excludes — 課税標準（宿泊料金）の範囲

The tax base is the **per-person lodging charge before consumption tax** (1人1泊・税抜).
Verified against the Tokyo, Osaka and Kyoto ordinances (June 2026): Tokyo states the
threshold is "宿泊料金（１人１泊　税抜き）"; Osaka and Kyoto deduct 内税 consumption tax
from the base.

課税標準は **1人1泊あたりの宿泊料金（消費税を除く）** です。

**Include in the rate / 料金に含めるもの:**

- The room-only (素泊まり) charge — 素泊まり料金
- Service charges that are part of the lodging charge (サービス料・奉仕料) — these are
  **included** in the base in Tokyo and Kyoto (e.g. Tokyo: 素泊まり料金＋サービス料)

**Exclude from the rate / 料金から除外するもの:**

- Consumption tax & local consumption tax (消費税・地方消費税) — if the price is quoted
  tax-inclusive (内税), deduct the tax portion first
- Meals (食事代)
- Other taxes (e.g. bathing tax 入湯税) and separately-billed non-lodging services
  (telephone, meeting rooms, etc.)

So 宿泊料金 = 素泊まり料金 ＋ サービス料 − 消費税 − 食事代. A few municipalities word this
slightly differently — confirm against the area's official source (linked per area).

### Rounding of the tax base / 課税標準の端数処理

Some percentage-rate areas round the charge **down** before applying the rate: to the
nearest ¥100 in Tokyo (from April 2027), Kutchan (from April 2026) and Nozawaonsen, and
to the nearest ¥1,000 in Yamagata City and the Okinawa areas. `calculateTax` does this
for you (the rule's `baseRoundDownTo`), so pass the charge **unrounded**. An exemption
threshold such as Tokyo's ¥13,000 is tested against the charge before it is rounded.

定率制の一部のエリアでは、税率を乗じる前に宿泊料金の端数を**切り捨て**ます。東京都（2027年4月〜）・
倶知安町（2026年4月〜）・野沢温泉村は100円未満、山形市と沖縄県内の各エリアは1,000円未満です。
`calculateTax` が自動で処理します（各ルールの `baseRoundDownTo`）。端数処理**前**の宿泊料金を
渡してください。東京都の13,000円のような免税点は、端数処理前の宿泊料金で判定します。

```typescript
calculateTax({ areaId: "tokyo", ratePerNight: 13050, date: "2027-04-01" });
// → { total: 390 } (¥13,050 → ¥13,000 × 3%; ¥12,999 is exempt / 12,999円は免税)

calculateTax({ areaId: "yamagata", ratePerNight: 12300, date: "2027-04-01" });
// → { total: 360 } (¥12,300 → ¥12,000 × 3%)
```

## API

### `calculateTax(options): TaxResult`

Calculate the accommodation tax for a stay. / 宿泊税を計算します。

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `areaId` | `string` | Yes | Area ID (e.g. `"tokyo"`, `"kyoto"`, `"fukuoka_city"`) |
| `ratePerNight` | `number` | Yes | **Per person per night** in JPY (1人1泊あたり) for most areas. For Kutchan: per person, per room, or per building. Excluding meals/tax/service. |
| `date` | `string` | No | ISO date string (e.g. `"2026-04-01"`). Defaults to today. Used to select applicable rules for areas with date-dependent rates. |

Returns a `TaxResult`:

```typescript
{
  total: number;          // Tax per person in JPY / 1人あたりの税額（円）
  currency: "JPY";
  areaId: string;
  areaName: { en: string; ja: string };
  breakdown: Array<{      // Breakdown by authority / 課税主体ごとの内訳
    authority: { en: string; ja: string };
    amount: number;
    type: "fixed" | "percentage";
  }>;
  ratePerNight: number;
  date: string;
}
```

### `getArea(areaId): TaxArea | undefined`

Get detailed tax area info including rate tiers, exemptions, and source URLs.

エリアの詳細情報（税率段階、免税対象、公式URL等）を取得します。

### `getAreaIds(): string[]`

List all available area IDs. / 対応エリアIDの一覧を返します。

### `searchAreas(query): TaxArea[]`

Search areas by name (English or Japanese) or prefecture.

エリア名（英語・日本語）や都道府県名で検索します。

### `getAllAreas(): TaxArea[]`

Get all tax areas with full details. / 全エリアの詳細情報を返します。

### `getChangelogSince(sinceSeq): ChangelogEntry[]`

Return dataset changes with a sequence number greater than `sinceSeq`, oldest first. Each release appends immutable, sequenced entries describing exactly which areas changed and why, so a consumer can store the last `seq` it saw and pull only what's new (corrections add a new entry that `supersedes` the old `seq` rather than editing it). Pass `0` for the full history.

`sinceSeq` より大きい連番を持つデータ変更を古い順に返します。各リリースで「どのエリアが・なぜ変わったか」を表す不変の連番エントリを追記するため、最後に取得した `seq` を保存しておけば差分だけを取得できます（修正は既存エントリを編集せず、`supersedes` 付きの新エントリを追加します）。全履歴を取得するには `0` を渡してください。

```typescript
import { getChangelogSince, changelog } from "japan-stay-tax";

// Everything since the version you last synced
// 前回同期したバージョン以降の全変更
const updates = getChangelogSince(lastSeenSeq);
// → [{ seq, releasedAt, dataVersion, areaIds, type, summary: { en, ja }, effectiveFrom, sources }, ...]

// Or read the full log directly / 全ログを直接参照
changelog.length; // current number of entries / 現在のエントリ数
```

The `changelog` array is also exported directly for the full, ordered history. / 全履歴は `changelog` 配列としても直接エクスポートされています。

## Covered Municipalities / 対応自治体一覧

Currently covers **50+ municipalities (67 areas)** across Japan:

| Area ID | Name / 名称 | Tax Type / 課税方式 |
|---------|-------------|-------------------|
| `tokyo` | Tokyo / 東京都 | Fixed tiers → 3% from Apr 2027 / 定額段階制→定率3%（2027年4月〜） |
| `osaka` | Osaka / 大阪府 | Fixed tiers / 定額段階制 |
| `kyoto` | Kyoto / 京都市 | Fixed 5 tiers / 定額5段階制 |
| `kanazawa` | Kanazawa / 金沢市 | Fixed tiers / 定額段階制 |
| `kutchan` | Kutchan (Niseko) / 倶知安町 | Percentage / 定率制 |
| `fukuoka_city` | Fukuoka City / 福岡市 | Dual tax / 二重課税（県＋市） |
| `fukuoka_other` | Fukuoka Pref. (other) / 福岡県（その他） | Fixed / 定額制 |
| `kitakyushu` | Kitakyushu / 北九州市 | Dual tax / 二重課税（県＋市） |
| `nagasaki` | Nagasaki / 長崎市 | Fixed tiers, revised Apr 2027 / 定額段階制（2027年4月改定） |
| `niseko` | Niseko Town / ニセコ町 | Fixed tiers → 3% from Nov 2026 / 定額段階制→定率3%（2026年11月〜） |
| `sendai` | Sendai / 仙台市 | Dual tax / 二重課税（県＋市） |
| `miyagi_other` | Miyagi Pref. (outside Sendai) / 宮城県（仙台市以外） | Fixed / 定額制 |
| `sapporo` | Sapporo / 札幌市 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `hakodate` | Hakodate / 函館市 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `otaru` | Otaru / 小樽市 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `furano` | Furano / 富良野市 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `akaigawa` | Akaigawa (Kiroro) / 赤井川村 | Dual tax (Nov 2025~) / 二重課税（2025年11月〜） |
| `rusutsu` | Rusutsu / 留寿都村 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `toyako` | Toyako / 洞爺湖町 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `asahikawa` | Asahikawa / 旭川市 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `shimukappu` | Shimukappu (Tomamu) / 占冠村 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `kitami` | Kitami / 北見市 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `abashiri` | Abashiri / 網走市 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `koshimizu` | Koshimizu / 小清水町 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `obihiro` | Obihiro / 帯広市 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `otofuke` | Otofuke (Tokachigawa) / 音更町 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `shintoku` | Shintoku (Sahoro) / 新得町 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `kushiro` | Kushiro / 釧路市 | Dual tax (Apr 2026~) / 二重課税（2026年4月〜） |
| `hokkaido_other` | Hokkaido (other) / 北海道（その他） | Fixed tiers (Apr 2026~) / 定額段階制（2026年4月〜） |
| `hiroshima` | Hiroshima Pref. / 広島県 | Fixed (Apr 2026~) / 定額制（2026年4月〜） |
| `tokoname` | Tokoname / 常滑市 | Fixed / 定額制 |
| `atami` | Atami / 熱海市 | Fixed / 定額制 |
| `takayama` | Takayama / 高山市 | Fixed tiers / 定額段階制 |
| `gero` | Gero / 下呂市 | Fixed tiers / 定額段階制 |
| `matsue` | Matsue / 松江市 | Fixed tiers / 定額段階制 |
| `hirosaki` | Hirosaki / 弘前市 | Fixed / 定額制 |
| `toba` | Toba / 鳥羽市 | Fixed (Apr 2026~) / 定額制（2026年4月〜） |
| `gifu` | Gifu / 岐阜市 | Fixed (Apr 2026~) / 定額制（2026年4月〜） |
| `yugawara` | Yugawara / 湯河原町 | Fixed tiers (Apr 2026~) / 定額段階制（2026年4月〜） |
| `nagano_other` | Nagano Pref. (other) / 長野県（その他） | Fixed (Jun 2026~) / 定額制（2026年6月〜） |
| `matsumoto` | Matsumoto / 松本市 | Dual tax (Jun 2026~) / 二重課税（2026年6月〜） |
| `karuizawa` | Karuizawa / 軽井沢町 | Dual tax (Jun 2026~) / 二重課税（2026年6月〜） |
| `achi` | Achi / 阿智村 | Dual tax (Jun 2026~) / 二重課税（2026年6月〜） |
| `hakuba` | Hakuba / 白馬村 | Dual tax (Jun 2026~) / 二重課税（2026年6月〜） |
| `nozawaonsen` | Nozawaonsen / 野沢温泉村 | 3.5% (Jun 2026–May 2029), then 5%, prefectural portion included / 定率3.5％（2026年6月〜2029年5月）→5％、県税内包 |
| `kumamoto` | Kumamoto / 熊本市 | Fixed (Jul 2026~) / 定額制（2026年7月〜） |
| `miyazaki` | Miyazaki / 宮崎市 | Fixed (Jul 2026~) / 定額制（2026年7月〜） |
| `morioka` | Morioka / 盛岡市 | Fixed (Oct 2026~) / 定額制（2026年10月〜） |
| `nasu` | Nasu / 那須町 | Fixed 6 tiers (Oct 2026~) / 定額6段階制（2026年10月〜） |
| `tomakomai` | Tomakomai / 苫小牧市 | Dual tax → 3% from Apr 2027 / 二重課税→定率3%（2027年4月〜） |
| `kitahiroshima` | Kitahiroshima / 北広島市 | Dual tax → 3% from Oct 2027 / 二重課税→定率3%（2027年10月〜） |
| `wakkanai` | Wakkanai / 稚内市 | Dual tax (Mar 2027~) / 二重課税（2027年3月〜） |
| `yamagata` | Yamagata City / 山形市 | Percentage 3% (Apr 2027~) / 定率3%（2027年4月〜） |
| `fujiyoshida` | Fujiyoshida / 富士吉田市 | Fixed (Apr 2027~) / 定額制（2027年4月〜） |
| `fujikawaguchiko` | Fujikawaguchiko / 富士河口湖町 | Fixed (Apr 2027~) / 定額制（2027年4月〜） |
| `unzen` | Unzen / 雲仙市 | Fixed tiers (Apr 2027~) / 定額段階制（2027年4月〜） |
| `okinawa_other` | Okinawa Pref. (other) / 沖縄県（その他） | Percentage 2% (Feb 2027~) / 定率2%（2027年2月〜） |
| `miyakojima` | Miyakojima / 宮古島市 | Dual percentage (Feb 2027~) / 二重定率（2027年2月〜） |
| `ishigaki` | Ishigaki / 石垣市 | Dual percentage (Feb 2027~) / 二重定率（2027年2月〜） |
| `onna` | Onna / 恩納村 | Dual percentage (Feb 2027~) / 二重定率（2027年2月〜） |
| `motobu` | Motobu / 本部町 | Dual percentage (Feb 2027~) / 二重定率（2027年2月〜） |
| `chatan` | Chatan / 北谷町 | Dual percentage (Feb 2027~) / 二重定率（2027年2月〜） |
| `nago` | Nago / 名護市 | Dual percentage (Feb 2027~) / 二重定率（2027年2月〜） |
| `shirahama` | Shirahama / 白浜町（和歌山県） | Fixed 4 tiers (Mar 2027~) / 定額4段階制（2027年3月〜） |
| `kagoshima` | Kagoshima / 鹿児島市 | Fixed (Apr 2027~) / 定額制（2027年4月〜） |
| `ibusuki` | Ibusuki / 指宿市 | Fixed (Apr 2027~) / 定額制（2027年4月〜） |
| `oita` | Oita Pref. / 大分県 | Fixed 4 tiers (Jun 2027~) / 定額4段階制（2027年6月〜） |

Run `getAreaIds()` for the programmatic list. / `getAreaIds()` で全エリアIDを取得できます。

### Not yet in the dataset / 未収録（施行日未確定・検討中）

An area is added only once its ordinance is enacted **and** the Minister of Internal Affairs has consented with a fixed start date. As of **2026-12-03** the following are known but not yet included — check before relying on them:

エリアは、条例が成立し **かつ** 総務大臣の同意により施行日が確定した時点で追加します。**2026年12月3日時点** で把握しているが未収録のもの：

| Jurisdiction / 自治体 | Status / 状況 |
|---|---|
| 鎌倉市 Kamakura | Ordinance passed 2026-09-30 (議案第46号, majority): flat ¥300 per person per night as a 法定外目的税; start within two years of MIC consent, by city rule (city target: **Oct 2027**); awaiting MIC consent |
| 箱根町 Hakone | Ordinance passed 2026-10-02: flat ¥350 as a 法定外普通税 (under-12s and school trips exempt); start within two years of MIC consent (press: **Apr 2028**); awaiting MIC consent |
| 岡山市 Okayama City | Ordinance passed in the September 2026 session, which closed 2026-10-16 (甲第145号議案, 原案可決): flat ¥200 per person per night covering hotels, ryokan, 簡易宿所 and 民泊; no 免税点 and no 課税免除; start expected mid-FY2027; awaiting MIC consent |
| 美瑛町 Biei | Ordinance passed 2025-06-20 but MIC consent stalled; date undecided |
| Bills before December 2026 councils / 12月議会に条例案 | 千葉県 Chiba Pref. (議案第10号, ¥150, school trips and club activities exempt, target Sep 2028), with municipal top-ups 千葉市 and 鴨川市 (+¥150 = ¥300 total) and 南房総市 (+¥50 = ¥200 total; vote 12-18); 浦安市 Urayasu (¥50 reported); 志摩市 Shima (vote 12-22, target Apr 2028). None of these has passed yet |
| Studying / 検討中 | 倉敷市 (¥200 from a ¥5,000 rate, target Oct 2027), 御殿場市, 宇都宮市, 秋田市, 大津市, 浜松市, 名古屋市, 香川県, 静岡県, 和歌山県, 伊勢市, 横浜市 and others. None has an ordinance yet |

## Data Sources / データソース

All tax rates are sourced from official municipal government websites. Each `TaxArea` includes a `source` field linking to the authoritative page. See [src/data.ts](./src/data.ts) for all sources.

全税率データは各自治体の公式サイトを出典としています。各 `TaxArea` の `source` フィールドに公式ページへのリンクがあります。詳細は [src/data.ts](./src/data.ts) をご覧ください。

Data is current as of **December 2026** (DATA_VERSION 2026.12, 2026-12-26). Contributions to keep rates up-to-date are welcome.

データは **2026年12月時点**（DATA_VERSION 2026.12、2026年12月26日）の情報です。最新情報への更新PRを歓迎します。

## Contributing / コントリビューション

Found an outdated rate or a missing municipality? PRs welcome!

税率の変更や未対応の自治体を見つけた場合、PRをお待ちしています。

### Adding a new area / 新しいエリアの追加手順

1. Add the entry to `src/data.ts` / `src/data.ts` にエントリを追加
2. Add tests in `tests/calculator.test.ts` / `tests/calculator.test.ts` にテストを追加
3. Run `npm test` to verify / `npm test` で検証
4. Submit a PR with a link to the official municipal source / 公式出典リンク付きでPRを提出

## Use Cases / ユースケース

- **PMS (Property Management Systems)** — auto-calculate tax at checkout / チェックアウト時の自動計算
- **Channel managers** — sync correct tax amounts to OTAs / OTAへの正確な税額連携
- **Booking engines** — show tax breakdown during reservation / 予約時の税額内訳表示
- **Accounting software** — validate collected accommodation tax / 徴収済み宿泊税の検証
- **Travel apps** — display estimated tax for trip planning / 旅行計画時の税額目安表示

## Disclaimer / 免責事項

This library is provided as a **computational aid and data reference — not tax or legal advice.**

- **Verify before you rely on it.** Accommodation-tax rules change frequently, and the data may contain errors, omissions, or out-of-date figures. Always confirm the result against the relevant municipality's official source (linked per area in each `TaxArea`'s `source` field) before using it to collect, remit, or report tax.
- **No warranty.** As stated in the [MIT License](./LICENSE), the software is provided "AS IS", without warranty of any kind, and the authors and copyright holders accept no liability for any claim, damages, or discrepancy arising from its use.
- **Compliance is your responsibility.** Determining and meeting your accommodation-tax obligations under applicable law is your responsibility. When in doubt, consult the municipality or a qualified tax professional.

---

本ライブラリは、**計算補助ツールおよびデータの参考情報**として提供されるものであり、**税務・法務上の助言ではありません。**

- **利用前に必ずご確認ください。** 宿泊税の制度は頻繁に改定され、データには誤り・欠落・古い情報が含まれる可能性があります。税の徴収・納付・申告に用いる前に、各自治体の公式情報（各 `TaxArea` の `source` フィールドにリンク）で必ずご確認ください。
- **無保証。** [MITライセンス](./LICENSE)に記載のとおり、本ソフトウェアは「現状有姿（AS IS）」で提供され、いかなる保証もありません。作成者および著作権者は、その利用に起因するいかなる請求・損害・差異についても責任を負いません。
- **コンプライアンスは利用者の責任です。** 適用法令に基づく宿泊税の義務の判断および履行は、利用者の責任で行ってください。ご不明な場合は、各自治体または税務の専門家にご相談ください。

## License / ライセンス

MIT
