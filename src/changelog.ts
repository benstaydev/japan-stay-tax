import type { ChangelogEntry } from "./types.js";

/**
 * Published dataset changes, oldest first. APPEND ONLY — never edit or reorder a
 * shipped entry. Corrections add a new entry with `supersedes`.
 *
 * Entry 1 is the baseline: it marks the dataset's first tracked state
 * (DATA_VERSION 2026.06) rather than describing one specific change. Every change
 * shipped from here on gets its own sequenced entry listing the exact areas it
 * touches and an accurate bilingual summary.
 */
export const changelog: ChangelogEntry[] = [
  {
    seq: 1,
    releasedAt: "2026-06-13",
    dataVersion: "2026.06",
    areaIds: [],
    type: "added",
    summary: {
      en: "Baseline: initial published accommodation-tax dataset (DATA_VERSION 2026.06).",
      ja: "ベースライン：宿泊税データセットの初回公開（DATA_VERSION 2026.06）。",
    },
    effectiveFrom: null,
    sources: [],
  },
  {
    seq: 2,
    releasedAt: "2026-07-08",
    dataVersion: "2026.07",
    areaIds: ["tokyo"],
    type: "revised",
    summary: {
      en: "Tokyo: from 2027-04-01 the accommodation tax becomes a flat 3% of the nightly charge (no cap); the exempt threshold rises from under ¥10,000 to under ¥13,000 per person per night; hostels and minpaku join the scope (Minister of Internal Affairs consent 2026-06-30).",
      ja: "東京都：2027年4月1日から宿泊税は宿泊料金の3％（上限なし）の定率制に。免税点は1人1泊10,000円未満から13,000円未満に引き上げ、簡易宿所・民泊も課税対象に追加（2026年6月30日総務大臣同意）。",
    },
    effectiveFrom: "2027-04-01",
    sources: [
      "https://www.metro.tokyo.lg.jp/information/press/2026/06/2026063004",
      "https://www.tax.metro.tokyo.lg.jp/kazei/leisure/shuk/shuk_minaoshi",
    ],
  },
  {
    seq: 3,
    releasedAt: "2026-07-16",
    dataVersion: "2026.07",
    areaIds: ["tomakomai", "kitahiroshima", "wakkanai", "yamagata", "fujiyoshida", "fujikawaguchiko"],
    type: "added",
    summary: {
      en: "Six new municipal taxes (MIC consent 2026-06-30): Tomakomai 3% from 2027-04-01 and Kitahiroshima 3% from 2027-10-01 (each replacing the Hokkaido prefectural tiers there), Wakkanai flat ¥200 stacking on the prefectural tax from 2027-03-01, Yamagata City 3% from 2027-04-01 (prefecture's first), and Fujiyoshida + Fujikawaguchiko flat ¥200 from 2027-04-01 (Yamanashi's first).",
      ja: "2026年6月30日総務大臣同意の新税6件を追加：苫小牧市3％（2027年4月1日〜、道税は適用終了）・北広島市3％（2027年10月1日〜、同）・稚内市定額200円（2027年3月1日〜、道税と併課）・山形市3％（2027年4月1日〜、山形県初）・富士吉田市／富士河口湖町定額200円（2027年4月1日〜、山梨県初）。",
    },
    effectiveFrom: null,
    sources: ["https://www.soumu.go.jp/menu_news/s-news/01zeimu02_02000445.html"],
  },
  {
    seq: 4,
    releasedAt: "2026-09-20",
    dataVersion: "2026.09",
    areaIds: ["nago", "unzen"],
    type: "added",
    summary: {
      en: "Two new municipal taxes: Nago City (Okinawa) 1.2% capped at ¥1,200, stacking on the prefecture's 0.8%/¥800, from 2027-02-01 (MIC consent 2026-06-30; the sixth Okinawa municipality with its own tax), and Unzen City (Nagasaki) ¥100 under ¥5,000 / ¥350 from ¥5,000 per person per night from 2027-04-01 (MIC consent 2026-08-28).",
      ja: "新税2件を追加：名護市（沖縄県）は2027年2月1日から市税1.2％（上限1,200円）を県税0.8％（上限800円）と併課（2026年6月30日総務大臣同意、県内6番目の市町村税）。雲仙市（長崎県）は2027年4月1日から1人1泊5,000円未満100円・5,000円以上350円（2026年8月28日総務大臣同意）。",
    },
    effectiveFrom: null,
    sources: [
      "https://www.soumu.go.jp/main_content/001080177.pdf",
      "https://www.soumu.go.jp/main_content/001088923.pdf",
      "https://www.city.unzen.nagasaki.jp/kiji0038529/index.html",
    ],
  },
  {
    seq: 5,
    releasedAt: "2026-09-20",
    dataVersion: "2026.09",
    areaIds: ["tomakomai", "kitahiroshima", "wakkanai", "yamagata", "fujiyoshida", "fujikawaguchiko"],
    type: "corrected",
    supersedes: 3,
    summary: {
      en: "Correction to seq 3 — rates and dates unchanged. The 2026-06-30 consent batch is MIC release 01zeimu02_02000463 (02000445 is the 2026-02-13 Okinawa batch); Kitahiroshima and Fujikawaguchiko source links updated. Tomakomai/Kitahiroshima wording corrected: the Hokkaido prefectural tiers remain in force there but are embedded in the 3% (city tax = 3% minus the prefectural amount, 道税控除方式), so the single 3% rule and the totals stand.",
      ja: "seq 3の訂正（税率・施行日に変更なし）。2026年6月30日同意分の総務省報道資料は01zeimu02_02000463（02000445は2026年2月13日の沖縄分）。北広島市・富士河口湖町の出典リンクを更新。苫小牧市・北広島市の説明を訂正：道税の定額区分は法的に存続するが3％に内包される（市税＝3％－道税額の道税控除方式）ため、単一の3％ルールと税額は従来どおり。",
    },
    effectiveFrom: null,
    sources: [
      "https://www.soumu.go.jp/menu_news/s-news/01zeimu02_02000463.html",
      "https://www.city.kitahiroshima.hokkaido.jp/hotnews/detail/00158839.html",
    ],
  },
  {
    seq: 6,
    releasedAt: "2026-09-20",
    dataVersion: "2026.09",
    areaIds: ["kutchan", "niseko"],
    type: "corrected",
    summary: {
      en: "Notes clarified, no rate or date change: in Kutchan, and in Niseko from 2026-11-01, the Hokkaido prefectural tiers legally still apply but the town tax is 3% minus the prefectural amount, collected as one 3% charge by the town. The dataset keeps a single 3% town rule, so the breakdown does not split out the prefectural share.",
      ja: "注記の明確化（税率・施行日に変更なし）：倶知安町、および2026年11月1日以降のニセコ町では道税の定額区分が法的に存続するが、町税＝3％－道税額として町が3％を一括徴収する。データは単一の3％町ルールを維持し、内訳は道税分を分離しない。",
    },
    effectiveFrom: null,
    sources: [
      "https://www.town.kutchan.hokkaido.jp/town_administration/AccommodationTax/3108/",
      "https://www.pref.hokkaido.lg.jp/kz/kkd/191976.html",
    ],
  },
  {
    seq: 7,
    releasedAt: "2026-10-04",
    dataVersion: "2026.10",
    areaIds: ["kagoshima", "ibusuki", "shirahama"],
    type: "added",
    summary: {
      en: "Three new municipal taxes (Minister of Internal Affairs consent 2026-09-30): Kagoshima City ¥200 flat per person per night from 2027-04-01 (scheduled; exempt school trips); Ibusuki City ¥200 flat from 2027-04-01 (scheduled; exempt children through the March 31 after turning 12, and school trips); Shirahama Town (Wakayama) from 2027-03-01: under ¥10,000 = ¥200, ¥10,000–19,999 = ¥300, ¥20,000–49,999 = ¥500, ¥50,000+ = ¥1,000 (exempt school trips, under-12s, disaster-affected guests). Neither Kagoshima nor Wakayama prefecture has a prefecture-wide tax.",
      ja: "新税3件を追加（2026年9月30日総務大臣同意）：鹿児島市は2027年4月1日（予定）から1人1泊200円（修学旅行は免除）。指宿市は2027年4月1日（予定）から200円（12歳到達後最初の3月31日までの者・修学旅行は免除）。白浜町（和歌山県）は2027年3月1日から1万円未満200円・1万円以上2万円未満300円・2万円以上5万円未満500円・5万円以上1,000円（修学旅行・12歳未満・被災者は免除）。鹿児島県・和歌山県に県税はない。",
    },
    effectiveFrom: null,
    sources: [
      "https://www.soumu.go.jp/menu_news/s-news/01zeimu02_02000476.html",
      "https://www.soumu.go.jp/main_content/001093326.pdf",
      "https://www.soumu.go.jp/main_content/001093327.pdf",
      "https://www.soumu.go.jp/main_content/001093325.pdf",
      "https://www.town.shirahama.wakayama.jp/soshiki/zeimu/kazei/gyomu/syukuhakuzei/4086.html",
    ],
  },
  {
    seq: 8,
    releasedAt: "2026-10-04",
    dataVersion: "2026.10",
    areaIds: ["nagasaki"],
    type: "revised",
    summary: {
      en: "Nagasaki City: from 2027-04-01 (scheduled) the tiers become under ¥6,000 = ¥100, ¥6,000–19,999 = ¥300, ¥20,000+ = ¥500 per person per night, replacing under ¥10,000 = ¥100 / ¥10,000–19,999 = ¥200 / ¥20,000+ = ¥500 (Minister of Internal Affairs consent 2026-09-30). Exemptions unchanged.",
      ja: "長崎市：2027年4月1日（予定）から1人1泊6,000円未満100円・6,000円以上2万円未満300円・2万円以上500円に改定（現行は1万円未満100円・1万円以上2万円未満200円・2万円以上500円、2026年9月30日総務大臣同意）。課税免除は変更なし。",
    },
    effectiveFrom: "2027-04-01",
    sources: [
      "https://www.soumu.go.jp/menu_news/s-news/01zeimu02_02000476.html",
      "https://www.soumu.go.jp/main_content/001093328.pdf",
    ],
  },
  {
    seq: 9,
    releasedAt: "2026-11-03",
    dataVersion: "2026.11",
    areaIds: ["oita"],
    type: "added",
    summary: {
      en: "Oita Prefecture: new prefecture-wide tax from 2027-06-01 (start date set by prefectural rule No. 55 of 2026-10-06; Minister of Internal Affairs consent 2026-09-30). Per person per night on the charge excluding meals and consumption tax: under ¥5,000 = ¥100, ¥5,000–19,999 = ¥200, ¥20,000–99,999 = ¥500, ¥100,000+ = ¥2,000. Exempt: school trips and school/nursery curriculum events, foreign diplomats on duty. No municipal taxes in the prefecture.",
      ja: "大分県：2027年6月1日から県全域で宿泊税を新設（施行期日は大分県規則第55号〔2026年10月6日公布〕、総務大臣同意2026年9月30日）。食事・消費税を除く1人1泊の宿泊料金が5,000円未満100円・5,000円以上2万円未満200円・2万円以上10万円未満500円・10万円以上2,000円。修学旅行等の教育活動（保育所等の行事を含む）と外国大使等の公務は課税免除。県内に市町村の宿泊税はない。",
    },
    effectiveFrom: "2027-06-01",
    sources: [
      "https://www.pref.oita.jp/site/shukuhakuzei/system.html",
      "https://www.pref.oita.jp/uploaded/attachment/2278977.pdf",
      "https://www.soumu.go.jp/menu_news/s-news/01zeimu02_02000476.html",
    ],
  },
  {
    seq: 10,
    releasedAt: "2026-12-02",
    dataVersion: "2026.12",
    areaIds: ["nozawaonsen"],
    type: "corrected",
    summary: {
      en: "Nozawaonsen: total tax corrected. The village's 3.5% (5% from 2029-06-01) already includes the Nagano prefectural portion (village tax = rate minus the prefectural 100 yen, 150 from 2029-06-01), so a 10,000-yen room-only stay is 350 yen in total, not 450 (and 500, not 650, from 2029-06-01). The village rule now deducts the prefectural amount (new optional `deduction` field on percentage rules), so the breakdown reads prefecture 100 + village 250. The base is now rounded down to the nearest 100 yen (12,765 yen -> 12,700 -> 444 yen). Threshold (under 6,000 yen exempt) and dates unchanged.",
      ja: "野沢温泉村：税額を訂正。村の3.5％（2029年6月1日以降5％）は長野県の宿泊税分を含む（村税＝税率による額－県税100円、2029年6月1日以降150円の県税内包型）ため、素泊まり1万円の税額は合計450円ではなく350円（2029年6月1日以降は650円ではなく500円）。村のルールで県税額を控除し（割合ルールに任意項目 `deduction` を追加）、内訳は県100円＋村250円となる。課税標準の100円未満切捨てを追加（12,765円→12,700円→444円）。免税点（6,000円未満）と施行日は変更なし。",
    },
    effectiveFrom: null,
    sources: [
      "https://www.vill.nozawaonsen.nagano.jp/www/contents/1775610153653/index.html",
      "https://www.vill.nozawaonsen.nagano.jp/www/contents/1753689793700/files/shiryo2-2.pdf",
      "https://www.vill.nozawaonsen.nagano.jp/www/contents/1753689793700/files/2-4shiryou3.pdf",
    ],
  },
  {
    seq: 11,
    releasedAt: "2026-12-26",
    dataVersion: "2026.12",
    areaIds: ["tokyo", "kutchan", "yamagata"],
    type: "corrected",
    summary: {
      en: "Tokyo, Kutchan and Yamagata City: tax-base rounding added; rates, thresholds and dates unchanged. Each rounds the charge down before applying its 3%, which the dataset had left out, so results were overstated (never understated). Tokyo from 2027-04-01: down to the nearest 100 yen (ordinance art. 4(3)); 32,550 yen -> 32,500 -> 975 yen, not 976. Kutchan from 2026-04-01: down to the nearest 100 yen (ordinance art. 6); 8,364 yen -> 8,300 -> 249 yen, not 250; the 2% rule before 2026-04-01 is not changed. Yamagata City from 2027-04-01: down to the nearest 1,000 yen (city guide); 12,300 yen -> 12,000 -> 360 yen, not 369, and a charge under 1,000 yen is 0. The overstatement was at most 2 yen per taxed unit per night in Tokyo and Kutchan and at most 29 yen in Yamagata City.",
      ja: "東京都・倶知安町・山形市：課税標準の端数切捨てを追加（税率・免税点・施行日に変更なし）。いずれも宿泊料金の端数を切り捨ててから3％を乗じるが、データに反映されておらず、税額が過大に算出されていた（過少になることはない）。東京都（2027年4月1日〜）：100円未満切捨て（条例第4条第3項）、32,550円→32,500円→975円（従来は976円）。倶知安町（2026年4月1日〜）：100円未満切捨て（条例第6条）、8,364円→8,300円→249円（従来は250円）。2026年3月31日までの2％ルールは変更していない。山形市（2027年4月1日〜）：1,000円未満切捨て（市の手引き）、12,300円→12,000円→360円（従来は369円）、1,000円未満の宿泊料金は0円。過大額は東京都・倶知安町で課税単位1泊あたり最大2円、山形市で最大29円。",
    },
    effectiveFrom: null,
    sources: [
      "https://www.tax.metro.tokyo.lg.jp/documents/d/tax/tebiki_03",
      "https://www.town.kutchan.hokkaido.jp/file/contents/3108/35438/R8.4jyourei.pdf",
      "https://www.city.yamagata-yamagata.lg.jp/_res/projects/default_project/_page_/001/019/741/tebiki2.pdf",
    ],
  },
];

/** Return entries with seq strictly greater than `sinceSeq`, ascending. */
export function getChangelogSince(sinceSeq: number): ChangelogEntry[] {
  return changelog.filter((e) => e.seq > sinceSeq);
}
