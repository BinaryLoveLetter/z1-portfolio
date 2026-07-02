import { describe, it, expect } from 'vitest';
import { siteConfig, stats, expertiseData, normalizeSiteUrl } from './site';

describe('siteConfig', () => {
  it('包含必要的字段', () => {
    expect(siteConfig.url).toBeDefined();
    expect(siteConfig.name).toBe("BinaryLoveLetter");
    expect(siteConfig.github).toContain('github.com');
    expect(siteConfig.email).toContain('@');
    expect(siteConfig.keywords.length).toBeGreaterThan(0);
    expect(siteConfig.keywords).toContain("AI Agent");
    expect(siteConfig.keywords).toContain("创作档案");
  });

  it('站点 URL 是可拼接的绝对地址', () => {
    expect(() => new URL(siteConfig.url)).not.toThrow();
    expect(siteConfig.url.endsWith('/')).toBe(false);
  });

  it('规范化站点 URL 尾部斜杠', () => {
    expect(normalizeSiteUrl('https://example.com/')).toBe('https://example.com');
    expect(normalizeSiteUrl('https://example.com///')).toBe('https://example.com');
    expect(normalizeSiteUrl('  https://example.com/site/  ')).toBe('https://example.com/site');
    expect(normalizeSiteUrl('')).toBe('https://lzq0325.icu');
  });

  it('非法站点 URL 回退到默认域名', () => {
    expect(normalizeSiteUrl('not-a-url')).toBe('https://lzq0325.icu');
    expect(normalizeSiteUrl('ftp://example.com')).toBe('https://lzq0325.icu');
  });

  it('站点 URL 会移除 query 和 hash', () => {
    expect(normalizeSiteUrl('https://example.com/site/?from=test#top')).toBe(
      'https://example.com/site'
    );
  });
});

describe('stats', () => {
  it('有 3 条统计数据', () => {
    expect(stats).toHaveLength(3);
  });

  it('每条数据包含必要字段', () => {
    stats.forEach((stat) => {
      expect(stat).toHaveProperty('value');
      expect(stat).toHaveProperty('label');
      expect(stat).toHaveProperty('suffix');
      expect(stat).toHaveProperty('iconKey');
      expect(stat.value).toBeGreaterThan(0);
    });
  });
});

describe('expertiseData', () => {
  it('有 3 条专长数据', () => {
    expect(expertiseData).toHaveLength(3);
  });

  it('每条数据包含 iconKey', () => {
    expertiseData.forEach((item) => {
      expect(item.iconKey).toBeDefined();
      expect(item.iconKey).not.toBe('');
    });
  });
});
