import { describe, it, expect } from "vitest";
import { changelog, getChangelogSince, DATA_VERSION, LAST_UPDATED } from "../src/index.js";

describe("changelog", () => {
  it("has monotonically increasing seq starting at 1", () => {
    expect(changelog.length).toBeGreaterThan(0);
    changelog.forEach((entry, i) => {
      expect(entry.seq).toBe(i + 1);
    });
  });

  it("every entry is shaped correctly", () => {
    for (const e of changelog) {
      expect(e.type).toMatch(/^(added|revised|corrected)$/);
      expect(typeof e.summary.en).toBe("string");
      expect(typeof e.summary.ja).toBe("string");
      expect(Array.isArray(e.areaIds)).toBe(true);
      expect(e.releasedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("getChangelogSince returns only entries after the cursor, ascending", () => {
    const all = getChangelogSince(0);
    expect(all.length).toBe(changelog.length);
    const tail = getChangelogSince(changelog.length - 1);
    expect(tail.length).toBe(1);
    expect(tail[0].seq).toBe(changelog.length);
    expect(getChangelogSince(changelog.length)).toEqual([]);
  });
});

describe("seq 2 — tokyo 2027 revision (MIC consent 2026-06-30)", () => {
  it("records the consented Tokyo revision with its effective date and sources", () => {
    const e = changelog.find((c) => c.seq === 2);
    expect(e).toBeTruthy();
    expect(e!.areaIds).toEqual(["tokyo"]);
    expect(e!.type).toBe("revised");
    expect(e!.effectiveFrom).toBe("2027-04-01");
    expect(e!.sources.length).toBeGreaterThan(0);
    expect(e!.dataVersion).toBe("2026.07");
  });
});

describe("DATA_VERSION", () => {
  it("is bumped to 2026.12 for the Nozawaonsen correction", () => {
    expect(DATA_VERSION).toBe("2026.12");
  });

  it("stays 2026.12 for the second December release (seq 11); LAST_UPDATED carries the date", () => {
    expect(DATA_VERSION).toBe("2026.12");
    expect(LAST_UPDATED).toBe("2026-12-26");
  });
});

describe("seq 3 — six municipal taxes from the 2026-06-30 consent batch", () => {
  it("records all six areas with the MIC source", () => {
    const e = changelog.find((c) => c.seq === 3);
    expect(e).toBeTruthy();
    expect(e!.type).toBe("added");
    expect([...e!.areaIds].sort()).toEqual(
      ["fujikawaguchiko", "fujiyoshida", "kitahiroshima", "tomakomai", "wakkanai", "yamagata"],
    );
    expect(e!.sources.length).toBeGreaterThan(0);
  });
});

describe("seq 4–6 — 2026-09-20 release", () => {
  it("seq 4 adds nago and unzen with MIC consent sources", () => {
    const e = changelog.find((c) => c.seq === 4);
    expect(e).toBeTruthy();
    expect(e!.type).toBe("added");
    expect([...e!.areaIds].sort()).toEqual(["nago", "unzen"]);
    expect(e!.dataVersion).toBe("2026.09");
    expect(e!.sources.some((s) => s.includes("soumu.go.jp"))).toBe(true);
  });

  it("seq 5 is a correction that supersedes seq 3 and covers the same six areas", () => {
    const e = changelog.find((c) => c.seq === 5);
    expect(e!.type).toBe("corrected");
    expect(e!.supersedes).toBe(3);
    const six = changelog.find((c) => c.seq === 3)!.areaIds;
    expect([...e!.areaIds].sort()).toEqual([...six].sort());
  });

  it("seq 6 is a notes-only correction for kutchan and niseko", () => {
    const e = changelog.find((c) => c.seq === 6);
    expect(e!.type).toBe("corrected");
    expect(e!.supersedes).toBeUndefined();
    expect([...e!.areaIds].sort()).toEqual(["kutchan", "niseko"]);
  });
});

describe("seq 10 — Nozawaonsen correction", () => {
  it("seq 10 corrects nozawaonsen with the village's own sources", () => {
    const e = changelog.find((c) => c.seq === 10);
    expect(e).toBeTruthy();
    expect(e!.type).toBe("corrected");
    expect(e!.areaIds).toEqual(["nozawaonsen"]);
    expect(e!.dataVersion).toBe("2026.12");
    expect(e!.sources.some((s) => s.includes("vill.nozawaonsen.nagano.jp"))).toBe(true);
  });
});

describe("seq 11 — tax-base rounding in Tokyo, Kutchan and Yamagata City", () => {
  it("seq 11 corrects the three areas with one official source each", () => {
    const e = changelog.find((c) => c.seq === 11);
    expect(e).toBeTruthy();
    expect(e!.type).toBe("corrected");
    expect(e!.supersedes).toBeUndefined();
    expect(e!.areaIds).toEqual(["tokyo", "kutchan", "yamagata"]);
    expect(e!.releasedAt).toBe("2026-12-26");
    expect(e!.dataVersion).toBe("2026.12");
    expect(e!.effectiveFrom).toBeNull();
    for (const host of ["tax.metro.tokyo.lg.jp", "town.kutchan.hokkaido.jp", "city.yamagata-yamagata.lg.jp"]) {
      expect(e!.sources.some((s) => s.includes(host))).toBe(true);
    }
  });
});
