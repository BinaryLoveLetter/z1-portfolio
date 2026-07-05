import { describe, expect, it } from "vitest";
import {
  chirenguanShengChapters,
  chirenguanShengReadSections,
  chirenguanShengReadVolumes,
  getAdjacentChirenguanShengReadSections,
  getChirenguanShengReadSection,
} from "./chirenguanSheng";

describe("chirenguanSheng", () => {
  it("保留二百一十篇正文，并额外纳入开篇、卷首卷末和尾章", () => {
    expect(chirenguanShengChapters).toHaveLength(210);
    expect(chirenguanShengReadSections).toHaveLength(226);
    expect(chirenguanShengReadVolumes.map((volume) => volume.slug)).toEqual([
      "kai-pian",
      "yi",
      "er",
      "san",
      "si",
      "wu",
      "liu",
      "qi",
      "wei-zhang",
    ]);
  });

  it("完整阅读流从开篇开始，以全书尾章结束", () => {
    expect(chirenguanShengReadSections[0]).toMatchObject({
      slug: "kai-pian-dao-bu-zai-shou-shang",
      kind: "opening",
      sectionLabel: "开篇",
    });
    expect(chirenguanShengReadSections.at(-1)).toMatchObject({
      slug: "quan-shu-wei-zhang-wan-wu-jie-shi-shuang-ren",
      kind: "epilogue",
      sectionLabel: "尾章",
    });
  });

  it("每卷正文前后都有卷首和卷末", () => {
    chirenguanShengReadVolumes
      .filter((volume) => !["kai-pian", "wei-zhang"].includes(volume.slug))
      .forEach((volume) => {
        expect(volume.sections[0]?.kind).toBe("preface");
        expect(volume.sections.at(-1)?.kind).toBe("afterword");
        expect(volume.sections.filter((section) => section.kind === "chapter")).toHaveLength(30);
      });
  });

  it("阅读条目查找和相邻导航覆盖新增段落", () => {
    const opening = getChirenguanShengReadSection("kai-pian-dao-bu-zai-shou-shang");
    const firstVolumePreface = getChirenguanShengReadSection(
      "juan-yi-00-donghua-pian-fang-wan-yi-hou"
    );
    const epilogue = getChirenguanShengReadSection(
      "quan-shu-wei-zhang-wan-wu-jie-shi-shuang-ren"
    );

    expect(opening?.title).toBe("刀不在手上，在眼里");
    expect(firstVolumePreface?.sectionLabel).toBe("卷首");
    expect(epilogue?.title).toBe("万物皆是双刃");

    const openingAdjacent = getAdjacentChirenguanShengReadSections(opening!.slug);
    expect(openingAdjacent.previous).toBeUndefined();
    expect(openingAdjacent.next?.slug).toBe(firstVolumePreface?.slug);

    const epilogueAdjacent = getAdjacentChirenguanShengReadSections(epilogue!.slug);
    expect(epilogueAdjacent.next).toBeUndefined();
    expect(epilogueAdjacent.previous?.slug).toBe("juan-qi-31-zui-hou-sheng-xia-de-dong-xi");
  });
});
