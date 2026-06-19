import { describe, it, expect } from 'vitest';
import { siteConfig, stats, expertiseData } from './site';

describe('siteConfig', () => {
  it('包含必要的字段', () => {
    expect(siteConfig.url).toBeDefined();
    expect(siteConfig.name).toBe("BinaryLoveLetter's Blog");
    expect(siteConfig.github).toContain('github.com');
    expect(siteConfig.email).toContain('@');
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
