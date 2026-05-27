import { describe, it, expect } from 'vitest';
import { achievements } from './achievements';

describe('achievements', () => {
  it('至少有 1 条成就', () => {
    expect(achievements.length).toBeGreaterThanOrEqual(1);
  });

  it('每条成就包含必要字段', () => {
    achievements.forEach((a) => {
      expect(a.title).toBeTruthy();
      expect(a.description).toBeTruthy();
      expect(a.year).toBeTruthy();
      expect(a.icon).toBeTruthy();
    });
  });
});
