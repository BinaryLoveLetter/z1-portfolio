import { cache } from "react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ChirenguanShengChapter } from "@/data/chirenguanSheng";

const CHAPTER_ROOT = path.join(
  process.cwd(),
  "content",
  "chirenguan-sheng"
);

export interface ChapterContent {
  title: string;
  paragraphs: string[];
}

export const getChirenguanShengChapterContent = cache(
  async (chapter: ChirenguanShengChapter): Promise<ChapterContent> => {
    const fullPath = path.join(CHAPTER_ROOT, chapter.fileName);
    const raw = await readFile(fullPath, "utf8");
    const normalized = raw.replace(/\r\n/g, "\n").trim();
    const blocks = normalized
      .split(/\n{2,}/)
      .map((block) => block.trim())
      .filter(Boolean);
    const firstBlock = blocks[0] || chapter.title;
    const title = firstBlock.replace(/^#\s*/, "").trim();
    const paragraphs = blocks
      .slice(firstBlock.startsWith("#") ? 1 : 0)
      .map((block) => block.replace(/\n/g, "\n"));

    return {
      title,
      paragraphs,
    };
  }
);
