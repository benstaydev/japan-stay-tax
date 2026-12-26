import { describe, it, expect } from "vitest";
import {
  calculateTax,
  getArea,
  getAreaIds,
  searchAreas,
  getAllAreas,
  getChangelogSince,
} from "../src/index.js";

describe("getAreaIds", () => {
  it("returns all area IDs", () => {
    const ids = getAreaIds();
    expect(ids).toContain("tokyo");
    expect(ids).toContain("kyoto");
    expect(ids).toContain("osaka");
    expect(ids).toContain("fukuoka_city");
    expect(ids.length).toBeGreaterThan(10);
  });
});

describe("getArea", () => {
  it("returns area by ID", () => {
    const area = getArea("tokyo");
    expect(area).toBeDefined();
    expect(area!.name.en).toBe("Tokyo");
    expect(area!.name.ja).toBe("東京都");
  });

  it("returns undefined for unknown area", () => {
    expect(getArea("narnia")).toBeUndefined();
  });
});

describe("searchAreas", () => {
  it("finds by English name", () => {
    const results = searchAreas("kyoto");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].id).toBe("kyoto");
  });

  it("finds by Japanese name", () => {
    const results = searchAreas("東京");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].id).toBe("tokyo");
  });

  it("finds by prefecture", () => {
    const results = searchAreas("hokkaido");
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r) => expect(r.prefecture.en).toBe("Hokkaido"));
  });
});

describe("getAllAreas", () => {
  it("returns a copy of all areas", () => {
    const areas = getAllAreas();
    expect(areas.length).toBeGreaterThan(10);
  });
});

describe("calculateTax", () => {
  // ===========================================
  // TOKYO
  // ===========================================
  describe("Tokyo", () => {
    it("exempt under 10,000 yen", () => {
      const r = calculateTax({ areaId: "tokyo", ratePerNight: 8000, date: "2026-01-01" });
      expect(r.total).toBe(0);
    });

    it("100 yen for 10,000-14,999 yen", () => {
      const r = calculateTax({ areaId: "tokyo", ratePerNight: 12000, date: "2026-01-01" });
      expect(r.total).toBe(100);
    });

    it("200 yen for 15,000+ yen", () => {
      const r = calculateTax({ areaId: "tokyo", ratePerNight: 25000, date: "2026-01-01" });
      expect(r.total).toBe(200);
    });

    it("boundary: exactly 10,000 yen", () => {
      const r = calculateTax({ areaId: "tokyo", ratePerNight: 10000, date: "2026-01-01" });
      expect(r.total).toBe(100);
    });

    it("boundary: exactly 15,000 yen", () => {
      const r = calculateTax({ areaId: "tokyo", ratePerNight: 15000, date: "2026-01-01" });
      expect(r.total).toBe(200);
    });
  });

  // ===========================================
  // OSAKA
  // ===========================================
  describe("Osaka (post Sep 2025)", () => {
    const date = "2025-10-01";

    it("exempt under 5,000 yen", () => {
      const r = calculateTax({ areaId: "osaka", ratePerNight: 3000, date });
      expect(r.total).toBe(0);
    });

    it("200 yen for 5,000-14,999 yen", () => {
      const r = calculateTax({ areaId: "osaka", ratePerNight: 8000, date });
      expect(r.total).toBe(200);
    });

    it("400 yen for 15,000-19,999 yen", () => {
      const r = calculateTax({ areaId: "osaka", ratePerNight: 17000, date });
      expect(r.total).toBe(400);
    });

    it("500 yen for 20,000+ yen", () => {
      const r = calculateTax({ areaId: "osaka", ratePerNight: 30000, date });
      expect(r.total).toBe(500);
    });
  });

  // ===========================================
  // KYOTO (pre Mar 2026)
  // ===========================================
  describe("Kyoto (pre Mar 2026)", () => {
    const date = "2025-12-01";

    it("200 yen under 20,000 yen", () => {
      const r = calculateTax({ areaId: "kyoto", ratePerNight: 10000, date });
      expect(r.total).toBe(200);
    });

    it("500 yen for 20,000-49,999 yen", () => {
      const r = calculateTax({ areaId: "kyoto", ratePerNight: 35000, date });
      expect(r.total).toBe(500);
    });

    it("1,000 yen for 50,000+ yen", () => {
      const r = calculateTax({ areaId: "kyoto", ratePerNight: 75000, date });
      expect(r.total).toBe(1000);
    });
  });

  // ===========================================
  // KYOTO (post Mar 2026)
  // ===========================================
  describe("Kyoto (post Mar 2026)", () => {
    const date = "2026-03-15";

    it("200 yen under 6,000 yen (no exempt threshold)", () => {
      const r = calculateTax({ areaId: "kyoto", ratePerNight: 3000, date });
      expect(r.total).toBe(200);
    });

    it("400 yen for 6,000-19,999 yen", () => {
      const r = calculateTax({ areaId: "kyoto", ratePerNight: 10000, date });
      expect(r.total).toBe(400);
    });

    it("1,000 yen for 20,000-49,999 yen", () => {
      const r = calculateTax({ areaId: "kyoto", ratePerNight: 35000, date });
      expect(r.total).toBe(1000);
    });

    it("4,000 yen for 50,000-99,999 yen", () => {
      const r = calculateTax({ areaId: "kyoto", ratePerNight: 75000, date });
      expect(r.total).toBe(4000);
    });

    it("10,000 yen for 100,000+ yen", () => {
      const r = calculateTax({
        areaId: "kyoto",
        ratePerNight: 150000,
        date,
      });
      expect(r.total).toBe(10000);
    });
  });

  // ===========================================
  // FUKUOKA CITY (dual tax)
  // ===========================================
  describe("Fukuoka City (dual tax)", () => {
    it("200 yen total for under 20,000 yen (50 pref + 150 city)", () => {
      const r = calculateTax({ areaId: "fukuoka_city", ratePerNight: 10000 });
      expect(r.total).toBe(200);
      expect(r.breakdown).toHaveLength(2);
      expect(r.breakdown[0].amount).toBe(50); // prefecture
      expect(r.breakdown[1].amount).toBe(150); // city
    });

    it("500 yen total for 20,000+ yen (50 pref + 450 city)", () => {
      const r = calculateTax({ areaId: "fukuoka_city", ratePerNight: 25000 });
      expect(r.total).toBe(500);
      expect(r.breakdown[0].amount).toBe(50);
      expect(r.breakdown[1].amount).toBe(450);
    });
  });

  // ===========================================
  // KITAKYUSHU (dual tax, flat)
  // ===========================================
  describe("Kitakyushu", () => {
    it("200 yen flat (50 pref + 150 city)", () => {
      const r = calculateTax({ areaId: "kitakyushu", ratePerNight: 50000 });
      expect(r.total).toBe(200);
    });
  });

  // ===========================================
  // KUTCHAN (percentage-based)
  // ===========================================
  describe("Kutchan (percentage-based)", () => {
    it("2% before April 2026", () => {
      const r = calculateTax({
        areaId: "kutchan",
        ratePerNight: 30000,
        date: "2026-03-01",
      });
      expect(r.total).toBe(600); // 30000 * 0.02
    });

    it("3% from April 2026", () => {
      const r = calculateTax({
        areaId: "kutchan",
        ratePerNight: 30000,
        date: "2026-04-15",
      });
      expect(r.total).toBe(900); // 30000 * 0.03
    });
  });

  // ===========================================
  // SENDAI (dual tax with threshold)
  // ===========================================
  describe("Sendai (dual tax)", () => {
    it("exempt under 6,000 yen", () => {
      const r = calculateTax({
        areaId: "sendai",
        ratePerNight: 4000,
        date: "2026-02-01",
      });
      expect(r.total).toBe(0);
    });

    it("300 yen for 6,000+ yen (100 pref + 200 city)", () => {
      const r = calculateTax({
        areaId: "sendai",
        ratePerNight: 10000,
        date: "2026-02-01",
      });
      expect(r.total).toBe(300);
    });
  });

  // ===========================================
  // SAPPORO (launching April 2026)
  // ===========================================
  describe("Sapporo (from April 2026)", () => {
    const date = "2026-04-15";

    it("300 yen for under 20,000 yen", () => {
      const r = calculateTax({ areaId: "sapporo", ratePerNight: 10000, date });
      expect(r.total).toBe(300);
    });

    it("400 yen for 20,000-49,999 yen", () => {
      const r = calculateTax({ areaId: "sapporo", ratePerNight: 30000, date });
      expect(r.total).toBe(400);
    });

    it("1,000 yen for 50,000+ yen", () => {
      const r = calculateTax({ areaId: "sapporo", ratePerNight: 60000, date });
      expect(r.total).toBe(1000);
    });

    it("no tax before effective date", () => {
      const r = calculateTax({
        areaId: "sapporo",
        ratePerNight: 10000,
        date: "2026-03-15",
      });
      expect(r.total).toBe(0);
    });
  });

  // ===========================================
  // NISEKO (boundary fix + prefecture stacking + Nov 2026 switch)
  // ===========================================
  describe("Niseko", () => {
    it("town tax only before April 2026", () => {
      const r = calculateTax({
        areaId: "niseko",
        ratePerNight: 10000,
        date: "2026-03-01",
      });
      expect(r.total).toBe(200);
      expect(r.breakdown).toHaveLength(1);
    });

    it("exactly 5,000 yen is in the 100 yen town tier", () => {
      const r = calculateTax({
        areaId: "niseko",
        ratePerNight: 5000,
        date: "2026-03-01",
      });
      expect(r.total).toBe(100);
    });

    it("prefecture tax stacks Apr-Oct 2026 (10,000 yen → 200 + 100)", () => {
      const r = calculateTax({
        areaId: "niseko",
        ratePerNight: 10000,
        date: "2026-05-01",
      });
      expect(r.total).toBe(300);
      expect(r.breakdown).toHaveLength(2);
    });

    it("combined 2,500 yen for 100,000+ during stacking period", () => {
      const r = calculateTax({
        areaId: "niseko",
        ratePerNight: 120000,
        date: "2026-05-01",
      });
      expect(r.total).toBe(2500);
    });

    it("flat 3% (incl. prefecture share) from November 2026", () => {
      const r = calculateTax({
        areaId: "niseko",
        ratePerNight: 30000,
        date: "2026-11-15",
      });
      expect(r.total).toBe(900);
      expect(r.breakdown).toHaveLength(1);
      expect(r.breakdown[0].type).toBe("percentage");
    });
  });

  // ===========================================
  // NEW HOKKAIDO MUNICIPALITIES (April 2026)
  // ===========================================
  describe("new Hokkaido municipalities", () => {
    const date = "2026-05-01";

    it("Akaigawa: village tax alone before April 2026", () => {
      const r = calculateTax({
        areaId: "akaigawa",
        ratePerNight: 10000,
        date: "2025-12-01",
      });
      expect(r.total).toBe(200);
    });

    it("Akaigawa: below 8,000 only prefecture tax applies", () => {
      const r = calculateTax({ areaId: "akaigawa", ratePerNight: 7000, date });
      expect(r.total).toBe(100);
    });

    it("Akaigawa: 50,000+ combined 1,000 yen", () => {
      const r = calculateTax({ areaId: "akaigawa", ratePerNight: 60000, date });
      expect(r.total).toBe(1000);
    });

    it("Rusutsu: combined 200/400/1,000", () => {
      expect(calculateTax({ areaId: "rusutsu", ratePerNight: 10000, date }).total).toBe(200);
      expect(calculateTax({ areaId: "rusutsu", ratePerNight: 30000, date }).total).toBe(400);
      expect(calculateTax({ areaId: "rusutsu", ratePerNight: 60000, date }).total).toBe(1000);
    });

    it("Toyako: combined 300/700/1,500", () => {
      expect(calculateTax({ areaId: "toyako", ratePerNight: 10000, date }).total).toBe(300);
      expect(calculateTax({ areaId: "toyako", ratePerNight: 30000, date }).total).toBe(700);
      expect(calculateTax({ areaId: "toyako", ratePerNight: 60000, date }).total).toBe(1500);
    });

    it("Shintoku: 50 yen tier exists (under 5,000 combined 150)", () => {
      const r = calculateTax({ areaId: "shintoku", ratePerNight: 4000, date });
      expect(r.total).toBe(150);
    });

    it("flat-200 cities: combined 300/400/700 (Kushiro)", () => {
      expect(calculateTax({ areaId: "kushiro", ratePerNight: 10000, date }).total).toBe(300);
      expect(calculateTax({ areaId: "kushiro", ratePerNight: 30000, date }).total).toBe(400);
      expect(calculateTax({ areaId: "kushiro", ratePerNight: 60000, date }).total).toBe(700);
    });
  });

  // ===========================================
  // NAGANO (June 2026, introductory vs standard rates)
  // ===========================================
  describe("Nagano", () => {
    it("prefecture (other areas): exempt under 6,000, 200 yen introductory", () => {
      expect(
        calculateTax({ areaId: "nagano_other", ratePerNight: 5999, date: "2026-07-01" }).total,
      ).toBe(0);
      expect(
        calculateTax({ areaId: "nagano_other", ratePerNight: 10000, date: "2026-07-01" }).total,
      ).toBe(200);
    });

    it("prefecture (other areas): 300 yen from June 2029", () => {
      const r = calculateTax({
        areaId: "nagano_other",
        ratePerNight: 10000,
        date: "2029-06-01",
      });
      expect(r.total).toBe(300);
    });

    it("Matsumoto: combined 200 introductory, 300 standard", () => {
      expect(
        calculateTax({ areaId: "matsumoto", ratePerNight: 10000, date: "2026-07-01" }).total,
      ).toBe(200);
      expect(
        calculateTax({ areaId: "matsumoto", ratePerNight: 10000, date: "2029-07-01" }).total,
      ).toBe(300);
    });

    it("Karuizawa: combined 200/250/700 introductory", () => {
      const date = "2026-07-01";
      expect(calculateTax({ areaId: "karuizawa", ratePerNight: 8000, date }).total).toBe(200);
      expect(calculateTax({ areaId: "karuizawa", ratePerNight: 50000, date }).total).toBe(250);
      expect(calculateTax({ areaId: "karuizawa", ratePerNight: 150000, date }).total).toBe(700);
    });

    it("Karuizawa: combined 300/350/800 from June 2029", () => {
      const date = "2029-07-01";
      expect(calculateTax({ areaId: "karuizawa", ratePerNight: 8000, date }).total).toBe(300);
      expect(calculateTax({ areaId: "karuizawa", ratePerNight: 50000, date }).total).toBe(350);
      expect(calculateTax({ areaId: "karuizawa", ratePerNight: 150000, date }).total).toBe(800);
    });

    it("Hakuba: combined 200/400/900/1,900 introductory", () => {
      const date = "2026-07-01";
      expect(calculateTax({ areaId: "hakuba", ratePerNight: 10000, date }).total).toBe(200);
      expect(calculateTax({ areaId: "hakuba", ratePerNight: 30000, date }).total).toBe(400);
      expect(calculateTax({ areaId: "hakuba", ratePerNight: 70000, date }).total).toBe(900);
      expect(calculateTax({ areaId: "hakuba", ratePerNight: 120000, date }).total).toBe(1900);
    });

    // Nozawaonsen is 県税内包型: the village's 3.5% (5% from 2029-06-01) already
    // contains the Nagano prefectural portion (village tax = rate minus the
    // prefectural amount), so the guest pays the rate alone. Village examples:
    // 6,000 x 3.5% = 210 (total paid 8,800 -> 9,010); 12,765 -> base 12,700
    // (100円未満切捨) x 3.5% = 444.5 -> 444.
    it("Nozawaonsen: 3.5% total, split 100 prefecture + 250 village", () => {
      const r = calculateTax({
        areaId: "nozawaonsen",
        ratePerNight: 10000,
        date: "2026-07-01",
      });
      expect(r.total).toBe(350);
      expect(r.breakdown.map((b) => [b.authority.ja, b.amount])).toEqual([
        ["長野県", 100],
        ["野沢温泉村", 250],
      ]);
    });

    it("Nozawaonsen: the village's own worked examples", () => {
      const date = "2026-07-01";
      expect(calculateTax({ areaId: "nozawaonsen", ratePerNight: 6000, date }).total).toBe(210);
      expect(calculateTax({ areaId: "nozawaonsen", ratePerNight: 12765, date }).total).toBe(444);
    });

    it("Nozawaonsen: exempt under 6,000 (percentage threshold)", () => {
      const r = calculateTax({
        areaId: "nozawaonsen",
        ratePerNight: 5999,
        date: "2026-07-01",
      });
      expect(r.total).toBe(0);
    });

    it("Nozawaonsen: 5% total from June 2029", () => {
      const r = calculateTax({
        areaId: "nozawaonsen",
        ratePerNight: 10000,
        date: "2029-07-01",
      });
      expect(r.total).toBe(500);
      expect(r.breakdown.map((b) => b.amount)).toEqual([150, 350]);
      expect(calculateTax({ areaId: "nozawaonsen", ratePerNight: 5999, date: "2029-07-01" }).total).toBe(0);
    });
  });

  // ===========================================
  // KUMAMOTO / MIYAZAKI (July 2026), MORIOKA / NASU (October 2026)
  // ===========================================
  describe("July and October 2026 launches", () => {
    it("Kumamoto: no tax before July 2026, then flat 200", () => {
      expect(
        calculateTax({ areaId: "kumamoto", ratePerNight: 10000, date: "2026-06-30" }).total,
      ).toBe(0);
      expect(
        calculateTax({ areaId: "kumamoto", ratePerNight: 3000, date: "2026-07-01" }).total,
      ).toBe(200);
    });

    it("Miyazaki: flat 200 from July 2026", () => {
      expect(
        calculateTax({ areaId: "miyazaki", ratePerNight: 50000, date: "2026-07-01" }).total,
      ).toBe(200);
    });

    it("Morioka: flat 200 from October 2026", () => {
      expect(
        calculateTax({ areaId: "morioka", ratePerNight: 8000, date: "2026-09-30" }).total,
      ).toBe(0);
      expect(
        calculateTax({ areaId: "morioka", ratePerNight: 8000, date: "2026-10-01" }).total,
      ).toBe(200);
    });

    it("Nasu: six tiers", () => {
      const date = "2026-10-15";
      expect(calculateTax({ areaId: "nasu", ratePerNight: 9999, date }).total).toBe(100);
      expect(calculateTax({ areaId: "nasu", ratePerNight: 15000, date }).total).toBe(300);
      expect(calculateTax({ areaId: "nasu", ratePerNight: 25000, date }).total).toBe(500);
      expect(calculateTax({ areaId: "nasu", ratePerNight: 40000, date }).total).toBe(800);
      expect(calculateTax({ areaId: "nasu", ratePerNight: 75000, date }).total).toBe(1500);
      expect(calculateTax({ areaId: "nasu", ratePerNight: 100000, date }).total).toBe(3000);
    });
  });

  // ===========================================
  // OKINAWA (February 2027, percentage with caps)
  // ===========================================
  describe("Okinawa (from February 2027)", () => {
    const date = "2027-03-01";

    it("no tax before February 2027", () => {
      const r = calculateTax({
        areaId: "okinawa_other",
        ratePerNight: 10000,
        date: "2026-12-01",
      });
      expect(r.total).toBe(0);
    });

    it("prefecture: 2% of rate", () => {
      const r = calculateTax({ areaId: "okinawa_other", ratePerNight: 10000, date });
      expect(r.total).toBe(200);
    });

    it("prefecture: capped at 2,000 yen", () => {
      const r = calculateTax({ areaId: "okinawa_other", ratePerNight: 150000, date });
      expect(r.total).toBe(2000);
    });

    it("tax base rounds down to nearest 1,000 yen (official example: 8,500 → 160)", () => {
      const r = calculateTax({ areaId: "okinawa_other", ratePerNight: 8500, date });
      expect(r.total).toBe(160);
    });

    it("tax base rounding: 10,999 taxed as 10,000 → 200", () => {
      const r = calculateTax({ areaId: "okinawa_other", ratePerNight: 10999, date });
      expect(r.total).toBe(200);
    });

    it("municipal split also rounds the base (Miyakojima 8,500 → 64 + 96)", () => {
      const r = calculateTax({ areaId: "miyakojima", ratePerNight: 8500, date });
      expect(r.breakdown[0].amount).toBe(64);
      expect(r.breakdown[1].amount).toBe(96);
      expect(r.total).toBe(160);
    });

    it("Miyakojima: 0.8% + 1.2% = 2% split across authorities", () => {
      const r = calculateTax({ areaId: "miyakojima", ratePerNight: 10000, date });
      expect(r.total).toBe(200);
      expect(r.breakdown).toHaveLength(2);
      expect(r.breakdown[0].amount).toBe(80); // prefecture 0.8%
      expect(r.breakdown[1].amount).toBe(120); // city 1.2%
    });

    it("Miyakojima: caps at 800 + 1,200 = 2,000 yen", () => {
      const r = calculateTax({ areaId: "miyakojima", ratePerNight: 200000, date });
      expect(r.total).toBe(2000);
    });
  });

  // ===========================================
  // ERROR HANDLING
  // ===========================================
  describe("error handling", () => {
    it("throws for unknown area ID", () => {
      expect(() =>
        calculateTax({ areaId: "atlantis", ratePerNight: 10000 }),
      ).toThrow('Unknown area ID: "atlantis"');
    });
  });

  // ===========================================
  // RESULT STRUCTURE
  // ===========================================
  describe("result structure", () => {
    it("returns correct structure", () => {
      const r = calculateTax({
        areaId: "tokyo",
        ratePerNight: 12000,
        date: "2026-01-01",
      });
      expect(r.currency).toBe("JPY");
      expect(r.areaId).toBe("tokyo");
      expect(r.areaName.en).toBe("Tokyo");
      expect(r.areaName.ja).toBe("東京都");
      expect(r.ratePerNight).toBe(12000);
      expect(r.date).toBe("2026-01-01");
      expect(r.breakdown).toBeInstanceOf(Array);
      expect(r.breakdown.length).toBeGreaterThan(0);
    });
  });
});

describe("taxBase", () => {
  it("every area declares a valid taxBase", () => {
    for (const area of getAllAreas()) {
      expect(
        area.taxBase,
        `area "${area.id}" is missing taxBase`,
      ).toMatch(/^(per_person|per_unit|variable)$/);
    }
  });

  it("Kutchan is the variable-base exception; mainstream areas are per-person", () => {
    // Kutchan uniquely lets the facility choose per-person / per-room / per-building
    // (see data.ts notes), so its base is "variable". Niseko switched to a flat 3% of
    // the per-person rate, so it is "per_person" like the rest of the country.
    expect(getArea("kutchan")!.taxBase).toBe("variable");
    expect(getArea("niseko")!.taxBase).toBe("per_person");
    expect(getArea("tokyo")!.taxBase).toBe("per_person");
    expect(getArea("kyoto")!.taxBase).toBe("per_person");
    expect(getArea("osaka")!.taxBase).toBe("per_person");
  });
});

describe("tokyo 2027-04-01 revision (3% rate, ¥13,000 threshold)", () => {
  it("keeps the 2002 fixed tiers through 2027-03-31", () => {
    const r = calculateTax({ areaId: "tokyo", ratePerNight: 15000, date: "2027-03-31" });
    expect(r.total).toBe(200);
    expect(r.breakdown[0].type).toBe("fixed");
  });

  it("exempts stays under ¥13,000 from 2027-04-01 (¥10,000–12,999 was ¥100 before)", () => {
    expect(calculateTax({ areaId: "tokyo", ratePerNight: 12999, date: "2027-04-01" }).total).toBe(0);
    expect(calculateTax({ areaId: "tokyo", ratePerNight: 10000, date: "2027-04-01" }).total).toBe(0);
  });

  it("charges 3% of the nightly charge (base floored to 100 yen, no cap) at and above the threshold", () => {
    expect(calculateTax({ areaId: "tokyo", ratePerNight: 13000, date: "2027-04-01" }).total).toBe(390);
    expect(calculateTax({ areaId: "tokyo", ratePerNight: 13333, date: "2027-04-01" }).total).toBe(399); // base 13,300 (百円未満切捨て) x 3%
    expect(calculateTax({ areaId: "tokyo", ratePerNight: 50000, date: "2027-04-01" }).total).toBe(1500); // no cap
  });

  it("has exactly one active Tokyo rule on each side of the boundary", () => {
    expect(calculateTax({ areaId: "tokyo", ratePerNight: 20000, date: "2027-03-31" }).breakdown).toHaveLength(1);
    const after = calculateTax({ areaId: "tokyo", ratePerNight: 20000, date: "2027-04-01" });
    expect(after.breakdown).toHaveLength(1);
    expect(after.breakdown[0].type).toBe("percentage");
    expect(after.total).toBe(600);
  });
});

describe("2026-06-30 consent batch — six new municipal taxes", () => {
  it("adds the six areas (55 → 61; 67 after the 2026-11 update)", () => {
    const ids = getAreaIds();
    expect(ids).toHaveLength(67);
    for (const id of ["tomakomai", "kitahiroshima", "wakkanai", "yamagata", "fujiyoshida", "fujikawaguchiko"]) {
      expect(ids).toContain(id);
    }
  });

  it("tomakomai: Hokkaido tiers until 2027-03-31, then flat 3% incl. the pref share", () => {
    const before = calculateTax({ areaId: "tomakomai", ratePerNight: 25000, date: "2027-03-31" });
    expect(before.total).toBe(200); // 道税 tier only
    expect(before.breakdown).toHaveLength(1);
    const after = calculateTax({ areaId: "tomakomai", ratePerNight: 25000, date: "2027-04-01" });
    expect(after.total).toBe(750); // 3% — single rule; the 道税 tier is embedded in it (道税控除方式)
    expect(after.breakdown).toHaveLength(1);
    expect(after.breakdown[0].type).toBe("percentage");
  });

  it("kitahiroshima: Hokkaido tiers until 2027-09-30, then flat 3%", () => {
    expect(calculateTax({ areaId: "kitahiroshima", ratePerNight: 10000, date: "2027-09-30" }).total).toBe(100);
    expect(calculateTax({ areaId: "kitahiroshima", ratePerNight: 10000, date: "2027-10-01" }).total).toBe(300);
  });

  it("wakkanai: flat ¥200 city tax STACKS on the prefectural tiers from 2027-03-01", () => {
    expect(calculateTax({ areaId: "wakkanai", ratePerNight: 10000, date: "2027-02-28" }).total).toBe(100); // 道 only
    const r = calculateTax({ areaId: "wakkanai", ratePerNight: 10000, date: "2027-03-01" });
    expect(r.total).toBe(300); // 道 100 + 市 200
    expect(r.breakdown).toHaveLength(2);
  });

  it("yamagata: 3% from 2027-04-01 with no threshold, variable tax base", () => {
    expect(calculateTax({ areaId: "yamagata", ratePerNight: 10000, date: "2027-03-31" }).total).toBe(0);
    expect(calculateTax({ areaId: "yamagata", ratePerNight: 10000, date: "2027-04-01" }).total).toBe(300);
    expect(getArea("yamagata")!.taxBase).toBe("variable"); // 1人・1部屋・1棟当たりの宿泊料金
  });

  it("fuji towns: flat ¥200 per person per night from 2027-04-01, any price", () => {
    for (const id of ["fujiyoshida", "fujikawaguchiko"]) {
      expect(calculateTax({ areaId: id, ratePerNight: 3000, date: "2027-04-01" }).total).toBe(200);
      expect(calculateTax({ areaId: id, ratePerNight: 100000, date: "2027-04-01" }).total).toBe(200);
      expect(calculateTax({ areaId: id, ratePerNight: 10000, date: "2027-03-31" }).total).toBe(0);
    }
  });
});

describe("2026-09 update — Nago (Okinawa) and Unzen (Nagasaki)", () => {
  it("adds nago and unzen (61 → 63; 67 after the 2026-11 update)", () => {
    const ids = getAreaIds();
    expect(ids).toHaveLength(67);
    expect(ids).toContain("nago");
    expect(ids).toContain("unzen");
  });

  it("nago: nothing before 2027-02-01, then pref 0.8% + city 1.2% on a base rounded down to ¥1,000", () => {
    expect(calculateTax({ areaId: "nago", ratePerNight: 10000, date: "2027-01-31" }).total).toBe(0);
    const r = calculateTax({ areaId: "nago", ratePerNight: 10000, date: "2027-02-01" });
    expect(r.total).toBe(200); // 80 + 120
    expect(r.breakdown).toHaveLength(2);
    expect(r.breakdown.map((b) => b.amount)).toEqual([80, 120]);
    expect(calculateTax({ areaId: "nago", ratePerNight: 8500, date: "2027-02-01" }).total).toBe(160); // base 8,000
    expect(calculateTax({ areaId: "nago", ratePerNight: 999, date: "2027-02-01" }).total).toBe(0); // base 0
  });

  it("nago: caps at ¥800 + ¥1,200 = ¥2,000, matching the other five Okinawa municipalities", () => {
    const nago = calculateTax({ areaId: "nago", ratePerNight: 150000, date: "2027-02-01" });
    expect(nago.total).toBe(2000);
    expect(nago.breakdown.map((b) => b.amount)).toEqual([800, 1200]);
    const miyako = calculateTax({ areaId: "miyakojima", ratePerNight: 150000, date: "2027-02-01" });
    expect(nago.total).toBe(miyako.total);
  });

  it("unzen: ¥100 under ¥5,000 and ¥350 from ¥5,000 per person per night, from 2027-04-01", () => {
    expect(calculateTax({ areaId: "unzen", ratePerNight: 4999, date: "2027-03-31" }).total).toBe(0);
    expect(calculateTax({ areaId: "unzen", ratePerNight: 0, date: "2027-04-01" }).total).toBe(100); // no exempt band
    expect(calculateTax({ areaId: "unzen", ratePerNight: 4999, date: "2027-04-01" }).total).toBe(100);
    expect(calculateTax({ areaId: "unzen", ratePerNight: 5000, date: "2027-04-01" }).total).toBe(350);
    const r = calculateTax({ areaId: "unzen", ratePerNight: 100000, date: "2027-04-01" });
    expect(r.total).toBe(350);
    expect(r.breakdown).toHaveLength(1);
    expect(r.breakdown[0].type).toBe("fixed");
  });

  it("nagasaki keeps its 2023 tiers until the revision (consented 2026-09-30) starts on 2027-04-01", () => {
    expect(calculateTax({ areaId: "nagasaki", ratePerNight: 8000, date: "2027-03-31" }).total).toBe(100);
    expect(calculateTax({ areaId: "nagasaki", ratePerNight: 15000, date: "2027-03-31" }).total).toBe(200);
  });
});

describe("2026-10 update — 2026-09-30 MIC consents", () => {
  // Source for every figure: the MIC consent documents of 2026-09-30 (soumu.go.jp/main_content/001093325〜001093328.pdf).
  it("adds kagoshima, ibusuki and shirahama (63 → 66; 67 after the 2026-11 update)", () => {
    const ids = getAreaIds();
    expect(ids).toHaveLength(67);
    for (const id of ["kagoshima", "ibusuki", "shirahama"]) expect(ids).toContain(id);
  });

  it("nagasaki: today's tiers through 2027-03-31, the revised ones from 2027-04-01", () => {
    const at = (rate: number, date: string) => calculateTax({ areaId: "nagasaki", ratePerNight: rate, date }).total;
    // before: under ¥10,000 = 100 / ¥10,000–19,999 = 200 / ¥20,000+ = 500
    expect([at(9999, "2027-03-31"), at(10000, "2027-03-31"), at(20000, "2027-03-31")]).toEqual([100, 200, 500]);
    // after: under ¥6,000 = 100 / ¥6,000–19,999 = 300 / ¥20,000+ = 500
    expect([at(5999, "2027-04-01"), at(6000, "2027-04-01"), at(19999, "2027-04-01"), at(20000, "2027-04-01")]).toEqual([100, 300, 300, 500]);
  });

  it("kagoshima and ibusuki: ¥200 flat from 2027-04-01 at any rate, nothing before", () => {
    for (const id of ["kagoshima", "ibusuki"]) {
      expect(calculateTax({ areaId: id, ratePerNight: 8000, date: "2027-03-31" }).total).toBe(0);
      expect(calculateTax({ areaId: id, ratePerNight: 1000, date: "2027-04-01" }).total).toBe(200);
      expect(calculateTax({ areaId: id, ratePerNight: 300000, date: "2027-04-01" }).total).toBe(200);
    }
  });

  it("shirahama: four tiers from 2027-03-01, at their exact edges", () => {
    expect(calculateTax({ areaId: "shirahama", ratePerNight: 15000, date: "2027-02-28" }).total).toBe(0);
    const at = (rate: number) => calculateTax({ areaId: "shirahama", ratePerNight: rate, date: "2027-03-01" }).total;
    expect([at(9999), at(10000), at(19999), at(20000), at(49999), at(50000)]).toEqual([200, 300, 300, 500, 500, 1000]);
  });

  it("records the batch in the changelog: seq 7 added, seq 8 nagasaki revised", () => {
    const [added, revised] = getChangelogSince(6);
    expect([added.seq, added.type, [...added.areaIds].sort()]).toEqual([7, "added", ["ibusuki", "kagoshima", "shirahama"]]);
    expect([revised.seq, revised.type, revised.areaIds, revised.effectiveFrom]).toEqual([8, "revised", ["nagasaki"], "2027-04-01"]);
  });
});

describe("2026-11 update — Oita Prefecture (start date fixed by 大分県規則第55号)", () => {
  // Sources: MIC consent 2026-09-30 (01zeimu02_02000476); 大分県規則第55号 (promulgated 2026-10-06)
  // sets the ordinance's start to 令和9年6月1日; tiers from pref.oita.jp/site/shukuhakuzei/system.html.
  it("adds oita as a prefecture-wide, per-person area (66 → 67)", () => {
    const ids = getAreaIds();
    expect(ids).toHaveLength(67);
    const oita = getArea("oita")!;
    expect([oita.level, oita.taxBase, oita.prefecture.ja]).toEqual(["prefecture", "per_person", "大分県"]);
  });

  it("taxes nothing before 2027-06-01", () => {
    expect(calculateTax({ areaId: "oita", ratePerNight: 15000, date: "2027-05-31" }).total).toBe(0);
  });

  it("four tiers from 2027-06-01 on the tax-exclusive per-person charge, at their exact edges", () => {
    const at = (rate: number) => calculateTax({ areaId: "oita", ratePerNight: rate, date: "2027-06-01" }).total;
    expect([at(1000), at(4999), at(5000), at(19999), at(20000), at(99999), at(100000), at(500000)])
      .toEqual([100, 100, 200, 200, 500, 500, 2000, 2000]);
  });

  it("matches the prefecture's own worked example (twin room ¥20,000: 1 guest ¥500, 2 guests ¥200 each)", () => {
    expect(calculateTax({ areaId: "oita", ratePerNight: 20000, date: "2027-06-01" }).total).toBe(500);
    expect(calculateTax({ areaId: "oita", ratePerNight: 10000, date: "2027-06-01" }).total).toBe(200);
  });

  it("records it in the changelog as seq 9, added, effective 2027-06-01", () => {
    const [e] = getChangelogSince(8);
    expect([e.seq, e.type, e.areaIds, e.effectiveFrom, e.dataVersion]).toEqual([9, "added", ["oita"], "2027-06-01", "2026.11"]);
  });
});

describe("2026-12-26 correction — tax-base rounding in Tokyo, Kutchan and Yamagata City (seq 11)", () => {
  // Each of the three rounds the charge DOWN before applying its 3%. The dataset left that
  // out, so it overstated the tax (by at most 2 yen where the unit is 100 yen, 29 yen where
  // it is 1,000 yen). Expected values below are the authorities' own worked examples.
  const tax = (areaId: string, ratePerNight: number, date: string) =>
    calculateTax({ areaId, ratePerNight, date }).total;

  describe("Tokyo from 2027-04-01: 百円未満切捨て (ordinance art. 4(3))", () => {
    // 宿泊税の手引 改正条例対応版（令和９年４月以降用）:
    // https://www.tax.metro.tokyo.lg.jp/documents/d/tax/tebiki_03
    const date = "2027-04-01";

    it("matches the guide's worked examples", () => {
      expect(tax("tokyo", 32550, date)).toBe(975); // 32,500 x 3% (was 976)
      expect(tax("tokyo", 16275, date)).toBe(486); // 16,200 x 3%, per person (972 for two)
      expect(tax("tokyo", 33333, date)).toBe(999); // 33,300 x 3%, per person (2,997 for three)
      expect(tax("tokyo", 12850, date)).toBe(0); // under 13,000: exempt
    });

    it("applies the 13,000-yen threshold to the charge, then rounds the base", () => {
      expect(tax("tokyo", 12999, date)).toBe(0);
      expect(tax("tokyo", 13000, date)).toBe(390);
      expect(tax("tokyo", 13050, date)).toBe(390); // base 13,000
      expect(tax("tokyo", 13099, date)).toBe(390);
      expect(tax("tokyo", 13100, date)).toBe(393);
    });

    it("leaves Tokyo before 2027-04-01 unchanged (fixed 100 / 200 yen tiers)", () => {
      expect(tax("tokyo", 32550, "2027-03-31")).toBe(200);
      expect(tax("tokyo", 12850, "2027-03-31")).toBe(100);
      expect(tax("tokyo", 9999, "2027-03-31")).toBe(0);
      expect(getArea("tokyo")!.rules.map((r) => r.baseRoundDownTo)).toEqual([undefined, 100]);
    });
  });

  describe("Kutchan from 2026-04-01: 100円未満の端数は切り捨て (ordinance art. 6)", () => {
    // https://www.town.kutchan.hokkaido.jp/file/contents/3108/35438/R8.4jyourei.pdf
    // Examples: the town's 宿泊税徴収の手引 (令和8年4月1日改訂), 「A 宿泊料金」 table.
    it("matches the town guide's worked examples", () => {
      const date = "2026-11-01";
      expect(tax("kutchan", 8364, date)).toBe(249); // 8,300 x 3% (was 250)
      expect(tax("kutchan", 6636, date)).toBe(198); // 6,600 x 3% (was 199)
      expect(tax("kutchan", 7727, date)).toBe(231); // 7,700 x 3%
    });

    it("rounds from the first day of the 3% rule and keeps round charges as they were", () => {
      expect(tax("kutchan", 8364, "2026-04-01")).toBe(249);
      expect(tax("kutchan", 30000, "2026-04-15")).toBe(900);
      expect(tax("kutchan", 99, "2026-04-15")).toBe(0);
    });

    it("does not touch the 2% rule that ended 2026-03-31", () => {
      // The current ordinance and guide do not say what applied before 2026-04-01,
      // so this correction leaves that rule as it was.
      expect(tax("kutchan", 8364, "2026-03-31")).toBe(167); // floor(8,364 x 2%)
      expect(getArea("kutchan")!.rules.map((r) => r.baseRoundDownTo)).toEqual([undefined, 100]);
    });
  });

  describe("Yamagata City from 2027-04-01: 千円未満切捨て", () => {
    // 山形市宿泊税 特別徴収事務の手引き, 「５ 宿泊税の算出」:
    // https://www.city.yamagata-yamagata.lg.jp/_res/projects/default_project/_page_/001/019/741/tebiki2.pdf
    const date = "2027-04-01";

    it("matches the city guide's per-person examples", () => {
      expect(tax("yamagata", 9800, date)).toBe(270); // 9,000 x 3% (was 294)
      expect(tax("yamagata", 12300, date)).toBe(360); // 12,000 x 3% (was 369)
      // 連泊割引 a: 8,000 / 7,200 / 6,400 per night
      expect([8000, 7200, 6400].map((r) => tax("yamagata", r, date))).toEqual([240, 210, 180]);
      expect(tax("yamagata", 6666, date)).toBe(180); // 連泊割引 b: 20,000 / 3 nights -> 6,000 x 3%
    });

    it("matches the per-room and per-building examples", () => {
      expect(tax("yamagata", 18500, date)).toBe(540); // 1室: 18,000 x 3%
      expect(tax("yamagata", 52800, date)).toBe(1560); // 1棟: 52,000 x 3%
    });

    it("taxes nothing on a charge under 1,000 yen (「１人１泊千円未満は課税されません」)", () => {
      expect(tax("yamagata", 565, date)).toBe(0);
      expect(tax("yamagata", 999, date)).toBe(0);
      expect(tax("yamagata", 1000, date)).toBe(30);
    });

    it("still taxes nothing before 2027-04-01", () => {
      expect(tax("yamagata", 12300, "2027-03-31")).toBe(0);
    });
  });

  it("records it in the changelog as seq 11, corrected, for the three areas", () => {
    const [e] = getChangelogSince(10);
    expect([e.seq, e.type, e.areaIds, e.effectiveFrom, e.dataVersion]).toEqual([
      11,
      "corrected",
      ["tokyo", "kutchan", "yamagata"],
      null,
      "2026.12",
    ]);
  });
});
